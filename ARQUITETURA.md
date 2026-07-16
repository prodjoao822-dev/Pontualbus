# Arquitetura do PontualBus

## Stack Tecnológico

| Camada | Tecnologia | Justificativa |
|---|---|---|
| Runtime | Expo Go SDK 54 | Requisito do professor; sem bare workflow |
| Linguagem | JavaScript (JSX) | Padrão do curso |
| Navegação | Expo Router 6.x | File-based routing; built on React Navigation |
| Mapas | react-native-maps | Melhor suporte Expo; Google Maps/Apple Maps nativo |
| Localização | expo-location | SDK oficial; permission handling automático |
| Notificações | expo-notifications | Notificações locais sem servidor push |
| Persistência | AsyncStorage | Dados locais: favoritos e preferências |
| Dados MVP | Mock JSON | Sem dependência de API no prazo de 4 dias |

---

## Fluxo de Navegação

```
Tab Navigator (Bottom Tabs)
├── Tab 1: Home (/)
│   └── Stack → Busca → Detalhe da Linha → Detalhe da Parada
├── Tab 2: Mapa (/mapa)
│   └── Stack → Detalhe da Parada → Detalhe da Linha
├── Tab 3: Favoritos (/favoritos)
│   └── Stack → Detalhe da Linha
└── Tab 4: Notificações (/notificacoes)
    └── Stack → Detalhe da Linha
```

### Arquivos de Rota (app/)

| Arquivo | Rota | Descrição |
|---|---|---|
| `app/_layout.tsx` | / | Root layout + Tab Navigator |
| `app/index.tsx` | / | Tab Home — busca e destaques |
| `app/mapa.tsx` | /mapa | Tab Mapa — paradas e rotas |
| `app/favoritos.tsx` | /favoritos | Tab Favoritos — itens salvos |
| `app/notificacoes.tsx` | /notificacoes | Tab Notificações — alertas |
| `app/linhas/_layout.tsx` | /linhas | Stack layout das linhas |
| `app/linhas/index.tsx` | /linhas | Lista completa de linhas |
| `app/linhas/[id].tsx` | /linhas/123 | Detalhe de uma linha específica |

---

## Estrutura de Pastas

```
pontualbus/
│
├── app/                        ← EXPO ROUTER: cada arquivo = uma rota
│   ├── _layout.tsx             ← Root: configura o Tab Navigator
│   ├── index.tsx               ← Tela Home (Tab 1)
│   ├── mapa.tsx                ← Tela Mapa (Tab 2)
│   ├── favoritos.tsx           ← Tela Favoritos (Tab 3)
│   ├── notificacoes.tsx        ← Tela Notificações (Tab 4)
│   └── linhas/
│       ├── _layout.tsx         ← Stack Navigator das linhas
│       ├── index.tsx           ← Lista de linhas
│       └── [id].tsx            ← Detalhe da linha (param dinâmico)
│
├── src/
│   ├── components/             ← UI reutilizável, sem lógica de negócio
│   │   (LinhaCard, ParadaItem, BotaoFavorito, LoadingSpinner, etc.)
│   │
│   ├── hooks/                  ← Estado reativo encapsulado
│   │   (useLinhas, useFavoritos, useLocalizacao, useNotificacoes)
│   │
│   ├── services/               ← Acesso a dados: AsyncStorage + futuro API
│   │   (favoritosService, notificacoesService)
│   │
│   ├── data/                   ← Mock data estático (JSON)
│   │   (linhas.json, paradas.json, horarios.json)
│   │
│   ├── styles/                 ← Design system do app
│   │   (theme.js: cores, tipografia, espaçamentos, sombras)
│   │
│   └── utils/                  ← Funções puras sem efeitos colaterais
│       (formatarHorario, calcularDistancia, filtrarLinhas)
│
├── assets/                     ← Arquivos estáticos (ícones, splash)
└── documentação/               ← Wireframes e docs do professor
```

### Responsabilidade de Cada Pasta

#### `app/` — Rotas e Telas
- Cada arquivo é automaticamente uma rota pelo Expo Router
- Responsável APENAS por: layout, composição de componentes, navegação
- **Proibido**: lógica de negócio, chamadas diretas a storage, manipulação de dados
- Recebe tudo via hooks e props

#### `src/components/` — Componentes Reutilizáveis
- Componentes "burros" (presentational): recebem dados via props, emitem eventos
- Sem estado próprio significativo (apenas estado de UI puro, ex: expandido/colapsado)
- Exemplos: `LinhaCard`, `ParadaItem`, `BotaoFavorito`, `HorarioItem`, `LoadingSpinner`, `ErrorState`

#### `src/hooks/` — Lógica de Estado Reativa
- Encapsulam `useState` e `useEffect`
- Consomem services e retornam estado + ações para as telas
- Exemplos:
  - `useLinhas(filtro?)` → `{ linhas, loading, error }`
  - `useFavoritos()` → `{ favoritos, adicionar, remover, isFavorito }`
  - `useLocalizacao()` → `{ coordenadas, loading, erro }`
  - `useNotificacoes()` → `{ notificacoes, agendar, cancelar }`

#### `src/services/` — Acesso a Dados
- Interface entre a app e fontes de dados (AsyncStorage, futuro: API)
- Funções assíncronas puras, sem estado
- Exemplos:
  - `favoritosService.salvar(linhaId)`
  - `favoritosService.listar()`
  - `favoritosService.remover(linhaId)`

