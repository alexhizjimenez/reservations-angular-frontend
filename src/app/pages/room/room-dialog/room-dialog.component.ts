import { Component, computed, effect, inject, signal } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { FormControl, FormGroup, FormsModule, Validators, ReactiveFormsModule } from '@angular/forms';
import { MatSelectModule } from '@angular/material/select';
import { RoomService } from '../../../services/room.service';
import { Room } from '../../../model/Room';
import { switchMap, tap } from 'rxjs';

@Component({
  selector: 'app-room-dialog',
  imports: [MatDialogModule, MatFormFieldModule, MatInputModule, FormsModule, MatSelectModule, ReactiveFormsModule],
  templateUrl: './room-dialog.component.html',
  styleUrl: './room-dialog.component.css',
})
export class RoomDialogComponent {

  private readonly dialogRef = inject(MatDialogRef<RoomDialogComponent>);
  private readonly data = inject(MAT_DIALOG_DATA);
  private readonly roomService = inject(RoomService);

  private $room = signal({ ...this.data });

  protected $form = signal(new FormGroup(
    {
      id: new FormControl<string | null>(this.$room().idRoom),
      number: new FormControl(this.$room().number, Validators.required),
      type: new FormControl(this.$room().type, Validators.required),
      price: new FormControl(this.$room().price, Validators.required),
      beds: new FormControl(this.$room().beds, Validators.required),
      description: new FormControl(this.$room().description, Validators.required),
      available: new FormControl(this.$room().available, Validators.required),
    }
  ));

  protected $f = computed(() => this.$form().controls);


  cancel() {
    this.dialogRef.close();
  }

  save() {
    this.dialogRef.close(true);
  }

  operate() {
    if (this.$form().invalid) return;

    const room: Room = this.$form().value as Room;
    const isEdit = room.id != null;
    const msg = isEdit ? 'Actualizado correctamente!' : 'Creado correctamente!';
    const operation$ = isEdit ? this.roomService.update(room.id, room) : this.roomService.save(room);

    operation$.pipe(
      switchMap(() => this.roomService.findAll()),
      tap(data => this.roomService.setRoomsChange(data)),
      tap(() => this.roomService.setMessageChange(msg))
    )
      .subscribe(() => this.save());
  }
}
