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
├── app/                  # Rotas/telas (Expo Router - file-based)
│   ├── _layout.tsx       # Tab Navigator raiz
│   ├── index.tsx         # Home
│   ├── mapa.tsx          # Mapa de paradas
│   ├── favoritos.tsx     # Favoritos salvos
│   ├── notificacoes.tsx  # Alertas
│   └── linhas/           # Stack de linhas
│       ├── index.tsx     # Lista de linhas
│       └── [id].tsx      # Detalhe da linha
├── src/
│   ├── components/       # Componentes reutilizáveis
│   ├── hooks/            # Custom hooks (estado reativo)
│   ├── services/         # Lógica de dados e AsyncStorage
│   ├── data/             # Mock JSON (linhas, paradas, horários)
│   ├── styles/           # Tema, cores, tipografia
│   └── utils/            # Funções utilitárias puras
├── assets/               # Ícones, splash, imagens
└── documentação/         # Wireframes e docs do professor
```

---

## 📊 Status do Projeto

- [x] Ambiente configurado e auditado
- [x] Dependências instaladas (SDK 54)
- [x] Estrutura de pastas criada
- [x] Documentação inicial
- [ ] Telas principais implementadas
- [ ] Navegação configurada
- [ ] Mock data criado
- [ ] AsyncStorage integrado
- [ ] Polimento visual e testes

---

## 📋 Requisitos Atendidos

### Obrigatórios (eliminatórios)
- [x] Projeto criado com Expo Go (não bare workflow)
- [ ] Mínimo de 3 telas distintas com navegação funcional
- [ ] Uso de useState e useEffect
- [x] Repositório público no GitHub
- [ ] README com descrição, instruções e prints
- [ ] App funcional em dispositivo físico

### Desejáveis (pontuação extra)
- [ ] Integração com API pública
- [x] Persistência de dados com AsyncStorage (instalado)
- [ ] Tratamento de loading e estados de erro
- [ ] Componentes reutilizáveis e bem organizados
- [ ] Responsividade para diferentes tamanhos de tela
- [ ] Acessibilidade (labels, contraste)

---

*CEDTEC Serra · Projeto Integrador React Native + Expo Go · 2025*
