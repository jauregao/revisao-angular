import { Component, output, signal } from '@angular/core';
import type { NovoCard } from '../../types/card.types';
import { form, FormField, minLength, required } from '@angular/forms/signals';

@Component({
  imports: [FormField],
  selector: 'app-form',
  styleUrl: './form.css',
  templateUrl: './form.html',
})
export class Form {
  cardModel = signal<NovoCard>(this.emptyCard());
  save = output<NovoCard>(); // avisa o pai com o item preenchido

  itemForm = form(this.cardModel, (schemaPath) => {
    required(schemaPath.name, { message: 'Informe o nome' });
    minLength(schemaPath.name, 3, { message: 'Mínimo de 3 letras' });
    required(schemaPath.description, { message: 'Informe a descrição' });
    required(schemaPath.priority, { message: 'Escolha a prioridade' });
  });

  onSubmit(event: Event) {
    event.preventDefault();

    if (this.itemForm().invalid()) {
      this.itemForm().markAsTouched();
      return;
    }

    this.save.emit(this.cardModel());
    this.cardModel.set(this.emptyCard());
    this.itemForm().reset();
  }

  private emptyCard(): NovoCard {
    return { name: '', description: '', priority: 'baixa', checked: false };
  }
}
