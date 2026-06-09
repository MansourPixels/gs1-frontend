# Uso de Inteligência Artificial no Projeto Valtum

Este documento registra como a inteligência artificial foi utilizada no desenvolvimento do site **Valtum · Segurança Quântica via Satélite**, descrevendo cada interação relevante com:

- o que foi solicitado à IA;
- o que a IA retornou;
- o que foi alterado ou rejeitado, e o motivo.

As ferramentas utilizadas incluíram **assistentes de texto** (Claude) para rascunhos de conteúdo, **geradores de imagem** (Gemini) para ilustrações do passo a passo, e o **agente de código do Cursor** para implementação técnica, correções e melhorias.

> **Importante:** todos os **conteúdos textuais** e **imagens** gerados por IA passaram por **revisão e edição manual** da equipe antes de entrarem no site. Ajustamos tom, precisão técnica, concisão (conforme requisitos do projeto) e identidade visual.

---

## 1. Geração de conteúdos textuais

### Interação 1.1 — Rascunho das seções do site

| Campo                      | Descrição                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| -------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Solicitação**            | Gerar textos curtos para as seções do site sobre satélites quânticos, cobrindo Problema, Tecnologia, Objetivos, Público-alvo, Benefícios, Aplicação e Quiz.                                                                                                                                                                                                                                                                                                                                                   |
| **Retorno da IA**          | Parágrafos introdutórios, títulos (`h2`/`h3`), cards com ícones e descrições para cada seção; 10 perguntas de quiz com alternativas e gabarito; linguagem técnica sobre QKD, PQC, HSM, Algoritmo de Shor e risco _harvest now, decrypt later_.                                                                                                                                                                                                                                                                |
| **Alterações / rejeições** | **Aceito com edição:** textos foram encurtados para respeitar o limite de parágrafos por seção. Termos em inglês mantidos quando são padrão do domínio (QKD, PQC, HSM). **Rejeitado:** trechos genéricos ou repetitivos entre seções — reescritos manualmente para dar foco específico a cada bloco (ex.: Benefícios enfatiza defesa em profundidade; Aplicação descreve o fluxo operacional). **Rejeitado:** alternativas do quiz sempre na primeira posição — redistribuídas para evitar padrão previsível. |

---

## 2. Geração das imagens do passo a passo

As ilustrações ficam em `assets/images/etapas/` (`0.png` a `3.png`) e são exibidas na seção **Tecnologia**, trocando conforme o usuário seleciona cada etapa.

### Interação 2.1 — Imagem da Etapa 01: Emissão de Fótons

| Campo                      | Descrição                                                                                                                                                                                |
| -------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Solicitação**            | Gerar ilustração de um satélite em órbita baixa transmitindo feixes de luz/fótons quânticos em direção a uma estação terrestre, estilo futurista e coerente com o tema espacial do site. |
| **Retorno da IA**          | Imagem com satélite, feixes luminosos e antena em solo; paleta azul/ciano.                                                                                                               |
| **Alterações / rejeições** | **Aceito com edição:** ajuste de contraste e recorte para encaixar no layout lateral. **Rejeitado:** elementos de texto embutidos na imagem (labels ilegíveis) — removidos manualmente.  |

### Interação 2.2 — Imagem da Etapa 02: Detecção de Espionagem

| Campo                      | Descrição                                                                                                                                                                            |
| -------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **Solicitação**            | Ilustrar um interceptor tentando capturar fótons, com indicação visual de que a medição perturba o estado quântico.                                                                  |
| **Retorno da IA**          | Cena com ator mal-intencionado, fótons e alerta visual de interferência.                                                                                                             |
| **Alterações / rejeições** | **Alterado:** simplificação da cena para não poluir visualmente o card. **Rejeitado:** representações estilo "hackers de filmes" — substituídas por abordagem mais técnica e sóbria. |

### Interação 2.3 — Imagem da Etapa 03: Pós-processamento Quântico

| Campo                      | Descrição                                                                                                                                                                                     |
| -------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Solicitação**            | Representar o refinamento da chave quântica (correção de erros e amplificação de privacidade) em um fluxo de dados seguro.                                                                    |
| **Retorno da IA**          | Diagrama estilizado com fluxo de bits/chaves e ícones de processamento.                                                                                                                       |
| **Alterações / rejeições** | **Aceito com edição:** cores alinhadas à paleta do site (`--primary`, `--secondary`). **Rejeitado:** excesso de ícones genéricos de "cadeado" — reduzidos para manter foco no fluxo quântico. |

### Interação 2.4 — Imagem da Etapa 04: Camada Híbrida PQC + HSM

| Campo                      | Descrição                                                                                                                                                                                                |
| -------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Solicitação**            | Ilustrar a integração entre criptografia pós-quântica, módulos HSM e serviços bancários/governamentais.                                                                                                  |
| **Retorno da IA**          | Composição com servidor/HSM, camadas de segurança e conexões institucionais.                                                                                                                             |
| **Alterações / rejeições** | **Aceito com edição:** retoque de brilho para legibilidade no tema escuro. **Alterado:** no tema claro, aplicado `mix-blend-mode: normal` via CSS para evitar que a imagem desapareça sobre fundo claro. |

