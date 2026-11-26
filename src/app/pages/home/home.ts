import { Component, computed, inject } from '@angular/core';
import { Card } from '../../components/card/card';
import { Destacar } from '../../directives/destacar';
import { CardService } from '../../services/card.service';

@Component({
  imports: [Card, Destacar], // imports = o que posso USAR NO TEMPLATE
  selector: 'app-home',
  styleUrl: './home.css',
  templateUrl: './home.html',
})
export class Home {
  // inject() = o Angular ENTREGA a instância do serviço (injeção de dependência)
  private cardService = inject(CardService);

  data = this.cardService.cards;
  carregando = this.cardService.carregando;
  erro = this.cardService.erro;

  //estado derivado
  itensConcluidos = computed(
    () => this.data().filter(item => item.checked).length
  );

  recarregar() {
    this.cardService.carregar();
  }

  removeItem(id: number) {
    this.cardService.remove(id);
  }

  toggleChecked(id: number) {
    this.cardService.toggleChecked(id);
  }
}
