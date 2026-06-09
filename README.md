# Valtum · Segurança Quântica via Satélite

Landing page interativa apresentando a solução **Valtum** — uma proposta de infraestrutura de comunicação baseada em **distribuição quântica de chaves (QKD)** via satélite para bancos, governos e instituições críticas. O projeto foi desenvolvido para a **Global Solution Space Connect da FIAP**.

---

## Sobre o projeto

Computadores quânticos ameaçam algoritmos clássicos como RSA e ECC (Algoritmo de Shor). Dados capturados hoje podem ser descriptografados no futuro — o risco conhecido como _harvest now, decrypt later_. A Valtum propõe uma camada de confiança física: satélites em órbita baixa (LEO) transmitem fótons quânticos para estações terrestres, permitindo detectar qualquer tentativa de espionagem na troca de chaves criptográficas.

O site explica o problema, a tecnologia, os objetivos, o público-alvo, os benefícios e a aplicação prática da solução, com recursos visuais e interativos para tornar o conteúdo técnico acessível.

---

## Funcionalidades desenvolvidas

### Seções de conteúdo

| Seção            | Descrição                                                                                                    |
| ---------------- | ------------------------------------------------------------------------------------------------------------ |
| **Hero**         | Apresentação da solução com CTAs para explorar o conteúdo e assistir ao vídeo pitch                          |
| **O Problema**   | Cards sobre riscos quânticos (RSA/ECC, liquidação financeira, comunicações diplomáticas, identidade digital) |
| **Tecnologia**   | Passo a passo interativo das 4 etapas da QKD, com ilustrações que trocam conforme a seleção                  |
| **Objetivos**    | Metas da solução para preparar instituições críticas para a era pós-quântica                                 |
| **Público-alvo** | Perfil das organizações atendidas (bancos centrais, bolsas, governos, infraestrutura crítica)                |
| **Benefícios**   | Vantagens da abordagem híbrida QKD + PQC + HSM                                                               |
| **Aplicação**    | Linha do tempo do fluxo operacional, da janela orbital ao sistema bancário                                   |
| **Quiz**         | 10 perguntas sobre segurança quântica, com feedback imediato e resultado personalizado                       |

### Recursos interativos

- **Satélite 3D com scroll** — modelo `satellite.glb` renderizado com Three.js na seção dedicada; rotação sincronizada ao progresso de scroll da página, com giro ocioso contínuo
- **Terra 3D interativa** — modelo `earth.glb` / `earth-light.glb` na seção Público-alvo; rotação automática com pausa durante arraste do mouse
- **Troca de tema** — três temas visuais (escuro, claro e Drácula) com seletor no header, persistência via `localStorage` e script anti-FOUC
- **Campo de estrelas animado** — fundo espacial com partículas que reagem ao scroll e se adaptam às cores do tema ativo
- **Modal de vídeo pitch** — reprodução do pitch da solução via embed do YouTube, com fechamento por botão, clique no backdrop ou tecla Escape
- **Navegação responsiva** — menu mobile com toggle e links âncora para todas as seções
- **Quiz interativo** — formulário de nome, barra de progresso, pontuação em tempo real, feedback por pergunta e mensagem final com percentual de acertos

### Ilustrações

Quatro imagens geradas para as etapas da tecnologia QKD, armazenadas em `assets/images/etapas/` (`0.png` a `3.png`).

---

## Bibliotecas e tecnologias utilizadas

### Frontend

| Biblioteca / recurso                           | Uso no projeto                                             |
| ---------------------------------------------- | ---------------------------------------------------------- |
| **HTML5, CSS3 e JavaScript**                   | Estrutura, estilos modulares por seção e lógica interativa |
| **Three.js** (local em `assets/libs/threejs/`) | Renderização 3D dos modelos GLB (satélite e Terra)         |
| **Starfield** (`assets/libs/starfield.js`)     | Animação de fundo estrelado com origem vinculada ao scroll |
| **Font Awesome** (Kit CDN)                     | Ícones das seções, header e componentes                    |
| **Google Fonts** — Inter e Space Grotesk       | Tipografia do site                                         |

