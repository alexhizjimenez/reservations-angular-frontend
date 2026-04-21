import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'AvailablePipe',
  standalone: true
})
export class AvailablePipe implements PipeTransform {

  transform(value: boolean): string {
    return value ? '🟢 Disponible' : '🔴 No disponible';
  }

}
