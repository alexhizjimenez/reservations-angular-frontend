import { Component, inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatDialogModule, MatDialogRef } from '@angular/material/dialog';

@Component({
  selector: 'app-room-dialog-delete',
  imports: [MatDialogModule, MatButtonModule],
  templateUrl: './room-dialog-delete.component.html',
  styleUrl: './room-dialog-delete.component.css',
})
export class RoomDialogDeleteComponent {
  private readonly dialogRef = inject(MatDialogRef<RoomDialogDeleteComponent>);

  cancel(): void {
    this.dialogRef.close();
  }

  confirm(): void {
    this.dialogRef.close(true);
  }
}
