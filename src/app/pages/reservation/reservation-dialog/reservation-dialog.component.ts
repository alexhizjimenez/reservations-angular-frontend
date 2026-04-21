import { Component, computed, inject, signal, OnInit } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { CustomerService } from '../../../services/customer.service';
import { RoomService } from '../../../services/room.service';
import { ReservationService } from '../../../services/reservation.service';
import { Reservation } from '../../../model/Reservation';
import { switchMap, tap } from 'rxjs';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule, provideNativeDateAdapter } from '@angular/material/core';

@Component({
  selector: 'app-reservation-dialog',
  standalone: true,
  imports: [MatDialogModule, MatFormFieldModule, MatSelectModule, MatInputModule, MatButtonModule, ReactiveFormsModule, MatDatepickerModule, MatNativeDateModule],
  templateUrl: './reservation-dialog.component.html',
  providers: [provideNativeDateAdapter()],
  styleUrl: './reservation-dialog.component.css',
})
export class ReservationDialogComponent {
  private readonly dialogRef = inject(MatDialogRef<ReservationDialogComponent>);
  private readonly data = inject(MAT_DIALOG_DATA);
  private readonly roomService = inject(RoomService);
  private readonly customerService = inject(CustomerService);
  private readonly reservationService = inject(ReservationService);


  protected $rooms = this.roomService.$roomsChange;
  protected $customers = this.customerService.$customersChange;

  protected $reservation = signal({ ...this.data });

  protected $form = signal(new FormGroup({
    id: new FormControl<string | null>(this.$reservation()?.id || null),
    room: new FormControl(this.$reservation()?.room || null, Validators.required),
    customer: new FormControl(this.$reservation()?.customer || null, Validators.required),
    checkInDate: new FormControl(this.$reservation()?.checkInDate || null, Validators.required),
    checkOutDate: new FormControl(this.$reservation()?.checkOutDate || null, Validators.required),
  }));

  protected $f = computed(() => this.$form().controls);

  constructor() {
    this.roomService.findAll().subscribe(data => {
      const availableRooms = data.filter((room: any) => room.available === true);
      this.roomService.setRoomsChange(availableRooms)
    });
    this.customerService.findAll().subscribe(data => this.customerService.setCustomersChange(data));
  }

  compareObjects(o1: any, o2: any): boolean {
    if (o1 === o2) return true;
    return o1 && o2 ? o1.id === o2.id : false;
  }

  cancel() {
    this.dialogRef.close(false);
  }

  save() {
    this.dialogRef.close(true);
  }

  operate() {
    if (this.$form().invalid) return;
    const reservation: Reservation = this.$form().value as Reservation;

    const isEdit = reservation.id != null;
    const msg = isEdit ? 'Actualizado correctamente!' : 'Creado correctamente!';
    const operation$ = isEdit ? this.reservationService.update(reservation.id, reservation) : this.reservationService.save(reservation);

    operation$.pipe(
      switchMap(() => this.reservationService.findAll()),
      tap(data => this.reservationService.setReservationsChange(data)),
      tap(() => this.reservationService.setMessageChange(msg))
    )
      .subscribe(() => this.save());
  }

}
