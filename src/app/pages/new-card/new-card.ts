import { Component, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { Form } from '../../components/form/form';
import { CardService } from '../../services/card.service';
import type { NovoCard } from '../../types/card.types';

@Component({
  imports: [Form, RouterLink],
  selector: 'app-new-card',
  styleUrl: './new-card.css',
  templateUrl: './new-card.html',
})
export class NewCard {
  private cardService = inject(CardService);
  private router = inject(Router);

  // O form avisa com (save); aqui salvamos pelo serviço e voltamos para a lista.
  salvar(item: NovoCard) {
    this.cardService.add(item);
    this.router.navigate(['/']);
  }
}
