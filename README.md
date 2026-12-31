# Setu247 — Integrated Digital Healthcare Ecosystem Prototype

A **high-fidelity, interactive, and clickable UI prototype** built from the 39-slide **“Setu247 Feature Listing”** specification.

Designed specifically for executive and stakeholder demonstrations, this prototype connects:
- 📱 **Patient Mobile App Experience** (with device mockup & responsive views)
- 🩺 **Doctor / Healthcare Provider Web Portal**
- 🛡️ **Super Admin Platform Operations & Governance Dashboard**

> 📖 **Comprehensive Architectural & System Flow Documentation:**  
> For the complete 15-section breakdown covering every interface, user journey, state flow, appointment scheduling logic, SLA telemetry engine, risk inventory, and beginner-friendly guides, see **[SETU247_COMPLETE_PROJECT_FLOW.md](docs/SETU247_COMPLETE_PROJECT_FLOW.md)**.

---

## 🚀 Running the Prototype Locally

The project is pre-built and configured at:
```
C:\Users\hp\.gemini\antigravity-ide\scratch\prancura-prototype
```
*(Recommendation: Set this subdirectory as your active workspace in Antigravity IDE).*

### Commands
```bash
# Navigate to project directory
cd "C:\Users\hp\.gemini\antigravity-ide\scratch\prancura-prototype"

# Start the Vite development server
npm run dev

# Open in browser
http://localhost:5173/
```

---

## 🎯 Key Stakeholder Demonstration Journeys

Use the **Role Switcher in the top header** to seamlessly transition between personas during presentations:

### Journey 1: Patient Healthcare Navigation (Mobile App)
1. **Explore Services**: Browse verified categories (Doctors, Lab Tests, Pharmacy, Emergency Ambulance, Blood Bank, Insurance).
2. **Find a Specialist**: Use specialty filter chips (Cardiology, Dermatology, Pediatrics, etc.) and inspect doctor cards.
3. **Doctor Profile & Availability**: View Dr. Sarah Chen’s qualifications, experience, hospital affiliation, and consultation fees.
4. **Interactive Multi-Step Booking**:
   - Select consultation mode: **Telehealth Video** vs **In-Clinic Visit**.
   - Choose date & time slot.
   - Select patient: Self vs Family dependent (Spouse, Child).
   - Add symptoms and choose payment mode (UPI, Card, Cashless Insurance).
   - View instant booking confirmation with Reference ID.
5. **Telehealth Consultation Room**: Join live video room with simulated doctor feed, call controls, and real-time connected vitals (Heart rate, BP, SpO2).
6. **Emergency SOS & Blood Bank**:
   - 1-tap **Emergency Ambulance Dispatch** with GPS coordinate detection and live ACLS fleet tracking.
   - **Blood Bank & Donor Network**: Broadcast urgent blood requests to nearby verified donors and inspect certified blood bank inventory.
7. **Setu247 AI Navigator (Slide 23)**: Click the floating AI button to ask clinical triage questions, test safe emergency escalations, and translate medical terminology.

### Journey 2: Doctor / Healthcare Provider Portal
1. **Provider Dashboard**: Review daily consultations, teleconsultation breakdown, satisfaction score (4.92/5.0), and today’s earnings (₹5,100).
2. **Active Patient Queue**: Inspect waiting patient (Alex Rivera), chief complaint, and payment status.
3. **Clinical Consultation & e-Prescription**:
   - Launch live consultation room.
   - Inspect patient EHR, vitals, and drug allergy warnings (Penicillin).
   - Enter diagnosis, customize prescribed medications, dosage, frequency, and duration.
   - Click **Finish Consultation & Sign e-Prescription** — the signed digital Rx is automatically dispatched to the patient’s health locker and pharmacy!
4. **Slot & Availability Management**: Configure weekly shift hours, slot duration (15/30/45 mins), and vacation mode.
5. **Earnings & Settlements**: View T+1 automated bank payouts and platform commission deductions.

### Journey 3: Super Admin Operations & Governance
1. **Command Center**: Monitor platform KPIs (24,850 patients, 1,420 physicians, 18,400 consultations, ₹14.8 Lakhs platform revenue) and consultation growth charts.
2. **Provider Verification Queue (Slide 5 & 21)**:
   - Review pending doctor licenses (Dr. Vikramaditya Rao, Dr. Ananya Mukherjee).
   - Inspect medical council registration certificates and post-graduate degrees.
   - Click **"Approve & Activate Doctor"** — instantly verifies the doctor across all apps!
3. **Support & SLA Desk (Slide 15 & 20)**: Manage patient disputes, billing reconciliations, and resolution notes.
4. **Platform Governance & Commissions (Slide 22)**: Adjust platform take rates (Doctor 10%, Labs 8%, Pharmacy 5%) and enforce AI clinical safety guardrails.

---

## 🎨 Design System & Aesthetics
- **Color Palette**: Clean clinical white backgrounds with Setu Teal (`#16A2AF`), Deep Teal (`#0F717B`), Pale Teal (`#E8F6F7`), and Setu Black (`#060809`).
- **Typography**: Google Fonts (*Plus Jakarta Sans* & *Inter*).
- **Device Mockup**: Sleek iPhone-style frame with dynamic island and status bar, switchable to fluid full-screen responsive presentation.
- **Zero Backend Required**: Local UI state management with instant feedback toasts, realistic mock datasets, and 1-click demo reset.

---

## 🛠️ Tech Stack
- **React 19**
- **TypeScript**
- **Vite**
- **Tailwind CSS**
- **Lucide Icons**