### Modelos 3D

Os modelos foram baixados do [Sketchfab](https://sketchfab.com/) e exportados no formato GLB para uso com Three.js.

| Arquivo                     | Descrição                                             |
| --------------------------- | ----------------------------------------------------- |
| `assets/3d/satellite.glb`   | Satélite exibido na seção hero com rotação por scroll |
| `assets/3d/earth.glb`       | Globo terrestre (tema escuro e Drácula)               |
| `assets/3d/earth-light.glb` | Variante do globo para o tema claro                   |

### Arquitetura de estilos

- `css/temas.css` — variáveis CSS por tema (`data-tema`)
- CSS modular por seção: `hero.css`, `problema.css`, `tecnologia.css`, `objetivos.css`, `publico-alvo.css`, `beneficios.css`, `aplicacao.css`, `quiz.css`
- `css/styles.css` — estilos globais, header, footer e layout base

### Scripts

| Arquivo                   | Responsabilidade                                                             |
| ------------------------- | ---------------------------------------------------------------------------- |
| `scripts/script.js`       | Starfield, modal de vídeo pitch e utilitários gerais                         |
| `scripts/satelite.js`     | Cena Three.js do satélite com rotação por scroll                             |
| `scripts/publico-alvo.js` | Cena Three.js da Terra com interação por ponteiro e troca de modelo por tema |
| `scripts/tema.js`         | Seletor de temas, persistência e evento `mudatema`                           |
| `scripts/tecnologia.js`   | Troca de etapas e imagens na seção Tecnologia                                |
| `scripts/quiz.js`         | Lógica completa do quiz interativo                                           |

---

## Equipe

<table>
  <tr>
    <td align="center">
      <img src="https://avatars.githubusercontent.com/u/88509491?v=4" width="115" alt="Foto de Henrique Bueno"/><br>
      <sub>
        <b>Henrique Bueno - RM570591</b>
      </sub>
    </td>
    <td align="center">
      <img src="https://avatars.githubusercontent.com/u/163877731?v=4" width="115" alt="Foto de Állex Brandão"/><br>
      <sub>
        <b>Állex Brandão - RM571383</b>
      </sub>
    </td>
    <td align="center">
      <img src="https://avatars.githubusercontent.com/u/53922235?v=4" width="115" alt="Foto de Erick Nathan"/><br>
      <sub>
        <b>Erick Nathan - RM573635</b>
      </sub>
    </td>
    <td align="center">
      <img src="https://avatars.githubusercontent.com/u/132668384?v=4" width="115" alt="Foto de Murilo Gomes"/><br>
      <sub>
        <b>Murilo Gomes - RM570941</b>
      </sub>
    </td>
    <td align="center">
      <img src="https://avatars.githubusercontent.com/u/108024578?v=4" width="115" alt="Foto de Enzo Abreu"/><br>
      <sub>
        <b>Enzo Abreu - RM572995</b>
      </sub>
    </td>
  </tr>
</table>

---

## Estrutura do repositório

```
projeto/
├── index.html              # Página principal
├── css/                    # Estilos (temas + seções)
├── scripts/                # JavaScript (3D, quiz, temas, etc.)
├── assets/
│   ├── 3d/                 # Modelos GLB (satélite, Terra)
│   ├── images/             # Logo e ilustrações das etapas
│   └── libs/               # Three.js, Starfield e addons locais
├── AI.md                   # Registro de uso de IA no projeto
└── README.md
```

---

## Uso de inteligência artificial

O desenvolvimento contou com apoio de ferramentas de IA para rascunhos de conteúdo, geração de imagens, implementação técnica e correções. Todos os textos e imagens passaram por revisão manual da equipe. O registro detalhado de cada interação está documentado em [`AI.md`](./AI.md).

---

## Licença e contexto acadêmico

Projeto acadêmico desenvolvido para a **Global Solution Space Connect da FIAP** - 1º ano - Turma ESPW.

© 2026 · Valtum
