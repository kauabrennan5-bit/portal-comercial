# Portal Comercial – Bazar Opção

Sistema interno de consulta a representantes comerciais. HTML5, CSS3 e
JavaScript moderno (ES Modules), sem frameworks ou build tools.

## Como executar

Como o sistema carrega dados via `fetch()`, ele precisa ser servido por um
servidor HTTP (não funciona abrindo o `index.html` diretamente do disco,
`file://`, por restrição de segurança do navegador).

Qualquer servidor estático resolve, por exemplo:

```bash
# Python
python3 -m http.server 8080

# Node
npx serve .
```

Depois, acesse `http://localhost:8080` no navegador.

## Como atualizar os representantes

Edite **apenas** o arquivo `data/representantes.json`. Nenhum outro arquivo
precisa ser tocado. Cada representante segue este formato:

```json
{
  "id": "rep-023",
  "nome": "Nome do Representante",
  "telefone": "(21) 90000-0000",
  "empresas": ["Empresa A", "Empresa B"]
}
```

- `telefone`: use `null` quando não houver número. A interface exibirá
  automaticamente "Não informado".
- `id`: deve ser único. Sugestão: manter o padrão sequencial `rep-XXX`.
- `empresas`: lista com quantas empresas forem necessárias — o card exibe
  as 3 primeiras e agrupa o restante em "+N empresas"; o modal de detalhes
  sempre mostra a lista completa.

O sistema foi testado e está preparado para **centenas de representantes**
sem qualquer alteração de código.

## Arquitetura

```
Dados (JSON) → dataService (fetch + cache) → store (estado + índice de busca)
→ componentes de UI → interação do usuário
```

- **`js/services/dataService.js`** — único ponto de acesso aos dados. Se um
  dia os dados vierem de uma API real, só este arquivo muda.
- **`js/state/store.js`** — estado global reativo (padrão observer). Mantém
  um índice de busca pré-normalizado, montado uma única vez, para que a
  digitação no campo de busca seja instantânea mesmo com centenas de itens.
- **`js/components/`** — um módulo por componente de interface, cada um
  responsável por seu próprio HTML, eventos e ciclo de vida.
- **`js/utils/`** — funções puras reutilizáveis (normalização de texto,
  debounce, ordenação, ícones, cor de avatar).

### Performance para grandes volumes

- **Renderização em lotes**: a grade renderiza 60 cards por vez; o restante
  só é montado no DOM conforme o usuário rola a página
  (`IntersectionObserver` em `CardList.js`).
- **Delegação de eventos**: um único listener de clique no container da
  grade cobre todos os cards, atuais e futuros.
- **Índice de busca pré-computado**: nomes e empresas são normalizados uma
  vez ao carregar os dados, não a cada tecla digitada.
- **Debounce de 180ms** na busca, evitando recomputar a cada pressionar de
  tecla.

## Ordenação

A ordenação padrão e atual é sempre **alfabética por nome**
(`js/utils/sortHelpers.js`). O módulo já expõe um registro de estratégias
(`SORT_STRATEGIES`) preparado para receber novos critérios no futuro
(quantidade de empresas, ordem de cadastro etc.) sem exigir mudanças em
outras partes do sistema — basta adicionar a estratégia e, quando desejado,
um controle visual que a acione.

## Tema escuro (preparado, não ativado)

Todas as cores da interface são consumidas via variáveis CSS semânticas
(`--color-bg`, `--color-text-primary` etc., definidas em
`css/variables.css`). O arquivo `css/themes/dark.css` já contém o mapeamento
completo dessas variáveis para um tema escuro. Para ativar no futuro, ver as
instruções no topo do próprio arquivo `dark.css`.

## Estrutura de pastas

```
portal-comercial/
├── index.html
├── data/representantes.json
├── css/
│   ├── reset.css, variables.css, base.css, layout.css
│   ├── components/   → um arquivo por componente visual
│   └── themes/        → light.css (ativo) e dark.css (preparado)
└── js/
    ├── main.js         → orquestração
    ├── services/        → acesso a dados
    ├── state/            → estado global
    ├── components/        → UI
    └── utils/              → funções auxiliares
```
