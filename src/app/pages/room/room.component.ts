import { Component, computed, effect, inject, signal, untracked, viewChild } from '@angular/core';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatPaginator, MatPaginatorModule, PageEvent } from '@angular/material/paginator';
import { MatSort, MatSortModule } from '@angular/material/sort';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { RoomService } from '../../services/room.service';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Room } from '../../model/Room';
import { AvailablePipe } from '../../pipes/available.pipe';
import { PricePipe } from '../../pipes/price.pipe';
import { filter, switchMap, tap } from 'rxjs';
import { RoomDialogDeleteComponent } from './room-dialog-delete/room-dialog-delete.component';
import { MatDialog } from '@angular/material/dialog';
import { RoomDialogComponent } from './room-dialog/room-dialog.component';
import { toObservable, toSignal } from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-room',
  imports: [MatFormFieldModule, MatInputModule, MatTableModule, MatPaginatorModule, MatSortModule, MatIconModule, MatButtonModule, AvailablePipe, PricePipe],
  templateUrl: './room.component.html',
  styleUrl: './room.component.css',
})
export class RoomComponent {
  private readonly roomService = inject(RoomService);

  private readonly snackBar = inject(MatSnackBar);

  readonly dialog = inject(MatDialog);

  //protected $rooms = this.roomService.$roomsChange;
  protected $dataSource = signal(new MatTableDataSource<Room>());
  protected displayedColumns: string[] = ['number', 'type', 'price', 'available', 'beds', 'description', 'actions'];

  protected $paginator = viewChild(MatPaginator);
  protected $sort = viewChild(MatSort);

  protected $pageRequest = signal({ page: 0, size: 5 });

  private readonly $response = toSignal(
    toObservable(this.$pageRequest).pipe(
      switchMap(({ page, size }) => this.roomService.listPageable(page, size)),
      tap(data => this.roomService.setRoomsChange(data.content))
    )
  );

  protected $rooms = computed(() => this.$response()?.content ?? []);
  protected $totalElements = computed(() => this.$response()?.page?.totalElements ?? 0);


  constructor() {
    this.roomService.findAll().subscribe(data => this.roomService.setRoomsChange(data));
    this.initializeEffect();
  }

  private initializeEffect() {
    effect(() => {
      const rooms = this.$rooms();
      if (rooms) {
        this.$dataSource.set(new MatTableDataSource<Room>(rooms));
        //this.$dataSource().paginator = this.$paginator();
        this.$dataSource().sort = this.$sort();
      }
    });

    effect(() => {
      const message = this.roomService.$messageChange();
      if (message) {
        this.snackBar.open(message, '', { duration: 2000, horizontalPosition: 'right', verticalPosition: 'top' });
        untracked(() => this.roomService.setMessageChange(''));
      }
    });
  }

  deleteRoom(id: string) {
    this.dialog.open(RoomDialogDeleteComponent)
      .afterClosed()
      .pipe(
        filter(result => result),
        switchMap(() => this.roomService.delete(id)),
        switchMap(() => this.roomService.findAll()),
        tap(data => this.roomService.setRoomsChange(data)),
        tap(() => {
          this.roomService.setMessageChange('Ha sido eliminado correctamente')
          this.$pageRequest.update(prev => ({ ...prev }))
        })
      )
      .subscribe();
  }

  openDialog(room?: Room) {
    this.dialog.open(RoomDialogComponent, {
      width: '850px',
      height: '580px',
      data: room,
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

  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    this.$dataSource().filter = filterValue.trim().toLowerCase();
  }

  changePage(event: PageEvent) {
    this.$pageRequest.set({ page: event.pageIndex, size: event.pageSize });
  }

}
