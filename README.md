# 🚌 PontualBus

> Consulte linhas, horários e a distância até seu ônibus favorito em tempo real — sem depender de internet de operadora ou app oficial fora do ar.

Aplicativo mobile de mobilidade urbana desenvolvido como **Projeto Integrador** do Curso Técnico em Desenvolvimento de Sistemas — CEDTEC Serra 2025, evoluído no Pós-Projeto de organização e publicação no GitHub.

## 🎯 Problema que resolve

Na Grande Vitória (ES), quem depende de ônibus para ir ao trabalho ou à faculdade frequentemente não sabe se o próximo veículo já passou, quanto falta para ele chegar, ou qual linha favorita está mais perto de casa. O PontualBus resolve isso com consulta offline de linhas/horários/paradas via dados locais, favoritos organizados por categoria (Casa, Trabalho, Faculdade...) e uma tela "Meu Dia" que já mostra o status das linhas mais usadas assim que o app abre.

---

## 👥 Equipe

| Integrante | Papel |
|---|---|
| João Victor | Documentação & Gestão de Produto |
| Saymon | UX/UI & Componentes Visuais |
| Nilton | QA & Testes |

---

## 📸 Telas

> ⚠️ Prints ainda não adicionados — capture 3 a 5 telas do app rodando (Expo Go ou emulador), salve em `assets/screenshots/` e referencie aqui antes da entrega final (ver checklist no `ROADMAP.md`).

| Meu Dia | Linhas | Favoritos |
|---|---|---|
| ![meu-dia](assets/screenshots/meu-dia.png) | ![linhas](assets/screenshots/linhas.png) | ![favoritos](assets/screenshots/favoritos.png) |

---

## 📱 Telas do Aplicativo

| Tela | Descrição |
|---|---|
| Meu Dia | Resumo do dia: lembrete de horário habitual e status ao vivo das linhas favoritas |
| Linhas | Listagem e busca de todas as linhas (por número, nome ou parada/terminal) |
| Detalhe da Linha | Horários, paradas e trajeto de uma linha |
| Mapa | Visualização de paradas e rotas no mapa |
| Favoritos | Linhas salvas pelo usuário, agrupadas por categoria (Casa, Trabalho, Faculdade...) |
| Notificações | Alertas configurados de chegada de ônibus |
| Assistência | Hub de suporte: Recarga, Pontos de recarga, Wi-Fi a bordo, Amigos / Amigos Próximos, Encontros, Fale conosco, Configurações e Sobre (Amigos/Encontros exigem login; status do backend visível na tela de Amigos) |

---

## 🛠️ Tecnologias

| Tecnologia | Versão | Uso |
|---|---|---|
| React Native | 0.81.5 | Framework mobile |
| Expo SDK | ~54.0.36 | Plataforma de desenvolvimento |
| Expo Router | 6.0.x | Navegação file-based |
| react-native-maps | 1.20.1 | Mapa interativo |
| expo-location | ~19.0.x | GPS e localização |
| expo-notifications | ~0.32.x | Notificações locais |
| expo-haptics | ~15.0.x | Feedback tátil |
| AsyncStorage | latest SDK 54 | Persistência local |
| Node.js + Express | — | Backend (`/server`) para login, Amigos e Encontros |
| Supabase (Postgres) | — | Banco de dados do backend |

---

## 🚀 Como Rodar

### Pré-requisitos
- Node.js 18+
- App **Expo Go** instalado no celular (Client 54.0.8 / SDK 54)

### Instalação

```bash
# Clone o repositório
git clone https://github.com/CedtecProjeto/PontualBus.git
cd PontualBus

# Instale as dependências
npm install

# Inicie o servidor de desenvolvimento
npx expo start
```

### Rodando no celular
1. Abra o Expo Go no celular
2. Escaneie o QR Code exibido no terminal
3. O app será carregado automaticamente

### Backend (opcional — só necessário para Amigos/Encontros/login)
O app funciona sem o backend (Linhas, Mapa, Favoritos e Meu Dia usam dados locais). Para testar login, Amigos e Encontros, veja `server/README.md`.

---

## 📂 Estrutura do Projeto

