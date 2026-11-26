import { Pipe, PipeTransform } from '@angular/core';
import type { Priority } from '../types/card.types';

const ROTULOS: Record<Priority, string> = {
  alta: 'Alta',
  media: 'Média',
  baixa: 'Baixa',
};

// Uso: {{ item().priority | prioridade }}  ->  'Alta', 'Média' ou 'Baixa'
@Pipe({ name: 'prioridade' })
export class PrioridadePipe implements PipeTransform {
  transform(priority: Priority): string {
    return ROTULOS[priority];
  }
}
