import { Injectable, signal } from '@angular/core';
import { GenericService } from './generic.service';
import { Reservation } from '../model/Reservation';
import { environment } from '../../environments/environment.development';

@Injectable({
  providedIn: 'root',
})
export class ReservationService extends GenericService<Reservation> {
  protected override url: string = `${environment.HOST_V1}/reservations`;

  private readonly _message = signal<string>('');
  private readonly _reservations = signal<Reservation[]>([]);

  readonly $messageChange = this._message.asReadonly();
  readonly $reservationsChange = this._reservations.asReadonly();

  setReservationsChange(reservations: Reservation[]) {
    this._reservations.set(reservations);
  }

  setMessageChange(message: string) {
    this._message.set(message);
  }

  //pdf
  generateReport() {
    return this.http.get(`${this.url}/generateReport`, { responseType: 'blob' });
  }

}
