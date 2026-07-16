# 🚌 PontualBus

Aplicativo mobile de mobilidade urbana desenvolvido como **Projeto Integrador** do Curso Técnico em Desenvolvimento de Sistemas — CEDTEC Serra 2025.

O PontualBus permite consultar linhas de ônibus, horários, paradas e salvar favoritos, inspirado no sistema de transporte público da Grande Vitória (ES).

---

## 👥 Equipe

| Integrante | Papel |
|---|---|
| João Victor | Documentação & Gestão de Produto |
| Saymon | UX/UI & Componentes Visuais |
| Nilton | QA & Testes |

---

## 📱 Telas do Aplicativo

| Tela | Descrição |
|---|---|
| Home | Busca rápida e destaques de linhas |
| Mapa | Visualização de paradas e rotas no mapa |
| Linhas | Listagem e busca de todas as linhas |
| Detalhe da Linha | Horários, paradas e trajeto de uma linha |
| Favoritos | Linhas e paradas salvas pelo usuário |
| Notificações | Alertas configurados de chegada de ônibus |
| Assistência | Hub de suporte: Recarga, Pontos de recarga, Wi-Fi a bordo, Amigos / Amigos Próximos, Encontros, Fale conosco, Configurações e Sobre (Amigos/Encontros exigem login) |

---

## 🛠️ Tecnologias

| Tecnologia | Versão | Uso |
|---|---|---|
| React Native | 0.81.5 | Framework mobile |
| Expo SDK | 54.0.x | Plataforma de desenvolvimento |
| Expo Router | 6.0.x | Navegação file-based |
| react-native-maps | 1.20.1 | Mapa interativo |
| expo-location | ~19.0.x | GPS e localização |
| expo-notifications | ~0.32.x | Notificações locais |
| AsyncStorage | latest SDK 54 | Persistência local |

---

## 🚀 Como Rodar

### Pré-requisitos
- Node.js 18+
- App **Expo Go** instalado no celular (Client 54.0.8 / SDK 54)

### Instalação

```bash
# Clone o repositório
git clone https://github.com/[usuario]/pontualbus.git
cd pontualbus

# Instale as dependências
npm install

# Inicie o servidor de desenvolvimento
npx expo start
```

### Rodando no celular
1. Abra o Expo Go no celular
2. Escaneie o QR Code exibido no terminal
3. O app será carregado automaticamente

---

## 📂 Estrutura do Projeto

```
pontualbus/
├── app/                       # Rotas/telas (Expo Router - file-based, JSX)
│   ├── _layout.jsx             # Stack raiz (Theme + Auth providers)
│   ├── index.jsx               # Boas-vindas (entrada do app)
│   ├── login.jsx                # Login simplificado (opcional)
│   └── (tabs)/                  # Tab Navigator (5 tabs)
│       ├── _layout.jsx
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

*CEDTEC Serra · Projeto Integrador React Native + Expo Go · 2025*
