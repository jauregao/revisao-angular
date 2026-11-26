import { Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PrioridadePipe } from '../../pipes/prioridade.pipe';
import { StatusPipe } from '../../pipes/status.pipe';
import { CardService } from '../../services/card.service';

@Component({
  imports: [RouterLink, StatusPipe, PrioridadePipe],
  selector: 'app-card-details',
  styleUrl: './card-details.css',
  templateUrl: './card-details.html',
})
export class CardDetails {
  private cardService = inject(CardService);

  // Vem da URL: a rota 'card/:id' entrega o parâmetro "id" neste input
  // (isso funciona por causa do withComponentInputBinding() no app.config.ts).
  id = input.required<string>();

  carregando = this.cardService.carregando;

  // Procura o card na lista do serviço. Fica undefined se não existir.
  card = computed(() => this.cardService.cards().find(card => card.id === Number(this.id())));
}
