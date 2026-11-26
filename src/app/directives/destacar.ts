import { Directive, signal } from '@angular/core';

// Diretiva de atributo: não tem template, só adiciona comportamento
// a um elemento que já existe. Uso: <app-card destacar />
@Directive({
  selector: '[destacar]',
  host: {
    // eventos do elemento -> mudam o signal (event binding)
    '(mouseenter)': 'ativo.set(true)',
    '(mouseleave)': 'ativo.set(false)',

    // inclui o teclado -> quem navega com Tab também vê o destaque
    '(focusin)': 'ativo.set(true)',
    '(focusout)': 'ativo.set(false)',

    // signal -> classe no elemento (property binding)
    '[class.destaque]': 'ativo()',
  },
})

export class Destacar {
  ativo = signal(false);
}
