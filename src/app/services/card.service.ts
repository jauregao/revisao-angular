import { HttpClient } from '@angular/common/http';
import { Service, inject, signal } from '@angular/core';
import type { ICard, NovoCard } from '../types/card.types';

// Serviço singleton: o Angular cria UMA instância e entrega
// para qualquer classe que pedir com inject(CardService).
// Ele fala com a API (json-server: `npm run api`).
@Service()
export class CardService {
  private http = inject(HttpClient);
  private url = 'http://localhost:3000/cards';

  cards = signal<ICard[]>([]);

  constructor() {
    this.http.get<ICard[]>(this.url).subscribe(lista => this.cards.set(lista));
  }

  // GET /cards/:id (devolve o Observable: quem assina é o async pipe do template)
  buscar(id: string) {
    return this.http.get<ICard>(`${this.url}/${id}`);
  }

  // POST /cards (o servidor gera o id)
  add(item: NovoCard) {
    this.http.post<ICard>(this.url, item).subscribe(criado =>
      this.cards.update(list => [...list, criado]),
    );
  }

  // DELETE /cards/:id
  remove(id: number) {
    this.http.delete(`${this.url}/${id}`).subscribe(() =>
      this.cards.update(list => list.filter(card => card.id !== id)),
    );
  }

  // PATCH /cards/:id (muda só o campo `checked`)
  toggleChecked(id: number) {
    const atual = this.cards().find(card => card.id === id);
    if (!atual) {
      return;
    }

    this.http.patch<ICard>(`${this.url}/${id}`, { checked: !atual.checked }).subscribe(atualizado =>
      this.cards.update(list => list.map(card => (card.id === id ? atualizado : card))),
    );
  }
}