---

## 3. Correção de bugs e melhorias nos modelos 3D

A base dos modelos 3D (`satellite.glb`, `earth.glb`, `earth-light.glb`) foi construída seguindo **documentação do Three.js** e **tutoriais no YouTube**. A IA entrou principalmente para corrigir problemas, refinar comportamento e integrar os modelos ao layout do site.

### Interação 3.1 — Satélite com rotação por scroll

| Campo                      | Descrição                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| -------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Solicitação**            | Exibir `satellite.glb` com Three.js, visível ao abrir a página, girando conforme o scroll.                                                                                                                                                                                                                                                                                                                                                  |
| **Retorno da IA**          | Cena Three.js com canvas **fixo em tela cheia** (`position: fixed`), modelo centralizado com deslocamento à direita no desktop, rotação mapeada ao progresso total da página e giro ocioso contínuo.                                                                                                                                                                                                                                        |
| **Alterações / rejeições** | **Rejeitado:** canvas em tela cheia — o satélite aparecia sobre toda a página, não apenas na seção desejada. **Implementado manualmente com apoio da IA:** canvas restrito à seção `#satelite`, dimensionado pelo container, rotação calculada pelo progresso da seção na viewport. **Corrigido:** conflito entre giro ocioso e interpolação (lerp) do scroll — unificados em um único alvo de rotação (`scrollRotationY + idleRotationY`). |

### Interação 3.2 — Modelo 3D da Terra na seção Público-alvo

| Campo                      | Descrição                                                                                                                                                                                                                                                                                                                     |
| -------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Solicitação**            | Adicionar `earth.glb` à esquerda da seção Público-alvo, interativo com o mouse (arrastar para girar).                                                                                                                                                                                                                         |
| **Retorno da IA**          | Script `publico-alvo.js` com GLTFLoader, arraste via eventos de ponteiro (`pointerdown`/`move`/`up`), layout em duas colunas e limite de inclinação vertical.                                                                                                                                                                 |
| **Alterações / rejeições** | **Aceito:** interação por arraste. **Solicitado depois:** rotação automática contínua — implementada com `Clock`, pausando durante o arraste. **Alterado depois:** legibilidade da Terra no tema claro passou a ser resolvida com o modelo `earth-light.glb` (ver Interação 3.3), em vez de ajustes adicionais de iluminação. |

### Interação 3.3 — Troca do modelo da Terra no tema claro

| Campo                      | Descrição                                                                                                                                                                                                                                            |
| -------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Solicitação**            | Quando o tema for **claro**, usar `earth-light.glb` em vez de `earth.glb`.                                                                                                                                                                           |
| **Retorno da IA**          | Carregamento dinâmico por tema (`earth-light.glb` no tema claro, `earth.glb` nos demais), descarte correto de geometrias/materiais ao trocar, evento `mudatema` disparado por `tema.js`, preservação da rotação e do arraste durante a substituição. |
| **Alterações / rejeições** | **Aceito** integralmente. **Adicionado pela equipe:** escala diferenciada do globo no tema claro (`3.4`) e nos demais temas (`4`), para compensar diferenças visuais entre os modelos GLB.                                                           |

### Interação 3.4 — Ajustes gerais da base Three.js

| Campo                      | Descrição                                                                                                                                                                                                                                                                                                  |
| -------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Solicitação**            | Resolver problemas comuns da implementação inicial (escala, centralização, CORS com módulos ES, importmap).                                                                                                                                                                                                |
| **Retorno da IA**          | Normalização de escala via `Box3`, centralização com `getCenter`, `importmap` local apontando para `assets/libs/threejs/`, `outputColorSpace: SRGBColorSpace`, limite de `devicePixelRatio` em 2.                                                                                                          |
| **Alterações / rejeições** | **Aceito:** padrões de carregamento e responsividade. **Alterado:** Three.js migrado de CDN para arquivos locais no repositório, garantindo funcionamento offline e em avaliação. **Rejeitado:** dependência de `OrbitControls` — optamos por controle manual de ponteiro, mais leve e alinhado ao design. |

---

## 4. Implementação da troca de tema (claro, escuro e dracula)

### Interação 4.1 — Feature principal de temas

| Campo                      | Descrição                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| -------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Solicitação**            | Implementar troca entre três temas: **escuro** (padrão), **claro** e **Drácula**, com seletor no header e persistência da escolha.                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| **Retorno da IA**          | Arquivo `css/temas.css` com variáveis CSS por `[data-tema]`, script `scripts/tema.js` com `localStorage` (`vaultum-tema`), seletor com três botões visíveis (sol/lua/fantasma) no header, script inline anti-FOUC no `<head>`, migração de cores fixas nos CSS existentes para variáveis de tema, sincronização do fundo de estrelas (`Starfield`) com as cores do tema ativo, estilos do seletor e do FAB do quiz consolidados em `temas.css`.                                                                                                                                                      |
| **Alterações / rejeições** | **Aceito:** arquitetura de variáveis CSS e persistência. **Alterado:** logo invertida no tema claro (`filter: invert(1)`) para manter contraste. **Alterado:** CTAs primários no tema claro usam `--cta-text-on-primary: #ffffff` para legibilidade sobre o gradiente. **Alterado:** nomenclatura padronizada em português — temas `claro`/`escuro`/`dracula`, atributo `data-tema`, evento `mudatema`, classes como `conteudo`, `grid-cartoes`, `campo-estrelas`, `header-direita` (ver seção 5). **Alterado:** botão de quiz removido do header e reposicionado como FAB fixo (ver Interação 4.4). |

