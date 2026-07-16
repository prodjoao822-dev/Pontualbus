# Roadmap — PontualBus

Sprint de 4 dias conforme cronograma do professor (CEDTEC Serra 2025).

---

## DIA 1 — Planejamento e Configuração ✅

**Objetivo**: Definir escopo, configurar o ambiente e criar a estrutura base.

### Concluído
- [x] Tema aprovado: Mobilidade Urbana (ônibus urbano)
- [x] Equipe definida (João Victor, Saymon, Nilton)
- [x] Wireframes criados
- [x] Documentação inicial (Notion — 12 subpáginas)
- [x] Projeto criado com Expo SDK 54
- [x] Dependências instaladas e auditadas
  - [x] expo-location
  - [x] expo-notifications
  - [x] react-native-maps
  - [x] AsyncStorage
- [x] index.js e App.js conflitantes removidos
- [x] Estrutura de pastas criada
- [x] Documentação de arquitetura (ARQUITETURA.md)
- [x] README.md base criado
- [x] Repositório no GitHub com commit inicial

### Entregável do Dia 1
> **Projeto configurado + wireframes aprovados + repositório no GitHub**

---

## DIA 2 — Desenvolvimento das Telas Principais

**Objetivo**: Criar as telas centrais com dados estáticos e navegação funcional.

### A Fazer
- [ ] Criar `app/_layout.tsx` com Tab Navigator (4 tabs)
- [ ] Criar `app/linhas/_layout.tsx` com Stack Navigator
- [ ] Implementar tela Home (`app/index.tsx`)
  - Campo de busca
  - Lista de linhas em destaque
  - Acesso rápido às favoritas
- [ ] Implementar tela Mapa (`app/mapa.tsx`)
  - Mapa com react-native-maps
  - Marcadores de paradas próximas
- [ ] Implementar tela Favoritos (`app/favoritos.tsx`)
  - Lista de linhas/paradas salvas
  - Estado vazio (quando não há favoritos)
- [ ] Implementar tela Lista de Linhas (`app/linhas/index.tsx`)
  - FlatList com todas as linhas
  - Filtro por número ou nome
- [ ] Implementar tela Detalhe da Linha (`app/linhas/[id].tsx`)
  - Horários por período
  - Lista de paradas do trajeto
- [ ] Criar mock data em `src/data/`
  - `linhas.json`
  - `paradas.json`
  - `horarios.json`
- [ ] Criar `src/styles/theme.js` com identidade visual
- [ ] Criar componentes base em `src/components/`
  - `LinhaCard`
  - `ParadaItem`
  - `LoadingSpinner`
  - `ErrorState`
- [ ] Testar no Expo Go (celular físico)
- [ ] Commit diário

### Entregável do Dia 2
> **3+ telas funcionais com navegação e dados estáticos**

---

## DIA 3 — Integração com Dados e Lógica

**Objetivo**: Conectar lógica real, persistência local e estados de erro.

### A Fazer
- [ ] Implementar `src/services/favoritosService.js`
  - `salvar(id)`, `remover(id)`, `listar()`, `isFavorito(id)`
- [ ] Implementar `src/hooks/useFavoritos.js`
  - Integração com favoritosService + AsyncStorage
- [ ] Implementar `src/hooks/useLinhas.js`
  - Filtragem de linhas com useState/useEffect
- [ ] Implementar `src/hooks/useLocalizacao.js`
  - expo-location para posição atual
- [ ] Implementar `src/services/notificacoesService.js`
  - Agendar/cancelar via expo-notifications
- [ ] Implementar `src/hooks/useNotificacoes.js`
- [ ] Adicionar funcionalidade de favoritar nas telas
- [ ] Implementar busca funcional na Home
- [ ] Tratar estados de loading em todas as telas
- [ ] Tratar estados de erro (lista vazia, sem localização)
- [ ] Implementar `src/utils/formatarHorario.js`
- [ ] Testes cruzados em grupo (cada membro testa o app do outro)
- [ ] Corrigir bugs reportados
- [ ] Commit diário

### Entregável do Dia 3
> **App com dados dinâmicos (mock), persistência local e tratamento de erros**

---

## DIA 4 — Polimento, Testes e Apresentação

**Objetivo**: Refinar UX, corrigir bugs e apresentar o produto final.

### A Fazer
- [ ] Corrigir bugs identificados no Dia 3
- [ ] Melhorar layout e responsividade
- [ ] Adicionar ícone do app personalizado
- [ ] Configurar splash screen personalizada
- [ ] Adicionar feedback háptico nas ações importantes
- [ ] Adicionar `accessibilityLabel` em todos os botões e cards
- [ ] Atualizar README.md com prints do app
- [ ] Preparar slides de apresentação (8 minutos)
  - 1 min: Problema
  - 1 min: Solução
  - 3 min: Demo ao vivo
  - 1 min: Tecnologia
  - 1 min: Aprendizados
  - 1 min: Próximos passos
- [ ] Ensaio de apresentação em grupo
- [ ] Apresentação final com demo ao vivo no celular

### Entregável do Dia 4
> **App polido + README completo + Apresentação de 8 minutos com demo ao vivo**

---

## Pós-MVP (Futuro)

Melhorias identificadas para evolução do produto após o prazo acadêmico:

| Feature | Prioridade | Tecnologia |
|---|---|---|
| Integração com API real da GVBus | Alta | Fetch/Axios |
| Tempo real de chegada dos ônibus | Alta | WebSocket / API EPTC |
| Notificações push (servidor) | Média | Firebase Cloud Messaging |
| Amigos/Amigos Próximos multiusuário real (hoje é protótipo 100% local) | Média | Auth + backend em nuvem (ex.: Firebase/Supabase) |
| Modo offline completo | Média | React Query cache |
| Dark mode | Baixa | ColorScheme API |
| Histórico de buscas | Baixa | AsyncStorage |
| Compartilhar rota | Baixa | Share API |
| Avaliação de linhas | Baixa | API própria |

---

## Funcionalidades adicionais (pós-Dia 4)

Implementadas depois da entrega inicial do MVP, seguindo a mesma arquitetura
local (sem login, sem backend):

- **Fale conosco**: canais diretos (telefone, WhatsApp, e-mail), atalho de
  emergência e formulário de reclamação (`mailto:` pré-preenchido — sem
  backend próprio de tickets)
- **Configurações → Meus trajetos**: linha + horário habitual + alerta de
  saída (notificação local agendada, baseada na tabela de horários)
- **Amigos / Amigos Próximos / Encontros**: protótipo local de círculo
  social com posições simuladas e rolês com trajeto de grupo (ver
  ARQUITETURA.md, seção "Estratégia do círculo social")
