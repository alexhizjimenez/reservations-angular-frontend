import { Injectable, signal } from '@angular/core';
import { GenericService } from './generic.service';
import { Customer } from '../model/Customer';
import { environment } from '../../environments/environment.development';

@Injectable({
  providedIn: 'root',
})
export class CustomerService extends GenericService<Customer> {
  protected override url: string = `${environment.HOST_V1}/customers`;
  protected readonly _message = signal<string>('');
  protected readonly _customers = signal<Customer[]>([]);

  readonly $messageChange = this._message.asReadonly();
  readonly $customersChange = this._customers.asReadonly();

  setMessageChange(message: string) {
    this._message.set(message);
  }

  setCustomersChange(customers: Customer[]) {
    this._customers.set(customers);
  }


}
