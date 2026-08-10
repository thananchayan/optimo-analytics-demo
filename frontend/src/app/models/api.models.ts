export interface Venue {
  id: number;
  name: string;
  description: string;
  address: string;
}

export interface Facility {
  id: number;
  name: string;
  description: string;
  venueId: number;
}

export interface EventItem {
  id: number;
  name: string;
  description: string;
  startDateTime: string;
  endDateTime: string;
  facilityId: number;
  venueId: number;
}

export interface PackageItem {
  id: number;
  name: string;
  description: string;
  price: number;
  eventId: number;
}

export interface CreateBookingRequest {
  packageId: number;
  quantity: number;
}

export interface Booking {
  id: number;
  bookingReference: string;
  packageId: number;
  packageName: string;
  unitPrice: number;
  quantity: number;
  totalAmount: number;
  bookingDate: string;
  bookingStatus: string;
}

export interface CartSelection {
  package: PackageItem;
  quantity: number;
}
