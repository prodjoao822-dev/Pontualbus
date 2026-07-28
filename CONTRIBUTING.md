# Contribuindo com o PontualBus

## Como clonar, instalar e rodar

```bash
git clone https://github.com/CedtecProjeto/PontualBus.git
cd PontualBus
npm install
npx expo start
```

Abra o app **Expo Go** no celular e escaneie o QR Code exibido no terminal.

Precisa testar login, Amigos ou Encontros? Suba também o backend — veja `server/README.md`.

## Fluxo de branches

- `master` — sempre estável, é o que vale para avaliação.
- `pos-projeto` — branch de trabalho das melhorias do Pós-Projeto; integrada em `master` via Pull Request.
- Para novas mudanças, crie uma branch a partir de `master` (ex.: `feat/nome-da-feature`) e abra um Pull Request.

## Padrão de commits

| Prefixo | Quando usar | Exemplo |
|---|---|---|
| `feat:` | Nova funcionalidade | `feat: tela de onboarding` |
| `fix:` | Correção de bug | `fix: crash ao abrir lista vazia` |
| `refactor:` | Melhoria de código sem mudar comportamento | `refactor: organização de pastas` |
| `docs:` | Alterações apenas na documentação | `docs: README com prints e instruções` |
| `style:` | Ajustes de visual sem lógica | `style: cor do botão principal` |
| `chore:` | Configuração, dependências, build | `chore: atualiza dependências` |

## Antes de commitar

- Rode o app no celular (Expo Go) e confira se não há regressões.
- Não commite `node_modules/`, `.expo/`, `.env` ou pastas geradas (`android/`, `ios/`, `dist/`) — já cobertos pelo `.gitignore`.
- Prefira commits pequenos e separados por assunto em vez de um único commit gigante.
