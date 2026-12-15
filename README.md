# English Flashcards

Aplicação web interativa de **flashcards em estilo Post-it** para estudo de vocabulário em inglês, desenvolvida como trabalho de frontend de MBA com foco em simplicidade, boa experiência do usuário e performance em Web Vitals.

**Deploy em produção (Vercel):** [https://flash-cards-english-gamma.vercel.app/](https://flash-cards-english-gamma.vercel.app/)

## Finalidade do Projeto

Consumir uma API (BFF em Node.js integrado com OpenAI) que retorna palavras em inglês acompanhadas de descrição em português e caso de uso em inglês, transformando esse retorno em flashcards interativos que auxiliam na memorização e na prática de pronúncia.

### Funcionalidades

- **5 Flashcards por sessão**: layout responsivo em formato de Post-it com 5 cores clássicas (amarelo, rosa, azul, verde e lilás), alternando a ordem das cores a cada nova geração de palavras.
- **Áudio em inglês (`Web Speech API`)**: botões dedicados ao lado da palavra (`word`) e do exemplo (`useCase`) para ouvir a pronúncia em `en-US`.
- **Controle de velocidade da fala**: seletor rápido entre **Lenta** (`0.25x`), **Natural** (`1.0x`) e **Rápida** (`2.0x`).
- **Contador de repetições**: contabiliza quantas vezes a pronúncia de cada palavra foi reproduzida na sessão.
- **Modo destaque**: ao selecionar um card, ele amplia e centraliza na tela com botões **Fechar** (`Esc`) e **Próximo card** (`→`).
- **Estado "Visto / Dobrado" e "Desver"**: cards já visualizados ficam visualmente dobrados; clicar em **Desver** retorna o card à posição inicial.
- **Modal de continuidade**: ao finalizar todos os cards carregados, pergunta se o usuário deseja buscar novas palavras na API.
- **Banco de dados local para primeiro carregamento**: pequena amostra estática em [`src/data/seedWords.ts`](src/data/seedWords.ts) (5 palavras) usada para pré-carregar a página instantaneamente no primeiro acesso, garantindo excelente performance de LCP/FCP sem depender do cold start do BFF e sem impactar o tamanho do bundle.
- **Cache eficiente em sessão (`localStorage`)**: ao recarregar a página, os cards já carregados vêm do cache sem nova chamada à API; o cache é renovado ao solicitar novas palavras no BFF real.
- **Loading bloqueante**: exibe skeleton inicial e overlay bloqueando ações enquanto aguarda resposta da API.

## Stack Utilizada

- **Framework**: [Next.js 16](https://nextjs.org/) (App Router)
- **Biblioteca UI**: [React 19](https://react.dev/)
- **Linguagem**: [TypeScript](https://www.typescriptlang.org/)
- **Estilização**: [Tailwind CSS 4](https://tailwindcss.com/)
- **Áudio**: Browser `window.speechSynthesis` (Web Speech API)

## Integração com a API (BFF)

A aplicação consome o BFF via Route Handler interno (`/api/words`), evitando problemas de CORS e permitindo configurar a URL de destino via variável de ambiente.

- **BFF padrão**: `https://one1aojr-bff.onrender.com/ask`
- **Formato esperado** (array de 5 objetos):

```json
[
  {
    "word": "curious",
    "description": "curioso; com vontade de saber ou aprender algo",
    "useCase": "She is curious about how languages work."
  }
]
```

> **API própria (opcional)**: caso publique sua própria instância do BFF, defina a variável de ambiente `BFF_API_URL` com a URL pública da API.

## Como Executar Localmente

### Pré-requisitos

- **Node.js** 20+ (testado com Node 22)
- **npm**

### Passo a passo

1. Clone o repositório e acesse a pasta do projeto:

```bash
git clone https://github.com/<seu-usuario>/flash-cards-english.git
cd flash-cards-english
```

2. Instale as dependências:

```bash
npm install
```

3. Execute o servidor de desenvolvimento:

```bash
npm run dev
```

*(Opcional)* Para testar localmente com dados mockados instantâneos sem aguardar o cold start do BFF:

```bash
USE_MOCK_WORDS=true npm run dev
```

4. Acesse [http://localhost:3000](http://localhost:3000).

### Scripts disponíveis

- `npm run dev`: inicia o servidor de desenvolvimento.
- `npm run build`: gera o build de produção.
- `npm run start`: inicia o servidor de produção.
- `npm run lint`: executa a verificação com ESLint.

## Como Realizar o Deploy (Vercel)

1. Faça push do projeto para um repositório público no GitHub.
2. Acesse [vercel.com](https://vercel.com), clique em **Add New Project** e importe o repositório.
3. *(Opcional)* Em **Environment Variables**, configure `BFF_API_URL` se estiver utilizando uma URL própria do BFF.
4. Clique em **Deploy**. O Next.js será detectado automaticamente e publicado com build de produção.

## Métricas de Web Vitals (Lighthouse)

Auditoria executada via Lighthouse sobre o build de produção ([https://flash-cards-english-gamma.vercel.app/](https://flash-cards-english-gamma.vercel.app/)).

### Pontuação Geral por Categoria

| Categoria | Pontuação |
| --- | --- |
| **Performance** | `100 / 100` |
| **Accessibility** | `100 / 100` |
| **Best Practices** | `100 / 100` |
| **SEO** | `100 / 100` |

### Core Web Vitals e Métricas de Carregamento

| Métrica | Valor Aferido | O que significa |
| --- | --- | --- |
| **FCP** (First Contentful Paint) | `0.9 s` | Tempo até o primeiro conteúdo (texto ou elemento visual) aparecer na tela. |
| **LCP** (Largest Contentful Paint) | `0.9 s` | Tempo até o maior elemento visível na tela (cards/título) ser renderizado. |
| **TBT** (Total Blocking Time) | `60 ms` | Tempo total em que a thread principal ficou bloqueada durante o carregamento (proxy de laboratório para **INP**). |
| **CLS** (Cumulative Layout Shift) | `0` | Mede a estabilidade visual — quanto os elementos se deslocam inesperadamente durante o carregamento. |
| **Speed Index** | `0.9 s` | Velocidade com que o conteúdo visível da página é preenchido progressivamente. |
| **TTFB** (Time to First Byte) | `10 ms` | Tempo que o servidor leva para enviar o primeiro byte de resposta ao navegador. |

### Relatório Completo (PDF)

O relatório completo gerado pelo Lighthouse está disponível em [docs/lighthouse-report.pdf](docs/lighthouse-report.pdf).


### Integrantes

Clovis Carmezini Junior - 371729\
Carlos José de Oliveira - 375206\
Gabriel Batista dos Santo - 372214\
Rafael Pinheiro - 372292
