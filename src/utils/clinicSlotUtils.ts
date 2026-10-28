import { ClinicSlotConfig } from '../types/clinic';

/**
 * Parses a 12-hour or 24-hour time string (e.g. "09:00 AM", "01:30 PM", "14:00") into minutes from midnight.
 */
export function parseTime12hToMinutes(timeStr: string): number {
  if (!timeStr) return 0;
  const cleaned = timeStr.trim().toUpperCase();
  const isPM = cleaned.includes('PM');
  const isAM = cleaned.includes('AM');
  const numericPart = cleaned.replace(/[A-Z]/g, '').trim();
  const [hourStr, minStr] = numericPart.split(':');
  let hours = parseInt(hourStr || '0', 10);
  const minutes = parseInt(minStr || '0', 10);

  if (isPM && hours < 12) {
    hours += 12;
  } else if (isAM && hours === 12) {
    hours = 0;
  }
  return hours * 60 + (isNaN(minutes) ? 0 : minutes);
}

/**
 * Formats minutes from midnight into 12-hour AM/PM string, e.g. 540 -> "09:00 AM".
 */
export function formatMinutesToTime12h(totalMins: number): string {
  const normMins = Math.max(0, Math.min(24 * 60 - 1, totalMins));
  let hours = Math.floor(normMins / 60);
  const mins = normMins % 60;
  const period = hours >= 12 ? 'PM' : 'AM';

  if (hours === 0) {
    hours = 12;
  } else if (hours > 12) {
    hours -= 12;
  }

  const hourFormatted = hours.toString().padStart(2, '0');
  const minFormatted = mins.toString().padStart(2, '0');
  return `${hourFormatted}:${minFormatted} ${period}`;
}

/**
 * Computes effective slot and buffer duration based on doctor/branch overrides or appointment type.
 */
export function getEffectiveSlotDuration(
  config: ClinicSlotConfig,
  doctorId?: string,
  branchId?: string,
  consultationType?: string
): { slotDuration: number; bufferDuration: number } {
  // 1. Doctor override takes highest priority
  if (doctorId && config.doctorOverrides && config.doctorOverrides[doctorId]) {
    return {
      slotDuration: config.doctorOverrides[doctorId].slotDuration,
      bufferDuration: config.doctorOverrides[doctorId].bufferDuration
    };
  }

  // 2. Branch override
  if (branchId && branchId !== 'all' && config.branchOverrides && config.branchOverrides[branchId]) {
    return {
      slotDuration: config.branchOverrides[branchId].slotDuration,
      bufferDuration: config.branchOverrides[branchId].bufferDuration
    };
  }

  // 3. Consultation type specific duration
  let slotDuration = config.defaultSlotDuration;
  if (consultationType === 'Telehealth' && config.telehealthSlotDuration) {
    slotDuration = config.telehealthSlotDuration;
  } else if (consultationType === 'Follow-up Visit' && config.followUpSlotDuration) {
    slotDuration = config.followUpSlotDuration;
  } else if (consultationType === 'Diagnostic Review' && config.diagnosticSlotDuration) {
    slotDuration = config.diagnosticSlotDuration;
  } else if (consultationType === 'In-Clinic Consultation' && config.inClinicSlotDuration) {
    slotDuration = config.inClinicSlotDuration;
  }

  return {
    slotDuration,
    bufferDuration: config.bufferDuration
  };
}

/**
 * Generates an array of time slot strings formatted as "HH:MM AM - HH:MM AM"
 * across morning and evening shifts.
 */
