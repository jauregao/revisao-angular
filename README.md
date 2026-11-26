# MeuTeste

This project was generated using [Angular CLI](https://github.com/angular/angular-cli) version 22.1.4.

## Development server

To start a local development server, run:

```bash
ng serve
```

Once the server is running, open your browser and navigate to `http://localhost:4200/`. The application will automatically reload whenever you modify any of the source files.

## Gerando código com o Angular CLI

O CLI cria os arquivos (e as pastas) pra você, já com a estrutura básica. A sintaxe é:

```bash
ng generate <tipo> <pasta/nome> [opções]
```

`ng g` é a forma curta de `ng generate`. Se o `ng` não estiver instalado globalmente, use `npx ng g ...`.

- O caminho é relativo a `src/app`. Se a pasta não existir, ela é criada junto.
- Use o nome em `kebab-case` (`card-details`, não `CardDetails`).
- Rode sempre com `--dry-run` (ou `-d`) primeiro pra **só ver** o que seria criado, sem escrever nada.

```bash
ng g c components/exemplo --dry-run
```

### Tipos mais usados

| Tipo | Atalho | Exemplo | O que cria |
|---|---|---|---|
| `component` | `c` | `ng g c components/exemplo` | pasta `components/exemplo/` com `exemplo.ts`, `.html`, `.css` e `.spec.ts` |
| `service` | `s` | `ng g s services/exemplo` | `services/exemplo.ts` e `exemplo.spec.ts` |
| `pipe` | `p` | `ng g p pipes/exemplo` | `pipes/exemplo-pipe.ts` e `.spec.ts` |
| `directive` | `d` | `ng g d directives/exemplo` | `directives/exemplo.ts` e `.spec.ts` |
| `guard` | `g` | `ng g g guards/exemplo` | `guards/exemplo-guard.ts` e `.spec.ts` |
| `interface` | `i` | `ng g i types/exemplo` | `types/exemplo.ts` |
| `enum` | `e` | `ng g e types/cor` | `types/cor.ts` |
| `class` | `cl` | `ng g cl models/exemplo` | `models/exemplo.ts` e `.spec.ts` |

Também existem `interceptor` e `resolver` (veja a lista completa com `ng generate --help`).

Esses nomes de arquivo foram conferidos com `--dry-run` no Angular CLI 22.3. Em versões diferentes a nomenclatura pode mudar.

### Opções úteis

| Opção | Efeito |
|---|---|
| `--dry-run` (`-d`) | só mostra o que seria criado |
| `--skip-tests` | não cria o arquivo `.spec.ts` |
| `--inline-template` | componente com o HTML dentro do `.ts` (sem `.html`) |
| `--inline-style` | componente com o CSS dentro do `.ts` (sem `.css`) |
| `--flat` | cria os arquivos direto na pasta, sem criar uma subpasta |
| `--type=<texto>` | acrescenta um sufixo ao nome do arquivo (veja abaixo) |
| `--type-separator=.` | no `pipe`, troca o `-` por `.` no sufixo (`status.pipe.ts` em vez de `status-pipe.ts`) |
| `--force` | sobrescreve arquivos que já existem (**cuidado**) |

Para ver todas as opções de um tipo: `ng g c --help`, `ng g s --help` etc.

### Receitas deste projeto

O projeto organiza o código em `components/`, `pages/`, `services/`, `pipes/`, `types/` e `mocks/`. Os comandos abaixo seguem esse padrão:

```bash
# Página nova (depois, registre a rota em app.routes.ts)
ng g c pages/minha-pagina --skip-tests

# Componente reutilizável
ng g c components/meu-componente

# Serviço, já com o nome terminando em .service.ts (como o card.service.ts)
ng g s services/meu --type=service

# Pipe, com o nome terminando em .pipe.ts (como o status.pipe.ts)
ng g p pipes/meu --type-separator=.

# Interface ou tipo
ng g i types/meu-tipo
```

Por padrão o CLI **não** acrescenta `.component` nem `.service` ao nome do arquivo. É por isso que os componentes aqui são `card.ts` e `home.ts`. Pra serviços, o `--type=service` é o que gera `card.service.ts`.

### Depois de gerar

O CLI só cria os arquivos. Ainda falta ligar cada coisa ao resto do app:

- **Componente novo:** pra usar `<app-meu-componente />` num template, coloque a classe no array `imports` do componente que o usa.
- **Página nova:** adicione a rota em `src/app/app.routes.ts` com `component:` (sem lazy loading, conforme o `CLAUDE.md`). O componente da página precisa ser importado nesse arquivo.
- **Serviço novo:** use em qualquer classe com `inject(MeuService)`.
- **Pipe novo:** coloque a classe no `imports` do componente que usa o pipe no template.

Confira também se o arquivo gerado segue as regras do `CLAUDE.md` (por exemplo, sem `standalone: true` no decorator).

### Criar só uma pasta

O `ng g` não cria pasta vazia. Se precisar de uma pasta antes de ter arquivos, crie normalmente:

```bash
mkdir src/app/components/minha-pasta
```

## Building

To build the project run:

```bash
ng build
```

This will compile your project and store the build artifacts in the `dist/` directory. By default, the production build optimizes your application for performance and speed.

## Running unit tests

To execute unit tests with the [Vitest](https://vitest.dev/) test runner, use the following command:

```bash
ng test
```

## Running end-to-end tests

For end-to-end (e2e) testing, run:

```bash
ng e2e
```

Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs.

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.
