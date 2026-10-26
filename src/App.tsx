import React, { useState } from 'react';
import { PlatformProvider, usePlatform } from './context/PlatformContext';
import { TopNavBar } from './components/common/TopNavBar';
import { ToastContainer } from './components/common/ToastContainer';
import { EcosystemGuideModal } from './components/common/EcosystemGuideModal';
import { PatientApp } from './components/patient/PatientApp';
import { DoctorPortal } from './components/doctor/DoctorPortal';
import { AdminPortal } from './components/admin/AdminPortal';
import { HospitalPortal } from './components/hospital/HospitalPortal';
import { PharmacyPortal } from './components/pharmacy/PharmacyPortal';
import { BloodBankPortal } from './components/bloodbank/BloodBankPortal';
import { AmbulancePortal } from './components/ambulance/AmbulancePortal';
import { ParamedicPortal } from './components/paramedic/ParamedicPortal';
import { LaboratoryPortal } from './components/laboratory/LaboratoryPortal';
import { RadiologyPortal } from './components/imaging/RadiologyPortal';
import { EquipmentHubPortal } from './components/equipment/EquipmentHubPortal';
import { ClinicPortal } from './components/clinic/ClinicPortal';
import { DedicatedSupportPortal } from './components/support/DedicatedSupportPortal';

const PrototypeRoot: React.FC = () => {
  const { role } = usePlatform();
  const [isGuideOpen, setIsGuideOpen] = useState(false);

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col font-sans">
      {/* Top Header with Role Switcher & Prototype Controls */}
      <TopNavBar onOpenGuide={() => setIsGuideOpen(true)} />

      {/* Main Dynamic Portal View */}
      <div className="flex-1">
        {role === 'patient' && <PatientApp />}
        {role === 'doctor' && <DoctorPortal />}
        {role === 'clinic' && <ClinicPortal />}
        {role === 'hospital' && <HospitalPortal />}
        {role === 'laboratory' && <LaboratoryPortal />}
        {role === 'radiology' && <RadiologyPortal />}
        {role === 'pharmacy' && <PharmacyPortal />}
        {role === 'bloodbank' && <BloodBankPortal />}
        {role === 'ambulance' && <AmbulancePortal />}
        {role === 'paramedic' && <ParamedicPortal />}
        {role === 'equipment' && <EquipmentHubPortal />}
        {role === 'admin' && <AdminPortal />}
        {role === 'support' && <DedicatedSupportPortal />}
      </div>

      {/* Floating Global Toasts */}
      <ToastContainer />

      {/* Ecosystem Architecture & Demo Guide Modal */}
      <EcosystemGuideModal 
        isOpen={isGuideOpen} 
        onClose={() => setIsGuideOpen(false)} 
      />
    </div>
  );
};

export default function App() {
  return (
    <PlatformProvider>
      <PrototypeRoot />
    </PlatformProvider>
  );
}
