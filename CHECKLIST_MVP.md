# Checklist MVP — PontualBus

Referência rápida para garantir que todos os requisitos do professor sejam atendidos antes da apresentação.

---

## Requisitos Obrigatórios (eliminatórios)

Falha em qualquer item = **eliminação da avaliação**.

| # | Requisito | Status | Onde verificar |
|---|---|---|---|
| 1 | Projeto criado com **Expo Go** (não bare workflow) | ✅ Feito | `app.json` → sem `expo.android.package` + `expo.ios.bundleIdentifier` custom |
| 2 | **Mínimo 3 telas distintas** com navegação funcional | ⬜ Pendente | Home + Mapa + Favoritos + Linhas (4 tabs) |
| 3 | Uso de **useState** | ⬜ Pendente | Em todos os hooks customizados |
| 4 | Uso de **useEffect** | ⬜ Pendente | Carregamento de dados e AsyncStorage |
| 5 | **Repositório público no GitHub** com histórico de commits | ⬜ Pendente | 1 commit por dia mínimo |
| 6 | **README.md** com descrição, instruções de instalação e prints | ⬜ Pendente | README.md (base criada, faltam prints) |
| 7 | App **testado e funcional** em dispositivo físico ou emulador | ⬜ Pendente | Expo Go SDK 54 — celular do João/Saymon/Nilton |

---

## Requisitos Desejáveis (pontuação extra)

| # | Requisito | Status | Implementação Planejada |
|---|---|---|---|
| 1 | **Integração com API pública** externa (dados reais) | ⬜ Pós-MVP | API GVBus / ViaCEP como fallback |
| 2 | **Persistência de dados com AsyncStorage** | ⬜ Dia 3 | Favoritos + última busca |
| 3 | **Tratamento de loading** com feedback visual | ⬜ Dia 3 | LoadingSpinner em todas as telas |
| 4 | **Tratamento de erro** com feedback visual | ⬜ Dia 3 | ErrorState component |
| 5 | **Componentes reutilizáveis** e código bem organizado | ⬜ Dia 2 | src/components/ |
| 6 | **Responsividade** para diferentes tamanhos de tela | ⬜ Dia 2/4 | Flexbox + Dimensions API |
| 7 | **Acessibilidade**: rótulos para leitores de tela, contraste | ⬜ Dia 4 | accessibilityLabel, contraste 4.5:1 |

---

## Critérios de Avaliação (rubrica completa)

| # | Critério | Peso | Status | Notas |
|---|---|---|---|---|
| 1 | **Funcionalidade** — executa sem erros, entrega o prometido | 25% | ⬜ | Foco no Dia 4 |
| 2 | **Qualidade técnica** — organização, componentes, hooks | 20% | ⬜ | Estrutura já preparada |
| 3 | **Impacto social** — problema real, clareza da solução | 15% | ✅ | Mobilidade urbana GV |
| 4 | **Interface e UX** — design coerente, usável, responsivo | 15% | ⬜ | Wireframe aprovado |
| 5 | **Apresentação** — clareza, domínio técnico, demo ao vivo | 15% | ⬜ | Roteiro no ROADMAP.md |
| 6 | **Documentação** — README completo, commits descritivos | 10% | ⬜ | README base criado |

---

## Checklist de Commits (padrão Git)

Mínimo de **1 commit por dia** com mensagens descritivas:

```
Dia 1: "feat: estrutura inicial, dependências e documentação de arquitetura"
Dia 2: "feat: telas principais com navegação e mock data"
Dia 3: "feat: AsyncStorage, hooks de dados e tratamento de erros"
Dia 4: "fix: bugs + polish visual + acessibilidade"
```

---

## Checklist de Entregáveis Finais (Dia 4)

| Entregável | Como entregar | Status |
|---|---|---|
| Código-fonte no GitHub | Link do repositório público ao professor | ⬜ |
| README.md documentado | Dentro do repositório GitHub | ⬜ |
| Slides de apresentação | PDF por e-mail ou Google Drive | ⬜ |
| Demo ao vivo (8 min) | Celular com Expo Go rodando ao vivo | ⬜ |
| APK de demonstração (opcional) | GitHub Releases ou link no README | ⬜ |

---

## Verificação Rápida — Antes de Apresentar

- [ ] App abre sem crash no Expo Go
- [ ] Todas as 4 tabs funcionam (Home, Mapa, Favoritos, Notificações)
- [ ] Navegar para detalhe de uma linha funciona
- [ ] Favoritar uma linha salva e persiste (fechar e reabrir o app)
- [ ] Busca na tela Home filtra linhas corretamente
- [ ] Mapa carrega sem erro
- [ ] README tem prints atuais do app
- [ ] GitHub tem commits dos 4 dias
- [ ] Slides preparados
