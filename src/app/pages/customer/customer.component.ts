import { Component, computed, effect, inject, signal, untracked, viewChild } from '@angular/core';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatPaginator, MatPaginatorModule, PageEvent } from '@angular/material/paginator';
import { MatSort, MatSortModule } from '@angular/material/sort';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { CustomerService } from '../../services/customer.service';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { toObservable, toSignal } from '@angular/core/rxjs-interop';
import { filter, switchMap, tap } from 'rxjs';
import { Customer } from '../../model/Customer';
import { CustomerDialogDeleteComponent } from './customer-dialog-delete/customer-dialog-delete.component';
import { CustomerDialogComponent } from './customer-dialog/customer-dialog.component';

@Component({
  selector: 'app-customer',
  imports: [MatTableModule, MatPaginatorModule, MatSortModule, MatFormFieldModule, MatInputModule, MatIconModule, MatButtonModule],
  templateUrl: './customer.component.html',
  styleUrl: './customer.component.css',
})
export class CustomerComponent {
  private readonly customerService = inject(CustomerService);
  private readonly snackBar = inject(MatSnackBar);
  readonly dialog = inject(MatDialog);

  protected $dataSource = signal(new MatTableDataSource<Customer>());
  protected displayedColumns: string[] = ['fullName', 'rfc', 'email', 'phoneNumber', 'actions'];

  protected $sort = viewChild(MatSort);
  protected $paginator = viewChild(MatPaginator);

  protected $pageRequest = signal({ page: 0, size: 5 });

  private readonly $request = toSignal(
    toObservable(this.$pageRequest).pipe(
      switchMap(({ page, size }) => this.customerService.listPageable(page, size)),
      tap(data => this.customerService.setCustomersChange(data.content))
    )
  );

  protected $customers = computed(() => this.$request()?.content ?? []);
  protected $totalElements = computed(() => this.$request()?.page?.totalElements ?? 0);


  constructor() {
    this.customerService.findAll().subscribe(data => this.customerService.setCustomersChange(data));
    this.initializeEffect();
  }

  initializeEffect() {
    effect(() => {
      const customers = this.$customers();
      if (customers) {
        this.$dataSource.set(new MatTableDataSource<Customer>(customers));
        this.$dataSource().sort = this.$sort();
      }
    });

    effect(() => {
      const message = this.customerService.$messageChange();
      if (message) {
        this.snackBar.open(message, '', { duration: 2000, horizontalPosition: 'right', verticalPosition: 'top' });
        untracked(() => this.customerService.setMessageChange(''));
      }
    })
  }


  openDialog(customer?: Customer) {
    this.dialog.open(CustomerDialogComponent, {
      width: '850px',
      height: '580px',
      data: customer,
      disableClose: true
    })
      .afterClosed()
      .pipe(
        filter(result => result)
      )
      .subscribe(() => {
        this.$pageRequest.update(prev => ({ ...prev }));
      });
  }

  deleteCustomer(id: string) {
    this.dialog.open(CustomerDialogDeleteComponent)
      .afterClosed()
      .pipe(
        filter(result => result),
        switchMap(() => this.customerService.delete(id)),
        switchMap(() => this.customerService.findAll()),
        tap(data => this.customerService.setCustomersChange(data)),
        tap(() => {
          this.customerService.setMessageChange('Ha sido eliminado correctamente')
          this.$pageRequest.update(prev => ({ ...prev }))
        })
      )
      .subscribe();
  }

  applyFilter(event: Event) {
    const filterValue = (event as Event).target as HTMLInputElement;
    this.$dataSource().filter = filterValue.value.trim().toLowerCase();
  }

  changePage(event: PageEvent) {
    this.$pageRequest.set({ page: event.pageIndex, size: event.pageSize });
  }
}
