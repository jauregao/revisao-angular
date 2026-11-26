import { Pipe, PipeTransform } from '@angular/core';

// Pipe = transforma um VALOR para exibir no template.
// Uso: {{ item().checked | status }}  ->  'Concluído' ou 'Pendente'
@Pipe({ name: 'status' })
export class StatusPipe implements PipeTransform {
  transform(checked: boolean): string {
    return checked ? 'Concluído' : 'Pendente';
  }
}