export function generateClinicSlots(
  config: ClinicSlotConfig,
  doctorId?: string,
  branchId?: string,
  consultationType?: string
): string[] {
  const { slotDuration, bufferDuration } = getEffectiveSlotDuration(config, doctorId, branchId, consultationType);
  const slots: string[] = [];

  const morningStartMins = parseTime12hToMinutes(config.shiftTimings.morningStart);
  const morningEndMins = parseTime12hToMinutes(config.shiftTimings.morningEnd);
  const eveningStartMins = parseTime12hToMinutes(config.shiftTimings.eveningStart);
  const eveningEndMins = parseTime12hToMinutes(config.shiftTimings.eveningEnd);

  const step = Math.max(5, slotDuration + bufferDuration);

  // Generate morning slots
  let cur = morningStartMins;
  while (cur + slotDuration <= morningEndMins) {
    const startStr = formatMinutesToTime12h(cur);
    const endStr = formatMinutesToTime12h(cur + slotDuration);
    slots.push(`${startStr} - ${endStr}`);
    cur += step;
  }

  // Generate evening slots
  cur = eveningStartMins;
  while (cur + slotDuration <= eveningEndMins) {
    const startStr = formatMinutesToTime12h(cur);
    const endStr = formatMinutesToTime12h(cur + slotDuration);
    slots.push(`${startStr} - ${endStr}`);
    cur += step;
  }

  return slots;
}

/**
 * Calculates slot capacity statistics for the configured shifts.
 */
export function calculateShiftCapacity(
  config: ClinicSlotConfig,
  doctorId?: string,
  branchId?: string,
  consultationType?: string
): {
  morningSlots: number;
  eveningSlots: number;
  totalSlotsPerDay: number;
  effectiveSlotDuration: number;
  effectiveBuffer: number;
} {
  const { slotDuration, bufferDuration } = getEffectiveSlotDuration(config, doctorId, branchId, consultationType);
  const step = Math.max(5, slotDuration + bufferDuration);

  const morningStartMins = parseTime12hToMinutes(config.shiftTimings.morningStart);
  const morningEndMins = parseTime12hToMinutes(config.shiftTimings.morningEnd);
  const eveningStartMins = parseTime12hToMinutes(config.shiftTimings.eveningStart);
  const eveningEndMins = parseTime12hToMinutes(config.shiftTimings.eveningEnd);

  let morningSlots = 0;
  let cur = morningStartMins;
  while (cur + slotDuration <= morningEndMins) {
    morningSlots++;
    cur += step;
  }

  let eveningSlots = 0;
  cur = eveningStartMins;
  while (cur + slotDuration <= eveningEndMins) {
    eveningSlots++;
    cur += step;
  }

  return {
    morningSlots,
    eveningSlots,
    totalSlotsPerDay: morningSlots + eveningSlots,
    effectiveSlotDuration: slotDuration,
    effectiveBuffer: bufferDuration
  };
}

/**
 * Checks whether an appointment's time slot matches or overlaps with a calendar slot.
 */
export function isAppointmentInSlot(aptTimeSlot: string, calendarSlot: string): boolean {
  if (!aptTimeSlot || !calendarSlot) return false;

  // Direct match
  if (aptTimeSlot.trim().toLowerCase() === calendarSlot.trim().toLowerCase()) {
    return true;
  }

  // Parse start times
  const aptParts = aptTimeSlot.split('-');
  const calParts = calendarSlot.split('-');
  if (aptParts.length >= 2 && calParts.length >= 2) {
    const aptStart = parseTime12hToMinutes(aptParts[0]);
    const aptEnd = parseTime12hToMinutes(aptParts[1]);
    const calStart = parseTime12hToMinutes(calParts[0]);
    const calEnd = parseTime12hToMinutes(calParts[1]);

    // Overlap condition: startA < endB && endA > startB
    return aptStart < calEnd && aptEnd > calStart;
  }

  // Fallback: match by hour and AM/PM
  const aptHour = aptTimeSlot.split(':')[0].trim();
  const calHour = calendarSlot.split(':')[0].trim();
  const aptPeriod = aptTimeSlot.toUpperCase().includes('PM') ? 'PM' : 'AM';
  const calPeriod = calendarSlot.toUpperCase().includes('PM') ? 'PM' : 'AM';

  return aptHour === calHour && aptPeriod === calPeriod;
}

