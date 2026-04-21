import { Component, inject } from '@angular/core';
import { MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-customer-dialog-delete',
  imports: [MatDialogModule, MatButtonModule],
  templateUrl: './customer-dialog-delete.component.html',
  styleUrl: './customer-dialog-delete.component.css',
})
export class CustomerDialogDeleteComponent {
  private readonly dialogRef = inject(MatDialogRef<CustomerDialogDeleteComponent>);

  cancel() {
    this.dialogRef.close(false);
  }

  confirm() {
    this.dialogRef.close(true);
  }
}
