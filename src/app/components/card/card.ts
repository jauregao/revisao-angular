import { Component, input, output } from '@angular/core';
import { RouterLink } from '@angular/router';
import { StatusPipe } from '../../pipes/status.pipe';
import { PrioridadePipe } from '../../pipes/prioridade.pipe';
import type { ICard } from '../../types/card.types';

@Component({
  imports: [RouterLink, StatusPipe, PrioridadePipe],
  selector: 'app-card',
  styleUrl: './card.css',
  templateUrl: './card.html',
})
export class Card {
  item = input.required<ICard>();   // recebe do pai
  remove = output<number>();       // avisa o pai
  toggleCheck = output<number>();    // avisa o pai
}
