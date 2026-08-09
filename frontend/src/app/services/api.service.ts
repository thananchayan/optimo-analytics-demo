import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { environment } from '../../environments/environment';
import {
  Booking,
  CreateBookingRequest,
  EventItem,
  Facility,
  PackageItem,
  Venue
} from '../models/api.models';

@Injectable({ providedIn: 'root' })
export class ApiService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = `${environment.backendBaseUrl}/api`;

  getVenues(): Observable<Venue[]> {
    return this.http.get<Venue[]>(`${this.apiUrl}/venues`);
  }

  getVenue(venueId: number): Observable<Venue> {
    return this.http.get<Venue>(`${this.apiUrl}/venues/${venueId}`);
  }

  getVenueFacilities(venueId: number): Observable<Facility[]> {
    return this.http.get<Facility[]>(`${this.apiUrl}/venues/${venueId}/facilities`);
  }

  getFacility(facilityId: number): Observable<Facility> {
    return this.http.get<Facility>(`${this.apiUrl}/facilities/${facilityId}`);
  }

  getFacilityEvents(facilityId: number): Observable<EventItem[]> {
    return this.http.get<EventItem[]>(`${this.apiUrl}/facilities/${facilityId}/events`);
  }

  getEvent(eventId: number): Observable<EventItem> {
    return this.http.get<EventItem>(`${this.apiUrl}/events/${eventId}`);
  }

  getEventPackages(eventId: number): Observable<PackageItem[]> {
    return this.http.get<PackageItem[]>(`${this.apiUrl}/events/${eventId}/packages`);
  }

  getPackage(packageId: number): Observable<PackageItem> {
    return this.http.get<PackageItem>(`${this.apiUrl}/packages/${packageId}`);
  }

  createBooking(request: CreateBookingRequest): Observable<Booking> {
    return this.http.post<Booking>(`${this.apiUrl}/bookings`, request);
  }

  getBooking(bookingId: number): Observable<Booking> {
    return this.http.get<Booking>(`${this.apiUrl}/bookings/${bookingId}`);
  }

  payBooking(bookingId: number): Observable<Booking> {
    return this.http.post<Booking>(`${this.apiUrl}/bookings/${bookingId}/pay`, {});
  }
}