### Interação 4.2 — Paleta Drácula

| Campo                      | Descrição                                                                                                                      |
| -------------------------- | ------------------------------------------------------------------------------------------------------------------------------ |
| **Solicitação**            | Terceiro tema baseado na paleta oficial Drácula.                                                                               |
| **Retorno da IA**          | Cores `#282a36` (fundo), `#8be9fd` (primária), `#bd93f9` (secundária), `#ff79c6` (terciária/destaque no botão ativo).          |
| **Alterações / rejeições** | **Aceito** sem mudanças significativas. Gradiente de fundo e estrelas ajustados manualmente para harmonia com os demais temas. |

### Interação 4.3 — Integração do tema com outros componentes

| Campo                      | Descrição                                                                                                                                                                                                                                                                                             |
| -------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Solicitação**            | Garantir que todas as seções respondam ao tema, incluindo 3D, imagens e modal de vídeo.                                                                                                                                                                                                               |
| **Retorno da IA**          | Substituição de valores hardcoded (`#22d3ee66`, `rgba(5,6,13,0.55)`, etc.) por tokens de tema (`--border`, `--overlay-background`, `--focus-border`, `--badge-background`, `--glow-color`, etc.) em `hero.css`, `quiz.css`, `tecnologia.css`, `beneficios.css`, `aplicacao.css` e `publico-alvo.css`. |
| **Alterações / rejeições** | **Aceito:** migração para variáveis. **Alterado:** modal de vídeo pitch ajustado manualmente (animação de abertura, opacidade do backdrop, remoção de padding interno) após implementação inicial do tema.                                                                                            |

### Interação 4.4 — Seletor de tema visível e Quiz como FAB

| Campo                      | Descrição                                                                                                                                                                                                                                                                                                                                      |
| -------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Solicitação**            | Exibir as três opções de tema simultaneamente para escolha direta; mover o atalho do Quiz do header para um botão flutuante (FAB) no canto inferior direito.                                                                                                                                                                                   |
| **Retorno da IA**          | Grupo `.tema-seletor` com três botões `.tema-opcao` (`data-novotema`: claro, escuro, dracula), estado ativo com gradiente e `aria-pressed`; link `.fab-quiz` fixo com ícone de questionário, levando à âncora `#quiz`.                                                                                                                         |
| **Alterações / rejeições** | **Aceito** integralmente. **Alterado:** layout do header reorganizado em `.header-direita` (nav + seletor de tema + menu mobile). **Alterado:** seletor de ciclo único (primeira versão) descartado em favor dos três botões sempre visíveis. **Rejeitado:** manter o Quiz como CTA no nav — conflitava com o seletor de tema no mesmo espaço. |

---

## 5. Navegação e indicadores de seção ativa

### Interação 5.1 — Indicador da seção visível no header

| Campo                      | Descrição                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| -------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Solicitação**            | Adicionar um informativo nos links do header que indique qual seção o usuário está visualizando na tela, atualizando conforme o scroll da página.                                                                                                                                                                                                                                                                                                                           |
| **Retorno da IA**          | Scroll spy em `scripts/script.js` (`iniciarIndicadorSecaoNav`) que monitora a posição das seções e marca o link correspondente com a classe `ativo`; estilos em `css/styles.css` com destaque de cor (`--text-title`) e barra inferior em gradiente (`--primary` → `--secondary`); mapeamento de seções sem link no menu (`#satelite` → Início, `#quiz` → Aplicação). |
| **Alterações / rejeições** | **Aceito:** lógica de scroll spy e estilo visual do indicador. |

---

## Resumo

| Área         | Ferramenta principal                | Resultado no projeto                                                        |
| ------------ | ----------------------------------- | --------------------------------------------------------------------------- |
| Textos       | Assistente de texto + Cursor        | Seções, cards, etapas e quiz revisados pela equipe                          |
| Imagens      | Gerador de imagem                   | 4 ilustrações em `assets/images/etapas/`, editadas manualmente              |
| Modelos 3D   | Cursor + tutoriais YouTube/Three.js | Satélite com scroll, Terra interativa, troca de GLB por tema                |
| Temas        | Cursor                              | Seletor com 3 opções visíveis, FAB do quiz, persistência via `localStorage` |
| Navegação    | Cursor                              | Indicador de seção ativa no header com scroll spy e destaque visual         |
| Nomenclatura | Cursor                              | HTML/CSS/JS padronizados em português; `satelite.js` traduzido              |

A IA acelerou rascunhos e implementação, mas **decisões de produto, revisão editorial, curadoria visual e validação técnica** permaneceram sob responsabilidade do grupo.
