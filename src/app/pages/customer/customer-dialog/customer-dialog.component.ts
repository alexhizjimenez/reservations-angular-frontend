import { Component, computed, inject, signal } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { CustomerService } from '../../../services/customer.service';
import { Customer } from '../../../model/Customer';
import { switchMap, tap } from 'rxjs';

@Component({
  selector: 'app-customer-dialog',
  imports: [MatDialogModule, MatButtonModule, MatFormFieldModule, MatInputModule, ReactiveFormsModule],
  templateUrl: './customer-dialog.component.html',
  styleUrl: './customer-dialog.component.css',
})
export class CustomerDialogComponent {

  private readonly dialogRef = inject(MatDialogRef<CustomerDialogComponent>);
  private readonly data = inject(MAT_DIALOG_DATA);
  private readonly customerService = inject(CustomerService);

  private $customer = signal({ ...this.data });

  protected $form = signal(new FormGroup({
    id: new FormControl<string | null>(this.$customer().idCustomer),
    fullName: new FormControl(this.$customer().fullname, Validators.required),
    rfc: new FormControl(this.$customer().rfc, Validators.required),
    email: new FormControl(this.$customer().email, Validators.required),
    phoneNumber: new FormControl(this.$customer().phone, Validators.required),
  }));

  protected $f = computed(() => this.$form().controls);

  cancel() {
    this.dialogRef.close(false);
  }

  save() {
    this.dialogRef.close(true);
  }

  operate() {
    if (this.$form().invalid) return;

    const customer: Customer = this.$form().value as Customer;
    const isEdit = customer.id != null;
    const msg = isEdit ? 'Actualizado correctamente!' : 'Creado correctamente!';
    const operation$ = isEdit ? this.customerService.update(customer.id, customer) : this.customerService.save(customer);

    operation$.pipe(
      switchMap(() => this.customerService.findAll()),
      tap(data => this.customerService.setCustomersChange(data)),
      tap(() => this.customerService.setMessageChange(msg))
    )
      .subscribe(() => this.save());
  }
}
