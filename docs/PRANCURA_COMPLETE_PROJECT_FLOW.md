# Prancura — Complete Project Flow Analysis & Architectural Documentation

**Document Version:** 1.0.0  
**Classification:** Enterprise System Architecture & Product Flow Documentation  
**Target Audience:** Software Architects, Product Managers, Full-Stack Engineers, Healthcare Domain Analysts  
**Codebase:** `prancura-prototype`

---

## Table of Contents
1. [Executive Summary of Prancura](#1-executive-summary-of-prancura)
2. [Technology Stack & Project Structure](#2-technology-stack--project-structure)
3. [Application Startup, Routing & Navigation Architecture](#3-application-startup-routing--navigation-architecture)
4. [Detailed Breakdown of Every Interface](#4-detailed-breakdown-of-every-interface)
   - [A. Patient App (Citizen Terminal)](#a-patient-app-citizen-terminal)
   - [B. Doctor Portal (Clinical Desk & Practice Management)](#b-doctor-portal-clinical-desk--practice-management)
   - [C. Clinic Portal (Multi-Branch Healthcare Enterprise)](#c-clinic-portal-multi-branch-healthcare-enterprise)
   - [D. Super Admin Portal (Platform Operations & Governance)](#d-super-admin-portal-platform-operations--governance)
   - [E. Additional Ecosystem Portals](#e-additional-ecosystem-portals)
5. [Complete User Journey Maps (10-Step Traces)](#5-complete-user-journey-maps)
6. [Cross-Interface Connectivity Matrix](#6-cross-interface-connectivity-matrix)
7. [Deep Dive: Appointment Scheduling Logic](#7-deep-dive-appointment-scheduling-logic)
8. [Deep Dive: Support Center & SLA Telemetry Engine](#8-deep-dive-support-center--sla-telemetry-engine)
9. [Architecture & Workflow Diagrams (Mermaid)](#9-architecture--workflow-diagrams)
10. [Feature Implementation Inventory](#10-feature-implementation-inventory)
11. [Code Explanation in Beginner-Friendly Language](#11-code-explanation-in-beginner-friendly-language)
12. [Risks, Gaps & Architectural Inconsistencies](#12-risks-gaps--architectural-inconsistencies)
13. [Recommended Engineering Roadmap](#13-recommended-engineering-roadmap)
14. [Beginner-Friendly Glossary of Technical Terms](#14-beginner-friendly-glossary-of-technical-terms)
15. [The Five Most Important Things to Understand First](#15-the-five-most-important-things-to-understand-first)

---

## 1. Executive Summary of Prancura

**Prancura** is a unified, multi-stakeholder digital healthcare ecosystem prototype designed for India's digital health infrastructure (aligned with the **Ayushman Bharat Digital Mission / ABDM** and **ABHA ID** standards).

The platform bridges **11 distinct healthcare personas** plus **2 governance and support layers** into a single cohesive web application. Rather than deploying disconnected software for clinics, doctors, diagnostic labs, pharmacies, emergency fleets, and citizens, Prancura demonstrates how data, referrals, emergency dispatches, consent-governed health records, and support tickets move across an interconnected healthcare network.

```
                           ┌──────────────────────────┐
                           │   Super Admin Portal     │
                           │   (Platform Governance)  │
                           └────────────┬─────────────┘
                                        │
           ┌────────────────────────────┼────────────────────────────┐
           │                            │                            │
┌──────────▼──────────┐      ┌──────────▼──────────┐      ┌──────────▼──────────┐
│     Patient App     │◄────►│    Doctor Portal    │◄────►│    Clinic Portal    │
│  (Citizen Terminal) │      │ (Clinical Desk/EHR) │      │ (Multi-Branch Ops)  │
└──────────┬──────────┘      └──────────┬──────────┘      └──────────┬──────────┘
           │                            │                            │
           ├────────────────────────────┼────────────────────────────┤
           │                            │                            │
┌──────────▼──────────┐      ┌──────────▼──────────┐      ┌──────────▼──────────┐
│   Hospital EHR      │      │   Laboratory Lab    │      │ Radiology & Imaging │
│ (Consent Dossier)   │      │ (Sample/Result Hub) │      │ (PACS/Modality Hub) │
└─────────────────────┘      └─────────────────────┘      └─────────────────────┘
           │                            │                            │
           ├────────────────────────────┼────────────────────────────┤
           │                            │                            │
┌──────────▼──────────┐      ┌──────────▼──────────┐      ┌──────────▼──────────┐
│  Pharmacy Portal    │      │   Blood Bank Hub    │      │ Ambulance & Paramed │
│ (e-Prescription Hub)│      │(Donor & Stock Grid) │      │ (108 Fleet & Triage)│
└─────────────────────┘      └─────────────────────┘      └─────────────────────┘
           │                            │                            │
           └────────────────────────────┼────────────────────────────┘
                                        │
                           ┌────────────▼─────────────┐
                           │ Dedicated Support Portal │
                           │  (Omnichannel SLA Desk)  │
                           └──────────────────────────┘
```

### Architectural Classification
- **Current Architectural Nature:** High-fidelity, client-side, interactive frontend prototype and design system with in-memory state management.
- **Backend & Database:** **None currently exists.** There are no active REST/GraphQL endpoints, external databases (PostgreSQL/MongoDB), or server-side runtimes inside the repository.
- **Persistence:** **In-memory React State.** Data modifications (booking an appointment, granting consent, filing a ticket, adding a review) persist during the user's active session. A page reload (`F5`) resets all data to the initial mock datasets defined in [`src/mock/`](file:///c:/Users/hp/.gemini/antigravity-ide/scratch/prancura-prototype/src/mock/).

---

## 2. Technology Stack & Project Structure

### 2.1 Technology Stack

| Layer | Technology | Version | Purpose in Codebase |
|---|---|---|---|
| **Core Framework** | React | `^19.2.8` | Component rendering, UI composition, client-side state logic |
| **DOM Renderer** | React DOM | `^19.2.8` | Root rendering (`createRoot`) into `index.html` |
| **Language** | TypeScript | `~6.0.2` | Static type definitions, interface contracts, strict typing |
| **Build Tool & Bundler** | Vite | `^8.3.0` | High-speed HMR dev server and production Rollup-based bundling |
| **Styling Engine** | Tailwind CSS | `^3.4.19` | Utility-first responsive design, custom palettes, CSS animations |
| **Iconography** | Lucide React | `^1.57.0` | Standardized SVG icons across all 13 dashboards |
| **CSS Utilities** | `clsx`, `tailwind-merge` | `^2.1.1`, `^3.7.0` | Conditional class composition and deduplication |
| **Linter** | Oxlint | `^1.81.0` | High-performance Rust-based JavaScript/TypeScript linter |
| **Routing Mechanism** | Custom State Router | Native | Role-based and screen-based navigation via React Context (no `react-router-dom`) |
| **Network Layer** | None | N/A | No `axios` or `fetch` calls; services operate on in-memory collections |

### 2.2 Directory Structure & Taxonomy

```
prancura-prototype/
├── index.html                   # HTML entry point with Google Fonts and #root mount
├── package.json                 # Dependency manifest and npm build scripts
├── tailwind.config.js           # Custom theme colors (sky, teal, slate), font families
├── vite.config.ts               # Vite configuration with @vitejs/plugin-react
└── src/
    ├── main.tsx                 # Application bootstrap (createRoot + StrictMode)
    ├── App.tsx                  # Root switcher rendering TopNavBar and active portal
    ├── index.css                # Global CSS rules, custom scrollbars, animations
    ├── context/
    │   └── PlatformContext.tsx  # Central state hub (41 KB) providing appointments, doctors, tickets, auth
    ├── types/
    │   ├── index.ts             # Global types: UserRole, Doctor, Appointment, Prescription, Review
    │   ├── clinic.ts            # Clinic portal types: ClinicBranch, ClinicDoctor, ClinicInvoice
    │   ├── support.ts           # Helpdesk types: SupportTicket, SLAConfigItem, SupportMessage
    │   ├── laboratory.ts        # Diagnostic types: LabOrder, LabPackage, TestParameter
    │   ├── imaging.ts           # Radiology types: ImagingOrder, Modality, BodyRegion
    │   └── equipment.ts         # Equipment Hub types: EquipmentListing, HandoverRequest
    ├── mock/
    │   ├── mockData.ts          # Doctors, appointments, notifications, medicines, hospitals, reviews
    │   ├── clinicMockData.ts    # Multi-branch clinic profiles, clinic staff, clinic invoices
    │   ├── supportMockData.ts   # Omnichannel support tickets, SLA thresholds, demo agents
    │   ├── consentMockData.ts   # ABHA data-sharing grants, clinical category permissions
    │   ├── hospitalMockData.ts  # Inpatient EHR records, ward admissions, diagnostic attachments
    │   ├── laboratoryMockData.ts# Lab test catalog, specimen logs, pathology verification queues
    │   ├── imagingMockData.ts   # CT/MRI worklists, DICOM preview records, modality calendars
    │   └── paramedicMockData.ts # Triage priority calls, telemetry logs, vital sign readings
    ├── services/
    │   ├── labService.ts        # In-memory singleton service managing lab tests & observer pattern
    │   ├── imagingService.ts    # In-memory singleton service managing radiology orders & activity
    │   └── equipmentService.ts  # In-memory singleton service managing donation/rental inventory
    ├── hooks/
    │   ├── useImaging.ts        # React hook subscribing to imagingService updates
    │   └── useEquipmentHub.ts   # React hook subscribing to equipmentService updates
    └── components/
        ├── common/              # Shared navigation: TopNavBar, MobileDrawer, Toasts, UniversalSearch
        ├── patient/             # 24 Patient App views: Home, Booking, Telehealth, Records, Consent
        ├── doctor/              # 7 Doctor Portal views: Queue, Telehealth, Rx, Referrals, Schedule
        ├── clinic/              # 15 Clinic Portal views: Branches, Calendar, Billing, Rx, Staff
        ├── admin/               # 10 Super Admin views: Verifications, Review Moderation, Staff, SLA
        ├── support/             # Dedicated Support Desk (75 KB) & User Support Modal
        ├── hospital/            # Hospital EHR Dossier with OTP verification & ABHA consent
        ├── ambulance/           # Ambulance Dispatch & Mobile Crew Terminal
        ├── paramedic/           # Paramedic Field Terminal (ePCR, Vitals recording, Handover)
        ├── bloodbank/           # Blood Bank Inventory, Emergency Donor Broadcasts
        ├── laboratory/          # Diagnostic Laboratory workflow (Sample reception to verification)
        ├── imaging/             # Radiology & Medical Imaging portal
        ├── equipment/           # Medical Equipment Donation & Rental Hub
        └── pharmacy/            # Pharmacy fulfillment & e-Prescription dispensing portal
```

---

## 3. Application Startup, Routing & Navigation Architecture

### 3.1 Application Initialization

```
index.html
   └─► <div id="root"></div>
        └─► src/main.tsx
             └─► <StrictMode>
                  └─► <PlatformProvider> (src/context/PlatformContext.tsx)
                       └─► <PrototypeRoot> (src/App.tsx)
                            ├─► <TopNavBar>
                            ├─► Active Portal Component (based on `role`)
                            ├─► <ToastContainer>
                            └─► <EcosystemGuideModal>
```

1. **HTML Mounting (`index.html`):** Loads Google Fonts (`Plus Jakarta Sans`, `Inter`, `JetBrains Mono`) and mounts `/src/main.tsx` into `<div id="root">`.
2. **React 19 Root (`src/main.tsx`):** Calls `createRoot(document.getElementById('root')!).render(...)` under `<StrictMode>`.
3. **Context Wrapping (`src/App.tsx`):** Wraps the entire application inside `<PlatformProvider>` from [`src/context/PlatformContext.tsx`](file:///c:/Users/hp/.gemini/antigravity-ide/scratch/prancura-prototype/src/context/PlatformContext.tsx).
4. **Active Portal Dispatcher:** `<PrototypeRoot>` reads `role` from `usePlatform()` and conditionally mounts the corresponding portal component.

### 3.2 State-Driven Router (No URL Routes)

Prancura avoids `react-router-dom` in favor of a **deterministic state router**. This allows seamless live switching between completely different personas (e.g., viewing an appointment as a Patient, then instantly switching to the Doctor's consultation desk or the Super Admin's audit desk) without losing in-memory session state.

The platform navigation operates across three levels:

| Level | Controlling State Variable | Defined In | Choices / Target Screens |
|---|---|---|---|
| **Level 1: Global Portal** | `role: UserRole` | [`PlatformContext.tsx`](file:///c:/Users/hp/.gemini/antigravity-ide/scratch/prancura-prototype/src/context/PlatformContext.tsx) | `patient`, `doctor`, `clinic`, `hospital`, `laboratory`, `radiology`, `pharmacy`, `bloodbank`, `ambulance`, `paramedic`, `equipment`, `admin`, `support` |
| **Level 2A: Patient Screen** | `patientScreen: PatientScreen` | [`PlatformContext.tsx`](file:///c:/Users/hp/.gemini/antigravity-ide/scratch/prancura-prototype/src/context/PlatformContext.tsx) | `home`, `doctors`, `doctor-detail`, `appointments`, `telehealth`, `lab-radiology`, `pharmacy`, `emergency`, `blood-bank`, `paramedical`, `clinics`, `records`, `payments`, `insurance`, `profile`, `referrals`, `share-settings`, `support` |
| **Level 2B: Doctor Screen** | `doctorScreen: DoctorScreen` | [`PlatformContext.tsx`](file:///c:/Users/hp/.gemini/antigravity-ide/scratch/prancura-prototype/src/context/PlatformContext.tsx) | `dashboard`, `consultation`, `pharmacy-referrals`, `schedule`, `earnings`, `support` |
| **Level 2C: Admin Screen** | `adminScreen: AdminScreen` | [`PlatformContext.tsx`](file:///c:/Users/hp/.gemini/antigravity-ide/scratch/prancura-prototype/src/context/PlatformContext.tsx) | `dashboard`, `users`, `payments`, `staff`, `reviews`, `verifications`, `support`, `settings` |
| **Level 2D: Clinic Screen** | `activeScreen: ClinicScreen` | [`ClinicPortal.tsx`](file:///c:/Users/hp/.gemini/antigravity-ide/scratch/prancura-prototype/src/components/clinic/ClinicPortal.tsx) (local) | `dashboard`, `branches`, `doctors`, `patients`, `appointments`, `calendar`, `billing`, `prescriptions`, `pharmacy-referrals`, `lab-referrals`, `notifications`, `settings`, `support` |

---

## 4. Detailed Breakdown of Every Interface

---

### A. Patient App (Citizen Terminal)

The **Patient App** ([`src/components/patient/PatientApp.tsx`](file:///c:/Users/hp/.gemini/antigravity-ide/scratch/prancura-prototype/src/components/patient/PatientApp.tsx)) is modeled as a responsive mobile-first smartphone simulator that can be toggled between a framed handheld frame (`sm:max-w-[410px]`) and a full-width desktop view.

```
┌────────────────────────────────────────────────────────┐
│                   Patient App Screens                  │
├───────────────────┬───────────────────┬────────────────┤
│ 1. PatientHome    │ 2. DoctorSearch   │ 3. DoctorDetail│
│ 4. BookingModal   │ 5. AppointmentList│ 6. Telehealth  │
│ 7. MedicalRecords │ 8. ShareSettings  │ 9. Payments    │
│ 10. Insurance     │ 11. Referrals     │ 12. Support    │
└───────────────────┴───────────────────┴────────────────┘
```

#### 1. Authentication & Onboarding
- **Component:** [`PatientAuth.tsx`](file:///c:/Users/hp/.gemini/antigravity-ide/scratch/prancura-prototype/src/components/patient/PatientAuth.tsx)
- **Implementation:** Simulated authentication supporting phone OTP login, demo 1-click login (`DEFAULT_PATIENT_USER`: Arjun Sharma, ABHA: `91-8849-2011-4029`), and a registration wizard.
- **Data Flow:** Calling `loginPatient()` or `registerPatient()` updates `patientAuth.isAuthenticated` in `PlatformContext`. When logged out, the user can browse doctors and clinics in guest mode; attempting to confirm a booking prompts the login drawer.

#### 2. Patient Dashboard
- **Component:** [`PatientHome.tsx`](file:///c:/Users/hp/.gemini/antigravity-ide/scratch/prancura-prototype/src/components/patient/PatientHome.tsx)
- **Features:**
  - Emergency SOS banner routing directly to [`EmergencyHub.tsx`](file:///c:/Users/hp/.gemini/antigravity-ide/scratch/prancura-prototype/src/components/patient/EmergencyHub.tsx).
  - Quick action grid: "Consult Doctor", "Medicines", "Lab Tests", "Records", "Ambulance", "Blood Bank".
  - Active upcoming appointment card with countdown, "Join Video Call" button, and "Reschedule / Details" link.
  - Doctor promo carousel ([`DoctorAdCarousel.tsx`](file:///c:/Users/hp/.gemini/antigravity-ide/scratch/prancura-prototype/src/components/patient/DoctorAdCarousel.tsx)).
  - Health tracker summary (vitals, steps, medication adherence pills).

#### 3. Doctor Discovery & Profiles
- **Components:** [`DoctorSearch.tsx`](file:///c:/Users/hp/.gemini/antigravity-ide/scratch/prancura-prototype/src/components/patient/DoctorSearch.tsx), [`DoctorDetail.tsx`](file:///c:/Users/hp/.gemini/antigravity-ide/scratch/prancura-prototype/src/components/patient/DoctorDetail.tsx)
- **Features:**
  - Filtering by specialty (Cardiology, Dermatology, Pediatrics, General Medicine, Orthopedics, Neurology), consultation mode (Video vs In-Clinic), fee range, and gender.
  - Doctor profiles display qualifications, NMC registration number, council verification badge, patient review breakdown, clinic address, and available slots.
  - Selecting a doctor calls `setSelectedDoctorId(doc.id)` and routes to `doctor-detail`.

#### 4. Appointment Booking & Slot Selection
- **Component:** [`BookingModal.tsx`](file:///c:/Users/hp/.gemini/antigravity-ide/scratch/prancura-prototype/src/components/patient/BookingModal.tsx)
- **Workflow:** 4-step wizard:
  1. *Slot & Mode:* Toggle between Video (₹750) and In-Clinic (₹900). Select date (`Today`, `Tomorrow`, `17 Oct`) and time slot.
  2. *Patient Details:* Select attendee (`Self`, `Spouse`, `Child`, `Parent`) and describe symptoms.
  3. *Payment & Review:* Choose UPI, NetBanking, Credit Card, or Cash on Visit.
  4. *Confirmation:* Calls `bookAppointment()` in `PlatformContext`, auto-generates invoice, logs payment record, and redirects to appointment list.

#### 5. Appointments & Telehealth Consultation Room
- **Components:** [`AppointmentList.tsx`](file:///c:/Users/hp/.gemini/antigravity-ide/scratch/prancura-prototype/src/components/patient/AppointmentList.tsx), [`TelehealthRoom.tsx`](file:///c:/Users/hp/.gemini/antigravity-ide/scratch/prancura-prototype/src/components/patient/TelehealthRoom.tsx)
- **Features:**
  - Filters appointments into "Upcoming", "Completed", and "Cancelled".
  - Cancellation triggers `cancelAppointment(id)`, which updates the status to `cancelled` and creates an automatic refund transaction in `paymentRecords`.
  - Telehealth room simulates a WebRTC video consultation with camera/mic toggles, live chat, shared screen view, and real-time viewing of the doctor's electronic prescription once concluded.

#### 6. Medical Records & Consent-Governed Sharing
- **Components:** [`MedicalRecords.tsx`](file:///c:/Users/hp/.gemini/antigravity-ide/scratch/prancura-prototype/src/components/patient/MedicalRecords.tsx), [`ShareSettings.tsx`](file:///c:/Users/hp/.gemini/antigravity-ide/scratch/prancura-prototype/src/components/patient/ShareSettings.tsx)
- **Features:**
  - Categorized records: Consultations, Prescriptions, Lab Reports, Diagnostic Imaging, Discharge Summaries.
  - ABDM-compliant Consent Manager (`ShareSettings.tsx`): Allows granting, tailoring, or immediately revoking data access to specific hospitals and clinics. Patients select granular data categories (e.g., allow Lab Reports, deny Psychiatric History) and expiration horizons (`24_hours`, `7_days`, `30_days`, `until_revoked`).

#### 7. Payments & Digital Billing Ledger
- **Component:** [`PatientPayments.tsx`](file:///c:/Users/hp/.gemini/antigravity-ide/scratch/prancura-prototype/src/components/patient/PatientPayments.tsx)
- **Features:** Shows historical transaction receipts, invoice numbers, payment method breakdowns, and status tags (`Successful`, `Refunded`).

#### 8. Health Rewards & Referrals
- **Component:** [`PatientReferralRewards.tsx`](file:///c:/Users/hp/.gemini/antigravity-ide/scratch/prancura-prototype/src/components/patient/PatientReferralRewards.tsx)
- **Features:** Referral code sharing (`ARJUN2026`), points balance tracking (`850 pts`), and redemption options for discounts on pharmacy orders or free diagnostic tests.

---

### B. Doctor Portal (Clinical Desk & Practice Management)

The **Doctor Portal** ([`src/components/doctor/DoctorPortal.tsx`](file:///c:/Users/hp/.gemini/antigravity-ide/scratch/prancura-prototype/src/components/doctor/DoctorPortal.tsx)) provides a physician's console for patient queues, electronic health records, e-prescriptions, and practice analytics.

```
┌────────────────────────────────────────────────────────┐
│                   Doctor Portal Views                  │
├───────────────────┬───────────────────┬────────────────┤
│ 1. Dashboard Queue│ 2. Telehealth Room│ 3. Rx & Referral│
│ 4. Schedule/Slots │ 5. Earnings Payout│ 6. Support Desk│
└───────────────────┴───────────────────┴────────────────┘
```

#### 1. Authentication & Medical Council Audit
- **Component:** [`DoctorAuth.tsx`](file:///c:/Users/hp/.gemini/antigravity-ide/scratch/prancura-prototype/src/components/doctor/DoctorAuth.tsx)
- **Implementation:** Supports login as default physician (`Dr. Priya Sharma`, Cardiology, NMC Reg: `MCI-2015-89421`) or registering a new physician.
- **Super Admin Audit Integration:** When a new doctor registers via `registerDoctor()`, their profile is created with `verificationStatus: 'pending'`. The Super Admin receives a notification and must audit documents in [`ProviderVerification.tsx`](file:///c:/Users/hp/.gemini/antigravity-ide/scratch/prancura-prototype/src/components/admin/ProviderVerification.tsx) before the doctor is verified.

#### 2. Patient Queue & Triage Dashboard
- **Component:** [`DoctorDashboard.tsx`](file:///c:/Users/hp/.gemini/antigravity-ide/scratch/prancura-prototype/src/components/doctor/DoctorDashboard.tsx)
- **Features:**
  - Real-time patient appointment queue populated directly from `PlatformContext.appointments` where `doctorId === currentDoctor.id`.
  - Summary metrics: Today's Consultations, Pending Reviews, Total Revenue, and Patient Satisfaction Score.
  - Action buttons: "Start Video Call", "View Patient Dossier", "Review Lab Reports".

#### 3. Consultation Room with Consent & OTP Security Gate
- **Component:** [`DoctorConsultationRoom.tsx`](file:///c:/Users/hp/.gemini/antigravity-ide/scratch/prancura-prototype/src/components/doctor/DoctorConsultationRoom.tsx)
- **Features:**
  - Two-way video call simulator with active patient vitals telemetry (Heart Rate, Blood Pressure, SpO2).
  - **Basic vs Full Medical Info Gate:** By default, the physician sees only baseline info (Age, Blood Group, Allergy flags). To unlock full historical consultations, sensitive diagnostic records, and past imaging, the physician must trigger an **OTP Consent Request**. The patient verifies the OTP, granting temporary unlocked access.
  - **Interactive Prescription Pad:** The doctor can add medicines (with dosage, frequency, and duration), diagnostic test recommendations, clinical advice, and follow-up dates. Clicking "Complete Consultation & Sign Prescription" calls `completeAppointmentConsultation()`, which attaches the signed digital prescription to the appointment record and updates the status to `completed`.

#### 4. Pharmacy Referrals & Doctor Reward Points
- **Component:** [`DoctorPharmacyReferrals.tsx`](file:///c:/Users/hp/.gemini/antigravity-ide/scratch/prancura-prototype/src/components/doctor/DoctorPharmacyReferrals.tsx)
- **Features:** Physicians can route patient prescriptions to nearby affiliated pharmacy partners (e.g., Apollo Pharmacy, MedPlus), earning loyalty points (`+150 pts` per referral). Doctors can also onboard new pharmacies (`+500 pts`) and redeem accumulated points for CME credits, medical equipment, or journal subscriptions.

#### 5. Availability & Slot Configuration
- **Component:** [`DoctorSchedule.tsx`](file:///c:/Users/hp/.gemini/antigravity-ide/scratch/prancura-prototype/src/components/doctor/DoctorSchedule.tsx)
- **Features:** Weekly scheduling grid allowing doctors to enable/disable days, set morning/evening hours, choose default slot durations (15m, 30m, 45m), and toggle emergency leave/vacation mode. *(Note: This is currently an isolated interactive component; adjustments save to local state and trigger notifications but do not dynamically recalculate slots in `BookingModal.tsx`.)*

#### 6. Earnings & Practice Payouts
- **Component:** [`DoctorEarnings.tsx`](file:///c:/Users/hp/.gemini/antigravity-ide/scratch/prancura-prototype/src/components/doctor/DoctorEarnings.tsx)
- **Features:** Displays consultation fee revenue, 10% platform commission deductions, net payout totals, bank account status, and monthly settlement ledgers.

---

### C. Clinic Portal (Multi-Branch Healthcare Enterprise)

The **Clinic Portal** ([`src/components/clinic/ClinicPortal.tsx`](file:///c:/Users/hp/.gemini/antigravity-ide/scratch/prancura-prototype/src/components/clinic/ClinicPortal.tsx)) manages polyclinics and outpatient health centers operating across multiple geographical locations.

```
┌────────────────────────────────────────────────────────┐
│                   Clinic Portal Modules                │
├───────────────────┬───────────────────┬────────────────┤
│ 1. ClinicDashboard│ 2. BranchManager  │ 3. DoctorRoster│
│ 4. PatientRegistry│ 5. ApptManager    │ 6. CalendarView│
│ 7. BillingLedger  │ 8. Prescriptions  │ 9. Referrals   │
└───────────────────┴───────────────────┴────────────────┘
```

#### 1. Multi-Branch Operations
- **Component:** [`ClinicBranchManager.tsx`](file:///c:/Users/hp/.gemini/antigravity-ide/scratch/prancura-prototype/src/components/clinic/ClinicBranchManager.tsx)
- **Features:** Manage branches (e.g., Mumbai Central, Bandra West, Thane). Admins can add new branches, configure operational hours, assign doctors, and set location coordinates. A global branch filter dropdown at the top of the portal filters appointments, revenue, and staff across all screens.

#### 2. Clinical Staff & Doctor Roster
- **Component:** [`ClinicDoctorManager.tsx`](file:///c:/Users/hp/.gemini/antigravity-ide/scratch/prancura-prototype/src/components/clinic/ClinicDoctorManager.tsx)
- **Features:** Onboard physicians, configure OPD consultation fees, assign room numbers, set working shifts, and track individual doctor consultation volumes and revenue.

#### 3. Patient Management & Electronic Dossiers
- **Component:** [`ClinicPatientManager.tsx`](file:///c:/Users/hp/.gemini/antigravity-ide/scratch/prancura-prototype/src/components/clinic/ClinicPatientManager.tsx)
- **Features:** Search and register ambulatory patients, record ABHA IDs, document chronic conditions and drug allergies, view historical clinic visits, and initiate new bookings.

#### 4. Appointment Scheduling & Visual Calendar
- **Components:** [`ClinicAppointmentManager.tsx`](file:///c:/Users/hp/.gemini/antigravity-ide/scratch/prancura-prototype/src/components/clinic/ClinicAppointmentManager.tsx), [`ClinicCalendarView.tsx`](file:///c:/Users/hp/.gemini/antigravity-ide/scratch/prancura-prototype/src/components/clinic/ClinicCalendarView.tsx)
- **Features:**
  - Appointment list with filtering by branch, doctor, status (`Confirmed`, `In-Consultation`, `Completed`, `Cancelled`, `No-Show`), and date.
  - Booking modal allowing reception staff to book walk-in or phone appointments.
  - Quick action workflow: check in patients, advance to consultation, reassign to another physician, or reschedule time slots.
  - High-density visual calendar (`ClinicCalendarView.tsx`) displaying hourly scheduling blocks across consultation suites.

#### 5. Diagnostic & Pharmacy Referrals
- **Components:** [`ClinicPharmacyReferrals.tsx`](file:///c:/Users/hp/.gemini/antigravity-ide/scratch/prancura-prototype/src/components/clinic/ClinicPharmacyReferrals.tsx), [`ClinicLabReferrals.tsx`](file:///c:/Users/hp/.gemini/antigravity-ide/scratch/prancura-prototype/src/components/clinic/ClinicLabReferrals.tsx)
- **Features:** Routes patient orders directly to affiliated pharmacy networks and pathology labs, tracking fulfillment statuses, test results, and partner commissions.

#### 6. Billing, Invoices & Revenue Analytics
- **Component:** [`ClinicBillingManager.tsx`](file:///c:/Users/hp/.gemini/antigravity-ide/scratch/prancura-prototype/src/components/clinic/ClinicBillingManager.tsx)
- **Features:** Multi-item invoice generator (OPD consultation, procedure fees, diagnostic charges, consumables). Supports Cash, Card, UPI, and TPA Insurance claims. Generates printable thermal and A4 PDF invoice previews.

---

### D. Super Admin Portal (Platform Operations & Governance)

The **Super Admin Portal** ([`src/components/admin/AdminPortal.tsx`](file:///c:/Users/hp/.gemini/antigravity-ide/scratch/prancura-prototype/src/components/admin/AdminPortal.tsx)) is the centralized command and compliance console for platform administrators.

```
┌────────────────────────────────────────────────────────┐
│                   Super Admin Modules                  │
├───────────────────┬───────────────────┬────────────────┤
│ 1. Executive KPIs │ 2. User Directory │ 3. PaymentAudit│
│ 4. Staff Registry │ 5. Verifications  │ 6. Review Mod  │
│ 7. Support Desk   │ 8. SLA Telemetry  │ 9. Governance  │
└───────────────────┴───────────────────┴────────────────┘
```

#### 1. Executive Platform Dashboard
- **Component:** [`AdminDashboard.tsx`](file:///c:/Users/hp/.gemini/antigravity-ide/scratch/prancura-prototype/src/components/admin/AdminDashboard.tsx)
- **Features:** Platform-wide metrics: Total Registered Citizens (`registeredUsers.length`), Active Verified Doctors (`doctors.length`), Cumulative Gross Billing Volume, SLA Resolution Compliance percentage, and server uptime.

#### 2. Registered Citizens Directory
- **Component:** [`UserDirectory.tsx`](file:///c:/Users/hp/.gemini/antigravity-ide/scratch/prancura-prototype/src/components/admin/UserDirectory.tsx)
- **Features:** Audit registered patients, inspect ABHA linking status, verify age/gender demographics, and suspend or reactivate citizen accounts using `toggleUserStatus(userId)`.

#### 3. Provider Medical Council Verification
- **Component:** [`ProviderVerification.tsx`](file:///c:/Users/hp/.gemini/antigravity-ide/scratch/prancura-prototype/src/components/admin/ProviderVerification.tsx)
- **Features:** Audits pending doctor registration applications. Displays submitted credentials: Medical Council registration number, state council affiliation, MBBS/MD degree certificates, and government identity proofs. Administrators can approve (`verifyDoctor(id, 'verified')`) or reject applications, instantly updating the doctor's status across all search directories.

#### 4. Payments, Escrow & Revenue Audit
- **Component:** [`PaymentAudit.tsx`](file:///c:/Users/hp/.gemini/antigravity-ide/scratch/prancura-prototype/src/components/admin/PaymentAudit.tsx)
- **Features:** Real-time financial ledger consuming `paymentRecords` from `PlatformContext`. Audits consultation transactions, platform fee commissions, doctor payouts, and automated patient refunds following appointment cancellations.

#### 5. Review Moderation & Reputation Governance
- **Component:** [`ReviewModeration.tsx`](file:///c:/Users/hp/.gemini/antigravity-ide/scratch/prancura-prototype/src/components/admin/ReviewModeration.tsx)
- **Features:** Moderates patient reviews for doctors and hospitals. Administrators can review feedback, remove abusive or unverified ratings (`deleteReview()`), and recalculate the provider's overall score dynamically.

#### 6. Support & SLA Desk
- **Component:** [`SupportDesk.tsx`](file:///c:/Users/hp/.gemini/antigravity-ide/scratch/prancura-prototype/src/components/admin/SupportDesk.tsx)
- **Features:** Centralized helpdesk managing tickets from patients, doctors, and clinics.

---

### E. Additional Ecosystem Portals

Beyond the four primary interfaces, the codebase includes complete implementations for **9 additional ecosystem personas**:

| Portal Component | File Path | Persona / Function | Key Capabilities Implemented |
|---|---|---|---|
| **Dedicated Support Portal** | [`DedicatedSupportPortal.tsx`](file:///c:/Users/hp/.gemini/antigravity-ide/scratch/prancura-prototype/src/components/support/DedicatedSupportPortal.tsx) | Omnichannel Helpdesk Agent Console | 11 interface filter tabs, SLA policy manager, knowledge base, internal audit notes |
| **Hospital EHR Portal** | [`HospitalPortal.tsx`](file:///c:/Users/hp/.gemini/antigravity-ide/scratch/prancura-prototype/src/components/hospital/HospitalPortal.tsx) | Apex Hospital Inpatient EHR | ABHA verification, OTP consent unlocking, lab reports, imaging DICOM preview, inpatient timeline |
| **Ambulance Emergency Portal** | [`AmbulancePortal.tsx`](file:///c:/Users/hp/.gemini/antigravity-ide/scratch/prancura-prototype/src/components/ambulance/AmbulancePortal.tsx) | 108 Emergency Fleet & Crew | Dispatch HQ console, mobile crew terminal, GPS route map, emergency requisition queue |
| **Paramedic Field Terminal** | [`ParamedicPortal.tsx`](file:///c:/Users/hp/.gemini/antigravity-ide/scratch/prancura-prototype/src/components/paramedic/ParamedicPortal.tsx) | Emergency Paramedic / ePCR | Stat priority assignments, live vitals recording, clinical intervention log, hospital handover |
| **Blood Bank Portal** | [`BloodBankPortal.tsx`](file:///c:/Users/hp/.gemini/antigravity-ide/scratch/prancura-prototype/src/components/bloodbank/BloodBankPortal.tsx) | Blood Transfusion & Donor Grid | Blood group stock inventory (A+, O-, etc.), emergency broadcast alerts, donation camp scheduler |
| **Diagnostic Laboratory Portal** | [`LaboratoryPortal.tsx`](file:///c:/Users/hp/.gemini/antigravity-ide/scratch/prancura-prototype/src/components/laboratory/LaboratoryPortal.tsx) | Pathology & Diagnostics Center | Sample accessioning, barcoding, test parameter entry, pathologist verification, PDF report generation |
| **Radiology & Imaging Portal** | [`RadiologyPortal.tsx`](file:///c:/Users/hp/.gemini/antigravity-ide/scratch/prancura-prototype/src/components/imaging/RadiologyPortal.tsx) | Medical Imaging & PACS Hub | Modality scheduler (MRI, CT, X-Ray, Ultrasound), DICOM viewer simulation, radiologist diagnostic report pad |
| **Medical Equipment Hub** | [`EquipmentHubPortal.tsx`](file:///c:/Users/hp/.gemini/antigravity-ide/scratch/prancura-prototype/src/components/equipment/EquipmentHubPortal.tsx) | Assistive & Hospital Device Exchange | Oxygen concentrators, wheelchairs, ICU beds donation/rental workflows, logistics handover |
| **Pharmacy Fulfillment Portal** | [`PharmacyPortal.tsx`](file:///c:/Users/hp/.gemini/antigravity-ide/scratch/prancura-prototype/src/components/pharmacy/PharmacyPortal.tsx) | Retail & Hospital Pharmacy | e-Prescription queue, medication stock manager, dispensing verification, home delivery dispatcher |

---

## 5. Complete User Journey Maps

---

### Journey 1: Patient Books an Appointment

```
[PatientHome] ──► [DoctorSearch] ──► [DoctorDetail] ──► [BookingModal] ──► [PlatformContext] ──► [DoctorQueue]
```

1. **Starting Point:** Patient opens the **Patient App** at `patientScreen = 'home'`.
2. **User Action:** Clicks "Consult Doctor" button on the dashboard or selects "Doctors" from the navigation drawer.
3. **Screen Opened:** [`DoctorSearch.tsx`](file:///c:/Users/hp/.gemini/antigravity-ide/scratch/prancura-prototype/src/components/patient/DoctorSearch.tsx) opens, displaying the searchable directory of verified doctors.
4. **Data Input & Filters:** User selects "Cardiology", sets mode to "Video Call", and clicks on "Dr. Priya Sharma".
5. **Detail Screen:** [`DoctorDetail.tsx`](file:///c:/Users/hp/.gemini/antigravity-ide/scratch/prancura-prototype/src/components/patient/DoctorDetail.tsx) opens displaying qualifications, fee (₹750), and reviews. User clicks "Book Appointment".
6. **Modal Form:** [`BookingModal.tsx`](file:///c:/Users/hp/.gemini/antigravity-ide/scratch/prancura-prototype/src/components/patient/BookingModal.tsx) opens. User selects Date (`Today`), Time Slot (`03:30 PM`), Relation (`Self`), describes symptoms ("Mild palpitations"), and selects payment method (`UPI`).
7. **Validation:** Checks that a date, time slot, and patient name exist. If guest, prompts login.
8. **Execution Function:** Clicking "Pay & Confirm" calls `bookAppointment(newAptData)` in [`PlatformContext.tsx`](file:///c:/Users/hp/.gemini/antigravity-ide/scratch/prancura-prototype/src/context/PlatformContext.tsx).
9. **Data Mutation:**
   - Appends new `Appointment` object with unique ID `apt-103` to `appointments` state.
   - Automatically invokes `addPaymentRecord()` creating invoice `INV-2026-XXXX` and transaction `TXN-PRAN-XXXX`.
10. **Resulting Views:**
    - **Patient App:** Modal advances to Step 4 (Success Checkmark). Redirects to `patientScreen = 'appointments'`, showing the active appointment card with countdown.
    - **Doctor Portal:** The patient appears in **Doctor Dashboard** ([`DoctorDashboard.tsx`](file:///c:/Users/hp/.gemini/antigravity-ide/scratch/prancura-prototype/src/components/doctor/DoctorDashboard.tsx)) under "Today's Appointment Queue" for Dr. Priya Sharma.
    - **Super Admin Portal:** The ₹750 consultation payment appears in **Payment Audit** ([`PaymentAudit.tsx`](file:///c:/Users/hp/.gemini/antigravity-ide/scratch/prancura-prototype/src/components/admin/PaymentAudit.tsx)).

---

### Journey 2: Patient Submits Support Ticket & Super Admin Resolves It

```
[PatientProfile] ──► [UserSupportCenter] ──► [PlatformContext] ──► [SupportDesk] ──► [SLA Resolution]
```

1. **Starting Point:** Patient is logged into the Patient App and navigates to `patientScreen = 'profile'`.
2. **User Action:** Clicks "Support & Helpdesk" tile.
3. **Screen Opened:** [`UserSupportCenter.tsx`](file:///c:/Users/hp/.gemini/antigravity-ide/scratch/prancura-prototype/src/components/support/UserSupportCenter.tsx) opens.
4. **Data Input:** User clicks "New Ticket", selects Category (`Billing & Refund`), Priority (`High`), Subject ("Double deduction on consultation apt-102"), and enters description.
5. **Validation:** Verifies subject and description are not empty.
6. **Execution Function:** Form submit calls `createTicket(...)` in [`PlatformContext.tsx`](file:///c:/Users/hp/.gemini/antigravity-ide/scratch/prancura-prototype/src/context/PlatformContext.tsx).
7. **Data Mutation:** Generates ticket `PRAN-TK-8842` with `userRole: 'patient'`, calculates target SLA (`120 mins`), sets status to `Open`, and prepends to `tickets` state.
8. **Patient Result:** Ticket appears in patient's active ticket list with status badge "Open" and live SLA timer.
9. **Super Admin Response:**
   - Admin switches role to `admin` and opens **Support & SLA Desk** ([`SupportDesk.tsx`](file:///c:/Users/hp/.gemini/antigravity-ide/scratch/prancura-prototype/src/components/admin/SupportDesk.tsx)).
   - Ticket `PRAN-TK-8842` appears in the queue highlighted in Amber (High Priority).
   - Admin selects the ticket, reviews the conversation thread, types an internal note (`addInternalNote()`), and replies to the patient (`replyToTicket()`).
   - Admin clicks "Resolve Ticket", triggering `resolveTicket()`.
10. **Cross-Interface Result:** The ticket status transitions to `Resolved`. The patient's view updates to show the resolution note and the closed timeline audit trail.

---

### Journey 3: Doctor Registers and Super Admin Audits Credentials

```
[DoctorAuth] ──► [PlatformContext] ──► [ProviderVerification] ──► [DoctorDirectory]
```

1. **Starting Point:** User switches role to `doctor` while logged out.
2. **User Action:** Selects "New Doctor Registration" tab on [`DoctorAuth.tsx`](file:///c:/Users/hp/.gemini/antigravity-ide/scratch/prancura-prototype/src/components/doctor/DoctorAuth.tsx).
3. **Form Entry:** Enters name ("Dr. Rajesh Khanna"), specialty ("Orthopedics"), Medical Council Reg No ("NMC-2018-9921"), Council ("Delhi Medical Council"), consultation fee (₹800), and experience (12 years).
4. **Validation:** Checks required registration numbers and credentials.
5. **Execution Function:** Form submit calls `registerDoctor()` in [`PlatformContext.tsx`](file:///c:/Users/hp/.gemini/antigravity-ide/scratch/prancura-prototype/src/context/PlatformContext.tsx).
6. **Data Mutation:** Creates `DoctorUser` and `Doctor` entity with `verificationStatus: 'pending'`. The doctor is logged in to their terminal, but sees an amber banner: *"Pending NMC Audit"*.
7. **Admin Intervention:** Admin switches role to `admin` and opens **Provider Verification** ([`ProviderVerification.tsx`](file:///c:/Users/hp/.gemini/antigravity-ide/scratch/prancura-prototype/src/components/admin/ProviderVerification.tsx)).
8. **Admin Audit:** Dr. Rajesh Khanna appears at the top of the pending audit table. Admin inspects the license document preview and clicks "Approve Provider".
9. **Execution Function:** Calls `verifyDoctor(docId, 'verified')` in `PlatformContext`.
10. **Result:** Doctor's status flips to `verified`. The doctor now displays the verified badge in the Patient App search directory and can receive public patient bookings.

---

### Journey 4: Patient Manages ABHA Consent & Hospital Accesses Records

```
[ShareSettings] ──► [PlatformContext.patientConsents] ──► [HospitalPortal] ──► [OTP Unlocking]
```

1. **Starting Point:** Patient opens **Patient App** -> Menu -> "ABHA Consent & Data Sharing" ([`ShareSettings.tsx`](file:///c:/Users/hp/.gemini/antigravity-ide/scratch/prancura-prototype/src/components/patient/ShareSettings.tsx)).
2. **User Action:** Selects "Apollo Multispecialty Hospital" from the recipient directory.
3. **Permission Configuration:** Patient enables "Lab Reports" and "Prescriptions", but unchecks "Psychiatric Consultations". Selects expiry "7 Days" and clicks "Save Consent Settings".
4. **Data Mutation:** Calls `savePatientConsent()` in [`PlatformContext.tsx`](file:///c:/Users/hp/.gemini/antigravity-ide/scratch/prancura-prototype/src/context/PlatformContext.tsx), updating `patientConsents` state.
5. **Hospital Portal Action:** User switches role to `hospital` ([`HospitalPortal.tsx`](file:///c:/Users/hp/.gemini/antigravity-ide/scratch/prancura-prototype/src/components/hospital/HospitalPortal.tsx)).
6. **Patient Search:** Hospital staff enters Arjun Sharma's ABHA ID (`91-8849-2011-4029`).
7. **Consent Check:** `HospitalPortal` evaluates `patientConsents.find(c => c.recipientId === 'hosp-del-101')`. Confirms consent status is `active`.
8. **OTP Verification Gate:** Hospital clicks "Request OTP Access". A simulated 6-digit OTP (`482019`) is sent and entered.
9. **Granular Record Filtering:** The hospital dossier unlocks. The hospital can view and download Lab Reports and Prescriptions, but the denied categories are locked with an ABDM Consent Shield.
10. **Revocation Test:** Returning to the Patient App and clicking "Revoke Access" immediately sets `status: 'revoked'`. Re-checking the Hospital Portal immediately locks the dossier.

---

## 6. Cross-Interface Connectivity Matrix

```
                   PlatformContext (Shared React Context)
        ┌─────────────────────────┼─────────────────────────┐
        │                         │                         │
┌───────▼────────┐       ┌────────▼───────┐        ┌────────▼───────┐
│  Patient App   │       │ Doctor Portal  │        │  Admin Portal  │
│  Appointments  │◄─────►│  Appointments  │        │ Payment Ledger │
│  Doctor Search │◄─────►│  Doctor Entity │◄──────►│  Verification  │
│ Support Tickets│◄─────►│ Support Tickets│◄──────►│  Support Desk  │
│  ABHA Consent  │───────┼────────────────┼───────►│  Hospital EHR  │
└────────────────┘       └────────────────┘        └────────────────┘
        ▲
        │ (NOT CONNECTED)
        ▼
┌──────────────────────────────────────────┐
│              Clinic Portal               │
│ (Maintains private ClinicAppointment[],  │
│  ClinicDoctor[], ClinicPatient[] state)  │
└──────────────────────────────────────────┘
```

| Cross-Interface Interaction | Involved Portals | Shared Data Entity | Actual Implementation Status | Technical Mechanism |
|---|---|---|---|---|
| **Patient Booking ➔ Doctor Queue** | Patient App ➔ Doctor Portal | `appointments: Appointment[]` | **Fully Connected** | Both components read and write to `PlatformContext.appointments`. Booking in `BookingModal.tsx` immediately appears in `DoctorDashboard.tsx`. |
| **Doctor Registration ➔ Admin Verification** | Doctor Portal ➔ Super Admin | `doctors: Doctor[]` | **Fully Connected** | `registerDoctor()` creates a `pending` doctor in `PlatformContext.doctors`. Admin verifies via `verifyDoctor()`, immediately updating the doctor's status. |
| **Support Tickets ➔ Support Desks** | Patient / Doctor / Clinic ➔ Admin & Support | `tickets: SupportTicket[]` | **Fully Connected** | `createTicket()`, `replyToTicket()`, `resolveTicket()` all update `PlatformContext.tickets`. Visible across Patient App, Doctor Portal, and Admin Support Desk. |
| **Patient Consent ➔ Hospital Dossier** | Patient App ➔ Hospital Portal | `patientConsents: PatientConsentGrant[]` | **Fully Connected** | `savePatientConsent()` and `revokePatientConsent()` in `PlatformContext` are directly observed by `HospitalPortal.tsx`. |
| **Patient Booking ➔ Admin Payment Audit** | Patient App ➔ Super Admin | `paymentRecords: PaymentRecord[]` | **Fully Connected** | `bookAppointment()` automatically invokes `addPaymentRecord()`, which populates `PaymentAudit.tsx`. |
| **Patient Booking ➔ Clinic Calendar** | Patient App ➔ Clinic Portal | Appointments | **Not Connected (Isolated)** | `ClinicPortal.tsx` maintains its own private `ClinicAppointment[]` state initialized from `clinicMockData.ts`. Patient bookings do not appear on the Clinic Calendar. |
| **Doctor Availability ➔ Patient Slots** | Doctor Portal ➔ Patient App | Schedule / Slots | **Simulated / UI-Only** | `DoctorSchedule.tsx` changes are stored in local component state. `BookingModal.tsx` uses a static hardcoded array of slots. |
| **Clinic Doctors ➔ Doctor Portal Login** | Clinic Portal ➔ Doctor Portal | Doctor Accounts | **Simulated / Disconnected** | Adding a doctor in `ClinicDoctorManager.tsx` updates clinic state only; it does not register an account in `doctorAuth`. |
| **Ambulance Dispatch ➔ Paramedic Terminal** | Ambulance ➔ Paramedic Portal | Active Incidents | **Mock Synchronization** | Both portals display matching incident IDs (`INC-2026-881`, Sunil Verma) loaded from mock files, but mutations do not sync in real time. |
| **Pharmacy Referrals ➔ Pharmacy Dispensing** | Doctor / Clinic ➔ Pharmacy Portal | Prescription Orders | **Simulated / Disconnected** | Doctor pharmacy referrals update reward points in `PlatformContext`, but do not inject into `PharmacyPortal.tsx` order queues. |

---

## 7. Deep Dive: Appointment Scheduling Logic

### 7.1 How Patient Slots are Generated
- In [`src/components/patient/BookingModal.tsx`](file:///c:/Users/hp/.gemini/antigravity-ide/scratch/prancura-prototype/src/components/patient/BookingModal.tsx) (lines 44–58), available dates and slots are defined as **static hardcoded arrays**:
  ```typescript
  const dates = [
    { label: 'Today', date: '2026-10-15', day: 'Thu' },
    { label: 'Tomorrow', date: '2026-10-16', day: 'Fri' },
    { label: '17 Oct', date: '2026-10-17', day: 'Sat' },
  ];
  const slots = ['10:00 AM', '11:30 AM', '02:00 PM', '03:30 PM', '05:00 PM', '06:30 PM'];
  ```
- **Slot Availability Evaluation:** There is currently **no logic checking whether a slot is already booked**. All 6 slots remain selectable regardless of existing appointments.

### 7.2 Double-Booking Prevention
- **Current Status:** **Unimplemented.**
- If a patient books `10:00 AM` on `2026-10-15` with Dr. Priya Sharma, another patient can book the exact same slot. The system does not filter out `appointments.some(a => a.doctorId === docId && a.date === date && a.timeSlot === slot && a.status !== 'cancelled')`.

### 7.3 Working Hours, Breaks & Leaves
- In [`src/components/doctor/DoctorSchedule.tsx`](file:///c:/Users/hp/.gemini/antigravity-ide/scratch/prancura-prototype/src/components/doctor/DoctorSchedule.tsx), doctors can configure daily operating shifts, default slot durations (15m, 30m, 45m), and toggle vacation mode.
- However, clicking "Save Changes" only calls `showToast('success', 'Schedule Updated', ...)`. It does not persist these rules to `PlatformContext` or alter the slot generator in `BookingModal.tsx`.

### 7.4 Clinic Portal Appointment Logic
- In [`src/components/clinic/ClinicAppointmentManager.tsx`](file:///c:/Users/hp/.gemini/antigravity-ide/scratch/prancura-prototype/src/components/clinic/ClinicAppointmentManager.tsx), clinic receptionists book walk-ins using a separate 12-slot array:
  ```typescript
  const availableSlots = [
    '09:00 AM - 09:30 AM', '09:30 AM - 10:00 AM', '10:00 AM - 10:30 AM',
    '10:30 AM - 11:00 AM', '11:00 AM - 11:30 AM', '11:30 AM - 12:00 PM',
    '02:00 PM - 02:30 PM', '02:30 PM - 03:00 PM', '03:00 PM - 03:30 PM',
    '04:00 PM - 04:30 PM', '05:00 PM - 05:30 PM', '06:00 PM - 06:30 PM'
  ];
  ```
- Rescheduling an appointment runs `handleRescheduleAppointment(aptId, date, timeSlot, branchId)`, which updates the clinic's local appointment array.

---

## 8. Deep Dive: Support Center & SLA Telemetry Engine

The platform features an enterprise-grade support architecture modeled across [`src/components/admin/SupportDesk.tsx`](file:///c:/Users/hp/.gemini/antigravity-ide/scratch/prancura-prototype/src/components/admin/SupportDesk.tsx), [`src/components/support/DedicatedSupportPortal.tsx`](file:///c:/Users/hp/.gemini/antigravity-ide/scratch/prancura-prototype/src/components/support/DedicatedSupportPortal.tsx), and [`src/components/support/UserSupportCenter.tsx`](file:///c:/Users/hp/.gemini/antigravity-ide/scratch/prancura-prototype/src/components/support/UserSupportCenter.tsx).

```
                      Support Lifecycle & SLA Architecture
                      
[User Support Center]
  (Patient / Doctor)
          │
          │ createTicket()
          ▼
┌──────────────────┐      assignTicketAgent()      ┌──────────────────┐
│  PlatformContext ├──────────────────────────────►│   Support Desk   │
│  tickets State   │◄──────────────────────────────┤  (Super Admin)   │
└─────────┬────────┘       replyToTicket()         └─────────▲────────┘
          │                addInternalNote()                 │
          │                updateTicketStatus()              │
          ▼                                                  │
┌────────────────────────────────────────────────────────────┴────────┐
│                      SLA Telemetry & Engine                         │
│  - Default Targets: Urgent (30m), High (120m), Med (240m), Low (480m│
│  - Real Calculations: Total, Open, In-Progress, Overdue / Breached  │
│  - Audit Trail: Immutable chronological SupportTimelineEvent[]      │
└─────────────────────────────────────────────────────────────────────┘
```

### 8.1 Data Model
Every support request conforms to [`SupportTicket`](file:///c:/Users/hp/.gemini/antigravity-ide/scratch/prancura-prototype/src/types/support.ts):
- `ticketNumber`: Standardized tracking code (e.g., `PRAN-TK-8812`).
- `userRole`: Originating persona (`patient`, `doctor`, `clinic`, `hospital`, etc.).
- `category`: `Booking & Schedule`, `Billing & Refund`, `Prescription Issue`, `Provider Dispute`, `Technical`, `General Inquiry`.
- `priority`: `Urgent`, `High`, `Medium`, `Low`.
- `status`: `Open`, `In Progress`, `Waiting for User`, `Resolved`, `Closed`.
- `slaRemainingMinutes` & `slaTargetMinutes`: Target response and resolution windows.
- `slaStatus`: `Within SLA`, `Approaching Breach`, `Breached`.
- `messages`: Full message history distinguishing public messages from confidential internal notes (`isInternalNote: true`).
- `timeline`: Immutable chronological audit log (`SupportTimelineEvent[]`) tracking creation, assignment, replies, priority adjustments, and status transitions.

### 8.2 SLA Telemetry Logic
- **SLA Policy Thresholds:** Defined in `PlatformContext.slaConfigs` ([`src/mock/supportMockData.ts`](file:///c:/Users/hp/.gemini/antigravity-ide/scratch/prancura-prototype/src/mock/supportMockData.ts)):
  - **Urgent:** 30 minutes target.
  - **High:** 120 minutes (2 hours) target.
  - **Medium:** 240 minutes (4 hours) target.
  - **Low:** 480 minutes (8 hours) target.
- **Dynamic KPI Calculations:** In [`SupportDesk.tsx`](file:///c:/Users/hp/.gemini/antigravity-ide/scratch/prancura-prototype/src/components/admin/SupportDesk.tsx) (lines 70–76), dashboard counters are calculated dynamically from active state:
  ```typescript
  const totalTickets = tickets.length;
  const openTickets = tickets.filter(t => t.status === 'Open').length;
  const inProgressTickets = tickets.filter(t => t.status === 'In Progress').length;
  const urgentTickets = tickets.filter(t => t.priority === 'Urgent').length;
  const resolvedToday = tickets.filter(t => t.status === 'Resolved' || t.status === 'Closed').length;
  const overdueTickets = tickets.filter(t => t.slaStatus === 'Breached' || (t.slaRemainingMinutes <= 0 && t.status !== 'Resolved' && t.status !== 'Closed')).length;
  ```
- **Policy Calibration:** Administrators can open the SLA Configuration modal in `SupportDesk.tsx`, adjust target minutes (e.g., changing High priority from 120m to 90m), and call `updateSLAConfig()`, which recalibrates SLA targets for subsequent tickets.

---

## 9. Architecture & Workflow Diagrams

### Diagram 1: Application Architecture & Component Topology

```mermaid
graph TD
    HTML[index.html] --> Main[src/main.tsx]
    Main --> App[src/App.tsx]
    App --> Provider[PlatformProvider in PlatformContext.tsx]
    
    subgraph Global_Layout[Global Layout Shell]
        Provider --> TopNav[TopNavBar.tsx]
        TopNav --> Drawer[MobileNavigationDrawer.tsx]
        TopNav --> Search[UniversalSearchBar.tsx]
        Provider --> Toast[ToastContainer.tsx]
        Provider --> Guide[EcosystemGuideModal.tsx]
    end

    subgraph State_Management[State Layer]
        Provider --> ContextState[(PlatformContext State)]
        ContextState --> MockData[mockData.ts / supportMockData.ts / clinicMockData.ts]
        Services[In-Memory Services: LabService / ImagingService / EquipmentService]
    end

    subgraph Portals_Router[Role-Based Portal Dispatcher]
        Provider --> |role == 'patient'| PatientApp[PatientApp.tsx]
        Provider --> |role == 'doctor'| DoctorPortal[DoctorPortal.tsx]
        Provider --> |role == 'clinic'| ClinicPortal[ClinicPortal.tsx]
        Provider --> |role == 'admin'| AdminPortal[AdminPortal.tsx]
        Provider --> |role == 'hospital'| HospitalPortal[HospitalPortal.tsx]
        Provider --> |role == 'support'| SupportPortal[DedicatedSupportPortal.tsx]
        Provider --> |role == 'ambulance'| AmbulancePortal[AmbulancePortal.tsx]
        Provider --> |role == 'paramedic'| ParamedicPortal[ParamedicPortal.tsx]
        Provider --> |role == 'bloodbank'| BloodBankPortal[BloodBankPortal.tsx]
        Provider --> |role == 'laboratory'| LabPortal[LaboratoryPortal.tsx]
        Provider --> |role == 'radiology'| ImagingPortal[RadiologyPortal.tsx]
        Provider --> |role == 'equipment'| EquipPortal[EquipmentHubPortal.tsx]
        Provider --> |role == 'pharmacy'| PharmacyPortal[PharmacyPortal.tsx]
    end
```

---

### Diagram 2: Appointment Booking & Consultation Workflow

```mermaid
sequenceDiagram
    autonumber
    actor Patient
    participant PApp as PatientApp (BookingModal)
    participant Ctx as PlatformContext
    participant DocPortal as DoctorPortal (Dashboard)
    participant ConsultRoom as DoctorConsultationRoom
    participant Admin as AdminPortal (PaymentAudit)

    Patient->>PApp: Selects Doctor, Date, Time Slot & Consult Mode
    Patient->>PApp: Submits Booking & Chooses UPI Payment
    PApp->>Ctx: bookAppointment(newAptData)
    Ctx->>Ctx: Creates Appointment (id: apt-XXX, status: 'confirmed')
    Ctx->>Ctx: addPaymentRecord(amount, 'Doctor Consultation', 'Successful')
    Ctx-->>PApp: Return confirmed appointment
    PApp->>Patient: Displays Confirmation & Booking Receipt
    
    Note over Ctx,DocPortal: Real-Time Context State Update
    DocPortal->>DocPortal: Patient appears in Doctor Today's Queue
    
    Doctor->>ConsultRoom: Starts Telehealth Video Consultation
    ConsultRoom->>Patient: Simulates WebRTC Call Connection
    Doctor->>ConsultRoom: Types Rx & Clinical Advice
    Doctor->>ConsultRoom: Clicks 'Complete Consultation & Sign Rx'
    ConsultRoom->>Ctx: completeAppointmentConsultation(aptId, prescription)
    Ctx->>Ctx: Updates Appointment (status: 'completed', prescription)
    
    Admin->>Admin: Reviews consultation fee & audit in PaymentAudit.tsx
```

---

### Diagram 3: Support Ticket Lifecycle & SLA Workflow

```mermaid
flowchart TD
    Start([User encounters issue]) --> Create[UserSupportCenter.tsx: Creates Ticket]
    Create --> Form[Select Category, Priority: Urgent/High/Med/Low, Subject, Details]
    Form --> Submit[Calls PlatformContext.createTicket]
    
    subgraph Engine[SLA & Ticket Engine]
        Submit --> GenID[Assign Ticket # PRAN-TK-XXXX]
        GenID --> SLA[Look up SLA Target Minutes from slaConfigs]
        SLA --> InitTimeline[Append initial SupportTimelineEvent]
        InitTimeline --> SaveTicket[(PlatformContext.tickets State)]
    end
    
    SaveTicket --> AdminView[Admin SupportDesk.tsx / DedicatedSupportPortal.tsx]
    AdminView --> Assign[Admin assigns agent: assignTicketAgent]
    AdminView --> Note[Admin adds internal audit note: addInternalNote]
    AdminView --> Reply[Admin sends message: replyToTicket]
    Reply --> StatusWait[Status: 'Waiting for User' or 'In Progress']
    
    StatusWait --> Resolve[Admin clicks 'Resolve Ticket': resolveTicket]
    Resolve --> StatusResolved[Status: 'Resolved', resolvedAt timestamp recorded]
    StatusResolved --> NotifyUser[User views resolved ticket & timeline audit]
```

---

### Diagram 4: Entity Data Flow & State Sharing Map

```mermaid
graph LR
    subgraph Entities[Core Data Entities in PlatformContext]
        D[(doctors[])]
        A[(appointments[])]
        T[(tickets[])]
        P[(paymentRecords[])]
        C[(patientConsents[])]
        U[(registeredUsers[])]
    end

    subgraph Patient_Domain[Patient App]
        P_Search[DoctorSearch] -->|reads| D
        P_Book[BookingModal] -->|creates| A
        P_Book -->|creates| P
        P_Consent[ShareSettings] -->|writes| C
        P_Support[UserSupportCenter] -->|creates/reads| T
    end

    subgraph Doctor_Domain[Doctor Portal]
        D_Queue[DoctorDashboard] -->|reads| A
        D_Room[DoctorConsultationRoom] -->|updates status/Rx| A
        D_Room -->|reads consent| C
        D_Auth[DoctorAuth] -->|registers pending| D
        D_Support[UserSupportCenter] -->|creates/reads| T
    end

    subgraph Admin_Domain[Super Admin Portal]
        A_Verif[ProviderVerification] -->|audits & approves| D
        A_Pay[PaymentAudit] -->|audits revenue/refunds| P
        A_Users[UserDirectory] -->|manages status| U
        A_Desk[SupportDesk] -->|manages/resolves| T
    end

    subgraph Hospital_Domain[Hospital EHR Portal]
        H_Dossier[HospitalPortal] -->|verifies permissions| C
    end
```

---

## 10. Feature Implementation Inventory

This inventory distinguishes between features that are **fully implemented in the frontend**, **partially implemented**, **simulated with local mock state**, or **UI-only demonstrations**:

| Feature / Module | Interface | Relevant File Paths | Current Implementation Details | Data Source | Implementation Status |
|---|---|---|---|---|---|
| **Role-Based Portal Routing** | Global Shell | [`App.tsx`](file:///c:/Users/hp/.gemini/antigravity-ide/scratch/prancura-prototype/src/App.tsx), [`TopNavBar.tsx`](file:///c:/Users/hp/.gemini/antigravity-ide/scratch/prancura-prototype/src/components/common/TopNavBar.tsx) | Switching `role` dynamically mounts corresponding portal view | `PlatformContext.role` | **Fully Implemented** |
| **Doctor Search & Specialty Filters** | Patient App | [`DoctorSearch.tsx`](file:///c:/Users/hp/.gemini/antigravity-ide/scratch/prancura-prototype/src/components/patient/DoctorSearch.tsx) | Dynamic client-side filtering by specialty, mode, rating, gender | `PlatformContext.doctors` | **Fully Implemented** |
| **Appointment Booking Engine** | Patient App | [`BookingModal.tsx`](file:///c:/Users/hp/.gemini/antigravity-ide/scratch/prancura-prototype/src/components/patient/BookingModal.tsx) | 4-step wizard; updates appointments and generates payment invoice | `PlatformContext.bookAppointment` | **Fully Implemented (Frontend)** |
| **Doctor Appointment Queue** | Doctor Portal | [`DoctorDashboard.tsx`](file:///c:/Users/hp/.gemini/antigravity-ide/scratch/prancura-prototype/src/components/doctor/DoctorDashboard.tsx) | Renders appointments matching `currentDoctor.id` in real time | `PlatformContext.appointments` | **Fully Implemented** |
| **Telehealth Room & e-Prescription** | Doctor Portal | [`DoctorConsultationRoom.tsx`](file:///c:/Users/hp/.gemini/antigravity-ide/scratch/prancura-prototype/src/components/doctor/DoctorConsultationRoom.tsx) | Video call simulator, OTP consent gate, prescription creator | `PlatformContext.completeAppointmentConsultation` | **Fully Implemented (Frontend)** |
| **Appointment Cancellation & Refund** | Patient App | [`AppointmentList.tsx`](file:///c:/Users/hp/.gemini/antigravity-ide/scratch/prancura-prototype/src/components/patient/AppointmentList.tsx) | Cancels appointment and appends refund transaction to ledger | `PlatformContext.cancelAppointment` | **Fully Implemented** |
| **ABHA Consent & Data Sharing** | Patient App | [`ShareSettings.tsx`](file:///c:/Users/hp/.gemini/antigravity-ide/scratch/prancura-prototype/src/components/patient/ShareSettings.tsx) | Granular category permissions, expiration settings, instant revoke | `PlatformContext.patientConsents` | **Fully Implemented** |
| **Hospital Consent & Dossier Unlock** | Hospital EHR | [`HospitalPortal.tsx`](file:///c:/Users/hp/.gemini/antigravity-ide/scratch/prancura-prototype/src/components/hospital/HospitalPortal.tsx) | Evaluates patient consent grants; enforces category shields | `PlatformContext.patientConsents` | **Fully Implemented** |
| **Provider Credential Audit** | Super Admin | [`ProviderVerification.tsx`](file:///c:/Users/hp/.gemini/antigravity-ide/scratch/prancura-prototype/src/components/admin/ProviderVerification.tsx) | Audits pending doctor applications and updates verification status | `PlatformContext.verifyDoctor` | **Fully Implemented** |
| **Support Desk & SLA Tracking** | Super Admin | [`SupportDesk.tsx`](file:///c:/Users/hp/.gemini/antigravity-ide/scratch/prancura-prototype/src/components/admin/SupportDesk.tsx) | Multi-role ticket queue, SLA calculation, timeline audit log | `PlatformContext.tickets` | **Fully Implemented** |
| **Doctor Schedule Slot Generator** | Doctor Portal | [`DoctorSchedule.tsx`](file:///c:/Users/hp/.gemini/antigravity-ide/scratch/prancura-prototype/src/components/doctor/DoctorSchedule.tsx) | UI for setting slot length and working hours | Local React State | **UI-Only / Simulation** |
| **Double-Booking Prevention** | Patient App | [`BookingModal.tsx`](file:///c:/Users/hp/.gemini/antigravity-ide/scratch/prancura-prototype/src/components/patient/BookingModal.tsx) | Conflict detection for already booked doctor slots | None | **Not Found / Missing** |
| **Clinic Multi-Branch Manager** | Clinic Portal | [`ClinicBranchManager.tsx`](file:///c:/Users/hp/.gemini/antigravity-ide/scratch/prancura-prototype/src/components/clinic/ClinicBranchManager.tsx) | Add/edit branches and filter clinic data by branch | Local Clinic State | **Fully Implemented (Clinic Local)** |
| **Clinic Appointment Scheduling** | Clinic Portal | [`ClinicAppointmentManager.tsx`](file:///c:/Users/hp/.gemini/antigravity-ide/scratch/prancura-prototype/src/components/clinic/ClinicAppointmentManager.tsx) | Book, reschedule, reassign walk-in clinic appointments | Local Clinic State | **Fully Implemented (Clinic Local)** |
| **Clinic-to-Patient Appointment Sync** | Cross-Portal | Clinic ➔ Patient | Syncing clinic-booked appointments to Patient App | N/A | **Not Implemented** |
| **AI Medical Chatbot** | Patient App | [`AIChatbotDrawer.tsx`](file:///c:/Users/hp/.gemini/antigravity-ide/scratch/prancura-prototype/src/components/patient/AIChatbotDrawer.tsx) | Rule-based conversational healthcare assistant | Local Component State | **Simulated Interaction** |
| **Emergency Ambulance Dispatch** | Patient App | [`EmergencyHub.tsx`](file:///c:/Users/hp/.gemini/antigravity-ide/scratch/prancura-prototype/src/components/patient/EmergencyHub.tsx) | Triggers emergency dispatch state and live tracking banner | `PlatformContext.emergencyDispatch` | **Simulated Workflow** |
| **Ambulance Mobile Crew Terminal** | Ambulance | [`AmbulancePortal.tsx`](file:///c:/Users/hp/.gemini/antigravity-ide/scratch/prancura-prototype/src/components/ambulance/AmbulancePortal.tsx) | Live map routing, dispatch acceptance, ALS telemetry | Local Portal State | **Fully Implemented (Frontend)** |
| **Paramedic Field Terminal (ePCR)** | Paramedic | [`ParamedicPortal.tsx`](file:///c:/Users/hp/.gemini/antigravity-ide/scratch/prancura-prototype/src/components/paramedic/ParamedicPortal.tsx) | Record vital signs, triage codes, hospital handover | Local Portal State | **Fully Implemented (Frontend)** |
| **Laboratory Test Order Fulfillment** | Laboratory | [`LaboratoryPortal.tsx`](file:///c:/Users/hp/.gemini/antigravity-ide/scratch/prancura-prototype/src/components/laboratory/LaboratoryPortal.tsx) | Sample accessioning, result entry, pathologist sign-off | `labService.ts` (In-Memory Singleton) | **Fully Implemented (Service Layer)** |
| **Radiology PACS & Imaging Hub** | Radiology | [`RadiologyPortal.tsx`](file:///c:/Users/hp/.gemini/antigravity-ide/scratch/prancura-prototype/src/components/imaging/RadiologyPortal.tsx) | Modality scheduling (MRI/CT), DICOM viewer simulation | `imagingService.ts` (In-Memory Singleton) | **Fully Implemented (Service Layer)** |
| **Backend REST/GraphQL APIs** | Server Layer | None | Endpoints for persistent database storage | None | **Not Implemented (Frontend Only)** |
| **Persistent Browser Storage** | Client Layer | None | `localStorage` or `sessionStorage` caching | None | **Not Implemented (In-Memory Only)** |

---

## 11. Code Explanation in Beginner-Friendly Language

### 11.1 Key Technical Terms Defined

- **React Context (`PlatformContext`):** Think of this as the **central nervous system** of the application. In standard React, passing data from a parent to a child component requires "props". React Context allows any component—whether it's the Doctor Queue or the Super Admin Audit—to directly access and update global state without passing props through intermediate components.
- **In-Memory State (`useState`):** Variables stored directly in the computer's RAM while the browser tab is open. Modifying state causes React to re-render the screen. When the page is reloaded, the memory is cleared and re-initialized from the mock files.
- **Observer / Subscriber Pattern (`labService`, `imagingService`):** A software design pattern where a single central service holds data. When data changes, it notifies all "subscribers" (React hooks) so their UI components automatically refresh.
- **Type Safety (`TypeScript`):** A system that prevents bugs by ensuring variables adhere to strict contracts. For example, TypeScript ensures you cannot book an appointment without providing a valid `doctorName`, `date`, and `fee`.

### 11.2 Important Files Explained

#### 1. `src/App.tsx`
- **What it does:** The main layout router of the entire application.
- **Why it exists:** It renders the top navigation bar and checks `role` to decide which of the 13 portals to display.
- **What triggers it:** Whenever a user selects a different persona in the top navigation bar, `setRole()` runs, causing `App.tsx` to mount the new portal.

#### 2. `src/context/PlatformContext.tsx`
- **What it does:** Stores all global data: doctors, appointments, support tickets, payment records, patient consents, and auth sessions.
- **Why it exists:** It enables cross-portal interactions, such as a patient booking an appointment that immediately appears on the doctor's screen.
- **Key functions:**
  - `bookAppointment()`: Appends a new appointment and logs an automatic payment invoice.
  - `verifyDoctor()`: Approves or rejects a doctor's credential application.
  - `createTicket()` & `replyToTicket()`: Manages omnichannel helpdesk tickets and SLA timers.
  - `savePatientConsent()` & `revokePatientConsent()`: Updates ABHA data access permissions.

#### 3. `src/components/patient/BookingModal.tsx`
- **What it does:** A 4-step wizard for patients to select an appointment slot, enter details, and pay.
- **Why it exists:** It simulates the end-to-end patient booking and checkout experience.
- **Connections:** When submitted, it calls `bookAppointment()` in `PlatformContext`, updating both the patient's records and the doctor's queue.

#### 4. `src/components/admin/SupportDesk.tsx`
- **What it does:** The Super Admin helpdesk management screen.
- **Why it exists:** It allows platform operators to filter tickets by role, assign agents, add internal notes, and resolve issues within SLA targets.
- **Connections:** Consumes `tickets` from `PlatformContext`, reflecting tickets submitted by patients, doctors, and clinics.

---

## 12. Risks, Gaps & Architectural Inconsistencies

### Critical Risks (Must Address Before Production)

1. **Absence of a Persistent Backend & Database:**
   - *Impact:* All data is stored in browser memory. Reloading the page (`F5`) or closing the tab wipes all appointments, newly registered doctors, support tickets, and payments, reverting everything to initial mock values.
   - *Fix Needed:* Implement a backend server (Node.js/Express, Python/FastAPI, or NestJS) backed by a database (PostgreSQL) with REST or GraphQL endpoints.

2. **No Real Authentication or Session Security:**
   - *Impact:* Authentication is simulated client-side (`isAuthenticated: true/false`). Anyone can switch to the Super Admin portal or Doctor console simply by clicking a button in the top navigation bar. No JWT tokens, hashed passwords, or role-based authorization guards exist.
   - *Fix Needed:* Implement secure authentication (OAuth2 / JWT / Supabase / Firebase Auth) with HTTP-only cookies and route-level authorization middleware.

### High Risks (Product Logic & Workflow Gaps)

3. **Isolated Clinic Portal State:**
   - *Impact:* `ClinicPortal.tsx` maintains its own independent `ClinicAppointment[]` and `ClinicDoctor[]` state. When a clinic receptionist books an appointment, it does **not** sync to `PlatformContext.appointments`. As a result, the patient cannot see clinic-booked visits in their Patient App, and doctors cannot see them on their Doctor Portal queue.
   - *Fix Needed:* Unify `ClinicAppointment` into the global `Appointment` schema and store all appointments in a single shared repository.

4. **Missing Double-Booking & Slot Conflict Prevention:**
   - *Impact:* In `BookingModal.tsx`, time slots are hardcoded strings. Multiple patients can book the same doctor for the exact same slot on the same day. The system never checks existing bookings before confirming.
   - *Fix Needed:* Implement a dynamic slot generation engine that queries existing appointments for the selected doctor and date, filtering out already-booked slots.

5. **Doctor Schedule Changes Do Not Affect Booking Slots:**
   - *Impact:* When a doctor changes their slot duration or turns on "Vacation Mode" in `DoctorSchedule.tsx`, the changes are saved to local state only. Patients in `BookingModal.tsx` still see the same hardcoded slots.
   - *Fix Needed:* Persist the doctor's schedule configuration to their profile in `PlatformContext` and dynamically generate patient slots from the doctor's active hours and vacation status.

### Medium Risks (Code Quality & Maintainability)

6. **Monolithic Component Files:**
   - *Impact:* Several portal components are excessively large single files:
     - `HospitalPortal.tsx`: **3,287 lines** (179 KB)
     - `BloodBankPortal.tsx`: **3,500+ lines** (231 KB)
     - `ParamedicPortal.tsx`: **2,500+ lines** (127 KB)
     - `AmbulancePortal.tsx`: **1,500+ lines** (80 KB)
   - *Fix Needed:* Decompose these monolithic files into modular subcomponents (e.g., separating patient triage, navigation maps, modal dialogs, and tab views into dedicated files).

7. **Duplicate Mock Data Schemas:**
   - *Impact:* Doctor entities are defined in both `types/index.ts` (`Doctor`) and `types/clinic.ts` (`ClinicDoctor`). Patient entities are defined as `PatientUser` in `mockData.ts` and `ClinicPatient` in `clinicMockData.ts`. This duplication requires manual conversion between interfaces.
   - *Fix Needed:* Create a unified canonical entity schema for `Doctor`, `Patient`, and `Appointment`.

---

## 13. Recommended Engineering Roadmap

```
┌────────────────────────────────────────────────────────────────────────┐
│ Phase 1: Canonical Data Unification & Client-Side Refactoring          │
│ - Unify ClinicAppointment and Appointment schemas                      │
│ - Implement dynamic slot generation with double-booking prevention     │
│ - Split monolithic components (HospitalPortal, BloodBankPortal)        │
└───────────────────────────────────┬────────────────────────────────────┘
                                    │
┌───────────────────────────────────▼────────────────────────────────────┐
│ Phase 2: Backend Architecture & Database Persistence                   │
│ - Build RESTful API server (FastAPI or Node.js/Express)                │
│ - Provision PostgreSQL database with Prisma or Drizzle ORM             │
│ - Implement JWT authentication with role-based access control (RBAC)   │
└───────────────────────────────────┬────────────────────────────────────┘
                                    │
┌───────────────────────────────────▼────────────────────────────────────┐
│ Phase 3: Real-Time Services & External Integrations                    │
│ - Socket.io / WebSockets for live ambulance GPS tracking and chat      │
│ - WebRTC signaling server for actual video/audio telehealth calls      │
│ - Payment gateway integration (Razorpay / Stripe Webhooks)             │
│ - ABDM M1/M2/M3 Sandbox integration for real ABHA health data exchange │
└────────────────────────────────────────────────────────────────────────┘
```

---

## 14. Beginner-Friendly Glossary of Technical Terms

| Term | Simple Definition | How It Applies in Prancura |
|---|---|---|
| **State** | Data that can change over time inside the application | When you book an appointment, the list of appointments updates in state. |
| **Props** | Data passed from a parent component down to a child component | Passing the doctor's details into `BookingModal` so it knows who is being booked. |
| **Context API** | A built-in React feature for sharing data across the entire app | `PlatformContext` allows all 13 portals to access the same list of doctors and appointments. |
| **Mock Data** | Realistic sample data used to test and demonstrate an application | The files in `src/mock/` contain pre-written doctors, clinics, and appointments. |
| **Re-render** | When React redraws a screen because the underlying data changed | When an admin clicks "Approve", the doctor's badge changes from Amber to Green immediately. |
| **Singleton Service** | A software pattern where only one instance of a service exists | `labService.ts` maintains a single central list of lab tests for all components. |
| **ABHA ID** | Ayushman Bharat Health Account — India's 14-digit digital health ID | Used throughout Prancura to simulate patient identification and consent-based health record exchange. |
| **ePCR** | Electronic Patient Care Report | The digital triage sheet used in `ParamedicPortal.tsx` to record vitals and medications during emergency transit. |
| **SLA** | Service Level Agreement — the target time to resolve a support ticket | Urgent tickets in `SupportDesk.tsx` have a 30-minute target resolution timer. |
| **Double-Booking** | When two different patients reserve the exact same doctor at the same time | A missing feature in the current prototype that must be added in the backend. |

---

## 15. The Five Most Important Things to Understand First

When explaining the Prancura project to investors, stakeholders, or technical leads, these are the **five core pillars** you should emphasize:

1. **It is an Integrated Healthcare Ecosystem, Not Just a Doctor Booking App:**
   Prancura connects 11 distinct healthcare personas (Patients, Doctors, Clinics, Hospitals, Labs, Radiology, Pharmacies, Blood Banks, Ambulances, Paramedics, and Equipment Hubs) under a unified governance console. Every action in one portal can trigger workflows in another.

2. **It Uses a Central State Hub (`PlatformContext.tsx`):**
   Instead of traditional URL routing, the entire prototype is driven by React Context. Changing the `role` in the top navigation bar instantly swaps the portal view while preserving all active appointments, support tickets, and patient consent settings in memory.

3. **Cross-Portal Workflows are Demonstrable and Functional:**
   When a patient books an appointment, it immediately appears on the doctor's dashboard queue and logs an audit transaction in the Super Admin payment ledger. When a patient revokes data consent, the hospital's EHR records instantly lock.

4. **Appointment Slots and Scheduling are Currently Simulated:**
   In the current prototype, appointment slots are hardcoded strings, and there is no double-booking detection. Building a dynamic slot availability engine connected to a real database is the top priority for Phase 2.

5. **It is Frontend-Only and Ready for a Backend:**
   The entire user experience, responsive UI layouts, and clinical workflows are complete and validated. Because TypeScript interfaces already define every data entity, connecting this frontend to a real PostgreSQL database and REST API is a direct, drop-in engineering effort.
