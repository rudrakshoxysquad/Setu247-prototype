import { useState, useEffect } from 'react';
import { imagingService } from '../services/imagingService';
import { 
  ImagingServiceItem, 
  ImagingOrder, 
  ImagingAppointment, 
  ImagingDashboardStats,
  ImagingModality,
  BodyRegion,
  RadiologyUser,
  ImagingInvoice,
  ImagingDoctorReferral
} from '../types/imaging';

export function useImaging() {
  const [stats, setStats] = useState<ImagingDashboardStats>(imagingService.getDashboardStats());
  const [orders, setOrders] = useState<ImagingOrder[]>(imagingService.getOrders());
  const [appointments, setAppointments] = useState<ImagingAppointment[]>(imagingService.getAppointments());
  const [activity, setActivity] = useState(imagingService.getActivityLog());
  const [utilization, setUtilization] = useState(imagingService.getUtilizationData());
  const [currentUser, setCurrentUser] = useState<RadiologyUser>(imagingService.getCurrentUser());
  const [invoices, setInvoices] = useState<ImagingInvoice[]>(imagingService.getInvoices());
  const [referrals, setReferrals] = useState<ImagingDoctorReferral[]>(imagingService.getDoctorReferrals());

  useEffect(() => {
    const unsubscribe = imagingService.subscribe(() => {
      setStats(imagingService.getDashboardStats());
      setOrders(imagingService.getOrders());
      setAppointments(imagingService.getAppointments());
      setActivity(imagingService.getActivityLog());
      setUtilization(imagingService.getUtilizationData());
      setCurrentUser(imagingService.getCurrentUser());
      setInvoices(imagingService.getInvoices());
      setReferrals(imagingService.getDoctorReferrals());
    });
    return unsubscribe;
  }, []);

  return {
    stats,
    orders,
    appointments,
    activity,
    utilization,
    currentUser,
    invoices,
    referrals,
    getServices: (filter?: {
      search?: string;
      modality?: ImagingModality | 'All';
      bodyRegion?: BodyRegion | 'All';
      availabilityOnly?: boolean;
    }) => imagingService.getServices(filter),
    getServiceById: (id: string) => imagingService.getServiceById(id),
    createOrder: (order: Parameters<typeof imagingService.createOrder>[0]) => imagingService.createOrder(order),
    updateOrderStatus: (id: string, status: ImagingOrder['status']) => imagingService.updateOrderStatus(id, status),
    checkInPatient: (aptId: string) => imagingService.checkInPatient(aptId),
    rescheduleAppointment: (aptId: string, newDate: string, newTime: string) => imagingService.rescheduleAppointment(aptId, newDate, newTime),
    cancelAppointment: (aptId: string, reason?: string) => imagingService.cancelAppointment(aptId, reason),
    login: (creds: Parameters<typeof imagingService.login>[0]) => imagingService.login(creds),
    register: (userData: Parameters<typeof imagingService.register>[0]) => imagingService.register(userData),
    logout: () => imagingService.logout(),
    getInvoices: (filter?: Parameters<typeof imagingService.getInvoices>[0]) => imagingService.getInvoices(filter),
    createInvoice: (data: Parameters<typeof imagingService.createInvoice>[0]) => imagingService.createInvoice(data),
    updateInvoiceStatus: (id: string, status: ImagingInvoice['paymentStatus'], txn?: string) => imagingService.updateInvoiceStatus(id, status, txn),
    getDoctorReferrals: (filter?: Parameters<typeof imagingService.getDoctorReferrals>[0]) => imagingService.getDoctorReferrals(filter),
    createDoctorReferral: (data: Parameters<typeof imagingService.createDoctorReferral>[0]) => imagingService.createDoctorReferral(data),
    settleReferralPayout: (id: string) => imagingService.settleReferralPayout(id),
    resetToDefault: () => imagingService.resetToDefault()
  };
}
