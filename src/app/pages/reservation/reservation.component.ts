import { Component, computed, effect, inject, signal, untracked, viewChild } from '@angular/core';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatPaginatorModule, PageEvent } from '@angular/material/paginator';
import { MatSort, MatSortModule } from '@angular/material/sort';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { PricePipe } from '../../pipes/price.pipe';
import { DatePipe } from '@angular/common';
import { Reservation } from '../../model/Reservation';
import { ReservationService } from '../../services/reservation.service';
import { MatSnackBar } from '@angular/material/snack-bar';
import { filter, switchMap, tap } from 'rxjs';
import { ReservationDialogDeleteComponent } from './reservation-dialog-delete/reservation-dialog-delete.component';
import { toObservable, toSignal } from '@angular/core/rxjs-interop';
import { ReservationDialogComponent } from './reservation-dialog/reservation-dialog.component';

@Component({
  selector: 'app-reservation',
  imports: [MatTableModule, MatPaginatorModule, MatSortModule, MatFormFieldModule, MatInputModule, MatButtonModule, MatIconModule, MatDialogModule, PricePipe, DatePipe],
  templateUrl: './reservation.component.html',
  styleUrl: './reservation.component.css',
})
export class ReservationComponent {
  private readonly reservationService = inject(ReservationService);
  private readonly snackBar = inject(MatSnackBar);
  readonly dialog = inject(MatDialog);

  protected $dataSource = signal(new MatTableDataSource<Reservation>());
  protected displayedColumns: string[] = ['number', 'customer', 'price', 'checkInDate', 'checkOutDate', 'actions'];

  protected $sort = viewChild(MatSort);

  protected $pageRequest = signal({ page: 0, size: 5 });

  private readonly $response = toSignal(
    toObservable(this.$pageRequest).pipe(
      switchMap(({ page, size }) => this.reservationService.listPageable(page, size)),
      tap(data => this.reservationService.setReservationsChange(data.content))
    )
  );

  protected $reservations = computed(() => this.$response()?.content ?? []);

  protected $totalElements = computed(() => this.$response()?.page?.totalElements ?? 0);

  constructor() {
    this.reservationService.findAll().subscribe(data => this.reservationService.setReservationsChange(data));
    this.initializeEffect();
  }

  private initializeEffect() {
    effect(() => {
      const reservations = this.$reservations();
      if (reservations) {
        this.$dataSource.set(new MatTableDataSource<Reservation>(reservations));
        this.$dataSource().sort = this.$sort();
      }
    });

    effect(() => {
      const message = this.reservationService.$messageChange();
      if (message) {
        this.snackBar.open(message, '', { duration: 2000, horizontalPosition: 'right', verticalPosition: 'top' });
        untracked(() => this.reservationService.setMessageChange(''));
      }
    })
  }

  openDialog(reservation?: Reservation) {
    this.dialog.open(ReservationDialogComponent, {
      width: '850px',
      height: '580px',
      data: reservation,
      disableClose: true
    })
      .afterClosed()
      .pipe(
        filter(result => result)
      )
      .subscribe(() => {
        this.$pageRequest.update(prev => ({ ...prev }));
      })
  }

  deleteReservation(id: string) {
    this.dialog.open(ReservationDialogDeleteComponent)
      .afterClosed()
      .pipe(
        filter(res => res),
        switchMap(() => this.reservationService.delete(id)),
        switchMap(() => this.reservationService.findAll()),
        tap(data => this.reservationService.setReservationsChange(data)),
        tap(() => {
          this.reservationService.setMessageChange('Ha sido eliminado correctamente')
          this.$pageRequest.update(prev => ({ ...prev }))
        })
      ).subscribe();
  }

  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    this.$dataSource().filter = filterValue.trim().toLowerCase();
  }

  changePage(event: PageEvent) {
    this.$pageRequest.set({ page: event.pageIndex, size: event.pageSize });
  }
}
