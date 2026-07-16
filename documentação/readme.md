Plano de Implementação: PontualBus (Clean Architecture & Design System)
Este plano descreve o passo a passo para transformar o PontualBus num aplicativo de nível profissional (Sênior), mantendo a simplicidade e utilizando exclusivamente Mock Data e AsyncStorage conforme solicitado. O desenvolvimento será feito em etapas, com revisão e refatoração ao final de cada fase.

1. Fundação e Design System (Etapa 1)
O objetivo aqui é estabelecer os tijolos que construirão todo o aplicativo, impedindo estilos inline repetidos e mantendo consistência visual total.

Atualização do src/styles/theme.js: Refinar a paleta de cores, tipografia (tamanhos padronizados) e sombras/bordas.
Criação da Biblioteca de Componentes (src/components/ui/):
Typography.jsx (Substitui <Text> puro para forçar fontes do tema)
Button.jsx (Primário, Secundário, Outline, Ghost)
Card.jsx e Surface.jsx (Fundos brancos com sombras padronizadas)
Header.jsx (Cabeçalho de página com botão de voltar opcional)
SearchBar.jsx (Input de busca com ícone de lupa e ação de limpar)
Input.jsx (Campos de texto genéricos)
Badge.jsx / Chip.jsx (Tags para horários e status)
Divider.jsx (Linha separadora sutil)
LoadingState.jsx e EmptyState.jsx (Para feedback visual padrão)
FloatingActionButton.jsx (Para o mapa ou ações principais)
BottomNavigation.jsx (Refatorar a tab bar atual do Expo Router)
2. Dados Locais e Serviços (Etapa 2)
Não usaremos APIs, mas o acesso aos dados será feito de forma tão limpa que parece consumir uma API real.

Mock Data (src/data/):
linhas.json (Catálogo completo de linhas)
paradas.json (Coordenadas fictícias)
Serviços de Storage (src/services/storage.js):
Abstração em cima do AsyncStorage.
Hooks Reutilizáveis (src/hooks/):
useLinhas(): Lógica de filtragem, busca e ordenação das linhas.
useFavoritos(): Persistência de favoritos no AsyncStorage.
useHistorico(): Persistência das últimas buscas realizadas.
useTheme(): Alternância entre modo Claro/Escuro localmente.
3. Refatoração das Telas Existentes (Etapa 3)
Aplicaremos os novos componentes às telas que já existem, melhorando a UX e UI drasticamente, limpando código e removendo lógicas da UI.

WelcomeScreen (app/index.jsx): Deixar o onboarding minimalista e direto.
Home / Lista de Linhas (app/(tabs)/linhas/index.jsx):
Inserir SearchBar.
Exibir bloco de "Buscas Recentes" se o input estiver vazio.
Lista otimizada com separação de responsabilidades (usando o Card).
Favoritos (app/(tabs)/favoritos.jsx):
Adicionar EmptyState bonito.
Exibição em lista utilizando os componentes padronizados.
Mapa (app/(tabs)/mapa.jsx):
FloatingActionButton para centralizar.
Modal simplificado ao tocar numa parada (mockado).
4. Implementação da Tela "Detalhes da Linha" (Etapa 4)
app/linhas/[id].jsx:
Cabeçalho dinâmico com a cor ou número da linha.
Botão de favoritar no Header.
Timeline elegante mostrando os próximos horários.
Alternador de dias (Dias Úteis, Sáb, Dom).
Feedback visual (Toast) ao favoritar ou copiar um horário.
5. Implementação do Menu "Mais/Assistência" e Telas Faltantes (Etapa 5)
Agruparemos as telas secundárias em um menu de navegação claro e limpo.

Tela de Menu (Assistência): Um layout de lista de configurações (estilo iOS Settings) para navegar nas opções abaixo.
app/mais/recarga.jsx: Fluxo simulado de recarga (sem PIX real, apenas UI de seleção de valor e tela de sucesso).
app/mais/pontos-recarga.jsx: Lista de pontos de recarga em formato de card limpo.
app/mais/wifi.jsx: Tela simples sobre como conectar ao Wi-Fi a bordo (UX limpa e informativa).
app/mais/configuracoes.jsx: Toggle de Modo Escuro e Limpar Histórico/Favoritos (chamando os hooks respectivos).
app/mais/sobre.jsx: FAQ e versão do aplicativo.
Verificação e Qualidade
Cada etapa será implementada de maneira atômica.
Nenhuma lógica pesada será colocada nos arquivos JSX das páginas (elas apenas chamarão os Hooks).
Todas as cores/espaçamentos virão do theme.js.
Questões em Aberto
Expo Router vs Pastas: Você prefere manter as telas secundárias soltas (ex: app/recarga.jsx) ou organizadas dentro de uma rota aninhada (ex: app/assistencia/recarga.jsx utilizando um stack navigation próprio para essa tab)? A segunda opção deixa o app muito mais organizado.
Se aprovado o plano, iniciarei imediatamente a Etapa 1 criando/atualizando o Design System.