```
pontualbus/
├── app/                       # Rotas/telas (Expo Router - file-based, JSX)
│   ├── _layout.jsx             # Stack raiz (Theme + Auth providers)
│   ├── index.jsx               # Boas-vindas (entrada do app)
│   ├── login.jsx                # Login simplificado (opcional)
│   └── (tabs)/                  # Tab Navigator (6 tabs)
│       ├── _layout.jsx
│       ├── index.jsx             # Tab Meu Dia (resumo + favoritos ao vivo)
│       ├── linhas/               # Tab Linhas (busca + lista + histórico)
│       │   ├── index.jsx
│       │   └── [id].jsx           # Detalhe da linha
│       ├── mapa.jsx              # Tab Mapa (localização + rota via OSRM)
│       ├── favoritos.jsx         # Tab Favoritos
│       ├── notificacoes.jsx      # Tab Notificações / Alertas
│       └── assistencia/          # Tab Assistência
│           ├── index.jsx          # Hub de opções
│           ├── amigos.jsx         # Amigos (requer login)
│           ├── amigos-proximos.jsx
│           ├── encontros.jsx      # Encontros / rolês (requer login)
│           ├── recarga.jsx
│           ├── pontos-recarga.jsx
│           ├── wifi.jsx
│           ├── fale-conosco.jsx
│           ├── configuracoes.jsx
│           └── sobre.jsx
├── src/
│   ├── components/            # Componentes reutilizáveis (inclui ui/)
│   ├── context/                # ThemeContext, AuthContext
│   ├── hooks/                  # Custom hooks (estado reativo)
│   ├── services/                # Lógica de dados, AsyncStorage e API
│   ├── data/                    # Mock JSON (linhas, paradas, horários)
│   ├── styles/                  # Tema, cores, tipografia
│   └── utils/                   # Funções utilitárias puras
├── server/                    # Backend Node.js/Express + Supabase
│                                 (login simplificado e dados de Amigos/FAQ)
├── supabase/                  # Schema SQL do backend
├── assets/                    # Ícones, splash, imagens
└── documentação/              # Wireframes e docs do professor
```

---

## 📊 Status do Projeto

- [x] Ambiente configurado e auditado
- [x] Dependências instaladas (SDK 54)
- [x] Estrutura de pastas criada
- [x] Documentação inicial
- [x] Telas principais implementadas (Linhas, Detalhe da Linha, Mapa, Favoritos, Notificações, Assistência)
- [x] Navegação configurada (Tab Navigator + Stacks aninhados via Expo Router)
- [x] Mock data criado (`linhas.json`, `paradas.json`, `horarios.json`)
- [x] AsyncStorage integrado (favoritos, histórico de buscas, tema, alertas)
- [ ] Polimento visual e testes em dispositivo físico (pendente validação final)
- [x] Funcionalidades extras pós-MVP: Amigos / Amigos Próximos / Encontros com backend próprio (Node.js/Express + Supabase), login opcional
- [x] Pós-Projeto (branch `pos-projeto`): tela Meu Dia, favoritos por categoria, busca por parada, indicador de status do backend, fix de navegação no login

---

## 📋 Requisitos Atendidos

### Obrigatórios (eliminatórios)
- [x] Projeto criado com Expo Go (não bare workflow)
- [x] Mínimo de 3 telas distintas com navegação funcional (5 tabs + stacks + telas de Assistência)
- [x] Uso de useState e useEffect
- [x] Repositório público no GitHub
- [ ] README com descrição, instruções e prints (faltam prints/screenshots)
- [ ] App funcional em dispositivo físico (aguardando validação final em campo)

### Desejáveis (pontuação extra)
- [x] Integração com API pública (Nominatim/OpenStreetMap para geocoding e OSRM para rotas, ver `src/services/mapaService.js`)
- [x] Persistência de dados com AsyncStorage (favoritos, histórico, tema, alertas)
- [x] Tratamento de loading e estados de erro (ex.: `mapa.jsx`, `EmptyState`, permissão de localização negada)
- [x] Componentes reutilizáveis e bem organizados (`src/components/ui/`: Button, Card, Badge, Input, Toast, etc.)
- [x] Responsividade para diferentes tamanhos de tela (layouts em flexbox/SafeAreaView, sem dimensões fixas)
- [ ] Acessibilidade (labels, contraste) — ainda não implementado (`accessibilityLabel`/`accessibilityRole` pendentes)

---

## 🌿 Branches

- `master` — versão estável (Projeto Integrador de 4 dias)
- `pos-projeto` — melhorias do Pós-Projeto (2 noites), integrada via Pull Request

Veja `CONTRIBUTING.md` para como clonar, instalar e contribuir.

---

*CEDTEC Serra · Projeto Integrador React Native + Expo Go · 2025*
*Pós-Projeto — Evolução do App e Publicação no GitHub · 2025*
