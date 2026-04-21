import { HttpClient } from '@angular/common/http';
import { inject, Injectable, signal } from '@angular/core';
import { environment } from '../../environments/environment.development';
import { Room } from '../model/Room';
import { GenericService } from './generic.service';

@Injectable({
  providedIn: 'root',
})
export class RoomService extends GenericService<Room> {
  protected override url: string = `${environment.HOST_V1}/rooms`;

  private readonly _message = signal<string>('');
  private readonly _rooms = signal<Room[]>([]);

  readonly $messageChange = this._message.asReadonly();
  readonly $roomsChange = this._rooms.asReadonly();

  setRoomsChange(rooms: Room[]) {
    this._rooms.set(rooms);
  }

  setMessageChange(message: string) {
    this._message.set(message);
  }

}
