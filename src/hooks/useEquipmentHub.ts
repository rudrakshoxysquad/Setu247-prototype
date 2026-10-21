import { useState, useEffect } from 'react';
import { equipmentService } from '../services/equipmentService';
import {
  EquipmentItem,
  EquipmentDonation,
  EquipmentRequest,
  ReservationRecord,
  HandoverRecord,
  EquipmentNotification,
  EquipmentMessage,
  EquipmentHubUser,
  EquipmentHubStats,
  EquipmentCategory,
  EquipmentCondition,
  EquipmentAvailabilityStatus,
  EquipmentType,
  DonationStatus,
  RequestStatus,
  HandoverStatus
} from '../types/equipment';

export function useEquipmentHub() {
  const [currentUser, setCurrentUser] = useState<EquipmentHubUser>(equipmentService.getCurrentUser());
  const [stats, setStats] = useState<EquipmentHubStats>(equipmentService.getStats());
  const [equipment, setEquipment] = useState<EquipmentItem[]>(equipmentService.getEquipment());
  const [donations, setDonations] = useState<EquipmentDonation[]>(equipmentService.getDonations());
  const [requests, setRequests] = useState<EquipmentRequest[]>(equipmentService.getRequests());
  const [reservations, setReservations] = useState<ReservationRecord[]>(equipmentService.getReservations());
  const [handovers, setHandovers] = useState<HandoverRecord[]>(equipmentService.getHandovers());
  const [notifications, setNotifications] = useState<EquipmentNotification[]>(equipmentService.getNotifications());
  const [messages, setMessages] = useState<EquipmentMessage[]>(equipmentService.getMessages());

  useEffect(() => {
    const unsub = equipmentService.subscribe(() => {
      setCurrentUser(equipmentService.getCurrentUser());
      setStats(equipmentService.getStats());
      setEquipment(equipmentService.getEquipment());
      setDonations(equipmentService.getDonations());
      setRequests(equipmentService.getRequests());
      setReservations(equipmentService.getReservations());
      setHandovers(equipmentService.getHandovers());
      setNotifications(equipmentService.getNotifications());
      setMessages(equipmentService.getMessages());
    });
    return unsub;
  }, []);

  return {
    currentUser,
    stats,
    equipment,
    donations,
    requests,
    reservations,
    handovers,
    notifications,
    messages,
    switchDemoUser: (role: 'admin' | 'donor' | 'requester' | 'organization') => equipmentService.switchDemoUser(role),
    login: (email: string) => equipmentService.login(email),
    register: (data: Parameters<typeof equipmentService.register>[0]) => equipmentService.register(data),
    logout: () => equipmentService.logout(),
    updateProfile: (updated: Partial<EquipmentHubUser>) => equipmentService.updateProfile(updated),
    getEquipment: (filters?: Parameters<typeof equipmentService.getEquipment>[0]) => equipmentService.getEquipment(filters),
    getEquipmentById: (id: string) => equipmentService.getEquipmentById(id),
    addEquipment: (item: Parameters<typeof equipmentService.addEquipment>[0]) => equipmentService.addEquipment(item),
    updateEquipment: (id: string, updates: Partial<EquipmentItem>) => equipmentService.updateEquipment(id, updates),
    archiveEquipment: (id: string) => equipmentService.archiveEquipment(id),
    reserveEquipment: (
      equipmentId: string,
      requesterId: string,
      requesterName: string,
      quantity: number,
      preferredDate: string,
      deliveryMethod: 'Self-Pickup' | 'Organization Delivery'
    ) => equipmentService.reserveEquipment(equipmentId, requesterId, requesterName, quantity, preferredDate, deliveryMethod),
    getDonations: (filter?: Parameters<typeof equipmentService.getDonations>[0]) => equipmentService.getDonations(filter),
    getDonationById: (id: string) => equipmentService.getDonationById(id),
    createDonation: (data: Parameters<typeof equipmentService.createDonation>[0]) => equipmentService.createDonation(data),
    updateDonationStatus: (id: string, status: DonationStatus, notes?: string, approvedAsListing?: boolean) =>
      equipmentService.updateDonationStatus(id, status, notes, approvedAsListing),
    getRequests: (filter?: Parameters<typeof equipmentService.getRequests>[0]) => equipmentService.getRequests(filter),
    getRequestById: (id: string) => equipmentService.getRequestById(id),
    createRequest: (data: Parameters<typeof equipmentService.createRequest>[0]) => equipmentService.createRequest(data),
    proposeRequestMatch: (requestId: string, equipmentId: string) => equipmentService.proposeRequestMatch(requestId, equipmentId),
    acceptRequestMatch: (requestId: string) => equipmentService.acceptRequestMatch(requestId),
    updateRequestStatus: (requestId: string, status: RequestStatus, notes?: string) => equipmentService.updateRequestStatus(requestId, status, notes),
    getHandovers: () => equipmentService.getHandovers(),
    updateHandoverStatus: (id: string, status: HandoverStatus, notes?: string) => equipmentService.updateHandoverStatus(id, status, notes),
    markNotificationAsRead: (id: string) => equipmentService.markNotificationAsRead(id),
    markAllNotificationsRead: () => equipmentService.markAllNotificationsRead(),
    getMessages: (threadId?: string) => equipmentService.getMessages(threadId),
    sendMessage: (threadId: string, subject: string, content: string, recipientName: string) =>
      equipmentService.sendMessage(threadId, subject, content, recipientName),
    resetToDefault: () => equipmentService.resetToDefault()
  };
}
