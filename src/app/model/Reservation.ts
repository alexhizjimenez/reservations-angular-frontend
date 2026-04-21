import { Customer } from "./Customer";
import { Room } from "./Room";

export interface Reservation {
    id: string;
    customer: Customer;
    room: Room;
    checkInDate: string;
    checkOutDate: string;
}