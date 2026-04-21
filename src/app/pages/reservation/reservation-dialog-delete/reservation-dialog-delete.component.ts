import { Component, inject } from '@angular/core';
import { MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-reservation-dialog-delete',
  imports: [MatDialogModule, MatButtonModule],
  templateUrl: './reservation-dialog-delete.component.html',
  styleUrl: './reservation-dialog-delete.component.css',
})
export class ReservationDialogDeleteComponent {

  private readonly dialogRef = inject(MatDialogRef<ReservationDialogDeleteComponent>);
  cancel() {
    this.dialogRef.close(false);
  }

  confirm() {
    this.dialogRef.close(true);
  }
}
