import { AsyncPipe } from '@angular/common';
import { Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PrioridadePipe } from '../../pipes/prioridade.pipe';
import { StatusPipe } from '../../pipes/status.pipe';
import { CardService } from '../../services/card.service';

@Component({
  imports: [AsyncPipe, RouterLink, StatusPipe, PrioridadePipe],
  selector: 'app-card-details',
  styleUrl: './card-details.css',
  templateUrl: './card-details.html',
})
export class CardDetails {
  private cardService = inject(CardService);

  // Vem da URL: a rota 'card/:id' entrega o parâmetro "id" neste input
  // (isso funciona por causa do withComponentInputBinding() no app.config.ts).
  id = input.required<string>();

  // Um Observable por id: o async pipe do template assina, entrega o card e cancela sozinho.
  card$ = computed(() => this.cardService.buscar(this.id()));
}
