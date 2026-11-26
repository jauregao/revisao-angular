import { HttpClient } from '@angular/common/http';
import { Service, inject, signal } from '@angular/core';
import { API_URL } from '../config/api.config';
import type { ICard, NovoCard } from '../types/card.types';

// Serviço singleton: o Angular cria UMA instância e entrega
// para qualquer classe que pedir com inject(CardService).
// Ele fala com a API (json-server: `npm run api`).
@Service()
export class CardService {
  private http = inject(HttpClient);
  private url = `${inject(API_URL)}/cards`;

  // Signals privados (escrita só aqui dentro) + versão pública só de leitura.
  private _cards = signal<ICard[]>([]);
  private _carregando = signal(true);
  private _erro = signal<string | null>(null);

  readonly cards = this._cards.asReadonly();
  readonly carregando = this._carregando.asReadonly();
  readonly erro = this._erro.asReadonly();

  constructor() {
    this.carregar();
  }

  // GET /cards
  carregar() {
    this._carregando.set(true);
    this._erro.set(null);

    this.http.get<ICard[]>(this.url).subscribe({
      next: lista => {
        this._cards.set(lista);
        this._carregando.set(false);
      },
      error: () => {
        this._erro.set('Não foi possível carregar os itens. A API está rodando? (npm run api)');
        this._carregando.set(false);
      },
    });
  }

  // GET /cards/:id (devolve o Observable: quem assina é o async pipe do template)
  buscar(id: string) {
    return this.http.get<ICard>(`${this.url}/${id}`);
  }

  // POST /cards (o servidor gera o id)
  add(item: NovoCard) {
    this.http.post<ICard>(this.url, item).subscribe({
      next: criado => this._cards.update(list => [...list, criado]),
      error: () => this._erro.set('Não foi possível adicionar o item.'),
    });
  }

  // DELETE /cards/:id
  remove(id: number) {
    this.http.delete(`${this.url}/${id}`).subscribe({
      next: () => this._cards.update(list => list.filter(card => card.id !== id)),
      error: () => this._erro.set('Não foi possível remover o item.'),
    });
  }

  // PATCH /cards/:id (muda só o campo `checked`)
  toggleChecked(id: number) {
    const atual = this._cards().find(card => card.id === id);
    if (!atual) {
      return;
    }

    this.http.patch<ICard>(`${this.url}/${id}`, { checked: !atual.checked }).subscribe({
      next: atualizado =>
        this._cards.update(list => list.map(card => (card.id === id ? atualizado : card))),
      error: () => this._erro.set('Não foi possível atualizar o item.'),
    });
  }
}