#### `src/data/` — Mock Data
- Arquivos JSON que simulam resposta de uma API real
- Estrutura fiel ao formato que uma API futura retornaria
- `linhas.json`: `[{ id, numero, nome, cor, descricao, paradas[] }]`
- `paradas.json`: `[{ id, nome, lat, lng, linhas[] }]`
- `horarios.json`: `{ [linhaId]: { dias_uteis: [], sabado: [], domingo: [] } }`

#### `src/styles/` — Design System
- `theme.js`: fonte única de verdade para identidade visual
- Cores: azul PontualBus (#0066CC), cinza, branco, feedback (verde/vermelho/amarelo)
- Tipografia: tamanhos relativos (não px fixos) para suportar acessibilidade
- Espaçamentos: escala consistente (4, 8, 12, 16, 24, 32px)

#### `src/utils/` — Funções Utilitárias
- Funções puras: entrada → saída, sem efeitos colaterais
- Testáveis isoladamente
- Exemplos: `formatarHorario('06:30')`, `calcularDistancia(lat1, lng1, lat2, lng2)`, `filtrarLinhasPorTermo(linhas, 'Centro')`

---

## Estratégia de Dados

### MVP (4 dias)
```
Mock JSON (src/data/) → Hook (useLinhas) → Componente → Tela
```

### Pós-MVP (melhoria futura)
```
API REST (EPTC/GVBus) → Service → Hook → Componente → Tela
```

A camada de hook abstrai a origem dos dados — a troca de mock para API real não afeta os componentes.

---

## Estratégia de Armazenamento (AsyncStorage)

| Chave | Tipo | Conteúdo |
|---|---|---|
| `@pontualbus:favoritos` | Array | IDs das linhas favoritas `["101", "307"]` |
| `@pontualbus:paradas_favoritas` | Array | IDs das paradas favoritas |
| `@pontualbus:notificacoes` | Array | Notificações agendadas |
| `@pontualbus:ultima_busca` | String | Último termo buscado |

---

## Estratégia de Notificações

- Tecnologia: `expo-notifications` (já instalado)
- Tipo MVP: **notificações locais agendadas** — sem servidor
- Fluxo: usuário configura um trajeto frequente (linha + horário) em
  Configurações → `notificacoesService.js` agenda um alerta semanal
  recorrente (`SchedulableTriggerInputTypes.WEEKLY`) por dia de operação da
  linha, N minutos antes do horário da tabela
- **Importante**: o alerta é calculado sobre o horário programado, não sobre
  GPS em tempo real do ônibus — não existe rastreamento ao vivo da frota no
  MVP (ver seção "Pós-MVP" do ROADMAP.md)
- O setup do `expo-notifications` (handler + canal Android) é feito sob
  demanda, na primeira vez que o usuário agenda um alerta — não no boot do
  app — para não arriscar a abertura do app caso o módulo nativo não esteja
  disponível no cliente Expo Go usado para testar; falhas são capturadas e
  degradam silenciosamente (o alerta simplesmente não é agendado)
- Sem Firebase ou push server no escopo do MVP

## Estratégia do círculo social "Amigos" (protótipo local)

- `amigosService.js` implementa Amigos / Amigos Próximos / Encontros
  (rolês) como um **protótipo 100% local**, sem conta de usuário nem
  sincronização entre aparelhos — consistente com a decisão de "Sem login"
  acima
- Ao adicionar um amigo, o app gera uma coordenada simulada próxima da
  localização real do usuário (via `expo-location`) só para alimentar o
  mapa e o cálculo de distância da demonstração; a interface deixa isso
  explícito ("posições simuladas") para não confundir com uma feature
  multiusuário real
- Um rolê guarda linha + terminal de encontro (reaproveita `TERMINAIS` de
  `mapaService.js`) + participantes; o trajeto do grupo é calculado com o
  mesmo `buscarRota` (OSRM) já usado na tela Mapa
- Evolução futura (Pós-MVP): trocar `amigosService.js` por um backend real
  (contas, presença, convites) sem alterar hooks/telas, que já consomem a
  camada de serviço isoladamente

---

## Estratégia de Mapas

- Tecnologia: `react-native-maps` (já instalado)
- Renderiza marcadores nas coordenadas das paradas (do mock data)
- Exibe polyline do trajeto da linha selecionada
- `expo-location` obtém posição atual para centralizar o mapa
- Permissão configurada no `app.json` com texto em português

---

## Estratégia de Acessibilidade

- `accessibilityLabel` em todos os elementos tocáveis (botões, cards, ícones)
- `accessibilityRole="button"` nos componentes interativos
- `accessibilityHint` nas ações não óbvias
- Contraste mínimo 4.5:1 entre texto e fundo
- Suporte a fonte grande do sistema: tamanhos em unidades relativas onde possível
- Feedback visual + háptico nas ações importantes (Dia 4)

---

## Fluxo de Componentes (Diagrama)

```
Tela (app/)
  └── usa Hook (src/hooks/)
        ├── usa Service (src/services/) → AsyncStorage
        └── usa Mock Data (src/data/) → JSON
  └── renderiza Componentes (src/components/)
        └── usa Theme (src/styles/theme.js)
  └── usa Utils (src/utils/) para formatação
```

---

## Decisões Técnicas

| Decisão | Alternativa Descartada | Motivo |
|---|---|---|
| Expo Router | React Navigation direto | Já configurado; file-based é mais organizado; same underlying lib |
| Mock JSON | API real | Prazo de 4 dias; sem garantia de API pública confiável |
| AsyncStorage | MMKV / SQLite | Requisito explícito do professor; mais simples para o prazo |
| Sem login | Firebase Auth | Professor definiu: foco em rapidez e praticidade |
| JS (não TS) | TypeScript | Padrão do curso técnico |
