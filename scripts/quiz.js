const perguntasQuiz = [
    {
      pergunta: "Qual problema a solução Vaultum busca reduzir?",
      opcoes: [
        "Ataques quânticos contra RSA e ECC",
        "Falta de armazenamento em nuvem",
        "Baixa velocidade de telas digitais",
        "Consumo de energia em celulares",
      ],
      resposta: 0,
    },
    {
      pergunta: "O que significa QKD?",
      opcoes: [
        "Quick Kernel Defense",
        "Quality Key Database",
        "Quantum Key Distribution",
        "Quantum Kernel Delivery",
      ],
      resposta: 2,
    },
    {
      pergunta: "Qual parte da comunicação a QKD protege principalmente?",
      opcoes: [
        "O design dos aplicativos",
        "A distribuição de chaves criptográficas",
        "A velocidade do processador",
        "O armazenamento de imagens",
      ],
      resposta: 1,
    },
    {
      pergunta: "Por que satélites são úteis para QKD em longas distâncias?",
      opcoes: [
        "Eles eliminam toda necessidade de criptografia",
        "Eles substituem todos os datacenters",
        "Eles copiam estados quânticos sem ruído",
        "Parte do trajeto ocorre no espaço, com menos perdas que fibra longa",
      ],
      resposta: 3,
    },
    {
      pergunta:
        "O que ocorre quando alguém tenta medir fótons quânticos indevidamente?",
      opcoes: [
        "A chave fica automaticamente pública",
        "Os estados podem mudar e aumentar a taxa de erro",
        "O satélite muda de órbita",
        "A mensagem é comprimida",
      ],
      resposta: 1,
    },
    {
      pergunta: "Qual algoritmo ameaça criptografia de chave pública como RSA?",
      opcoes: ["Algoritmo de Shor", "Busca binária", "Bubble sort", "Dijkstra"],
      resposta: 0,
    },
    {
      pergunta: "O que significa o risco harvest now, decrypt later?",
      opcoes: [
        "Apagar chaves antigas automaticamente",
        "Criar backups diários em nuvem",
        "Capturar dados hoje para descriptografar no futuro",
        "Trocar senhas a cada login",
      ],
      resposta: 2,
    },
    {
      pergunta:
        "Qual componente ajuda a guardar e rotacionar chaves com segurança física?",
      opcoes: ["HTML", "CSS", "HSM", "GPU"],
      resposta: 2,
    },
    {
      pergunta: "Qual é o papel da criptografia pós-quântica na proposta?",
      opcoes: [
        "Remover todos os satélites da rede",
        "Trocar imagens do site",
        "Proteger autenticação, escala e fallback",
        "Executar apenas cálculos gráficos",
      ],
      resposta: 2,
    },
    {
      pergunta: "Quais organizações são prioridade para a Vaultum?",
      opcoes: [
        "Apenas lojas de jogos",
        "Somente redes sociais pessoais",
        "Exclusivamente escolas de ensino básico",
        "Bancos, governos, defesa e infraestrutura crítica",
      ],
      resposta: 3,
    },
  ];
  
  const formularioQuiz = document.getElementById("formulario-quiz");
  const campoNome = document.getElementById("quiz-nome");
  const areaQuiz = document.getElementById("quiz-jogo");
  const contadorQuiz = document.getElementById("quiz-contador");
  const pontuacaoQuiz = document.getElementById("quiz-pontuacao");
  const elementoPergunta = document.getElementById("quiz-pergunta");
  const elementoOpcoes = document.getElementById("quiz-opcoes");
  const elementoFeedback = document.getElementById("quiz-retorno");
  const botaoProximo = document.getElementById("quiz-proximo");
  
  let nomeUsuario = "";
  let perguntaAtual = 0;
  let pontuacao = 0;
  let respondido = false;
  
  function renderizarPergunta() {
    if (!elementoPergunta || !elementoOpcoes) {
      return;
    }
  
    respondido = false;
    const pergunta = perguntasQuiz[perguntaAtual];
  
    contadorQuiz.textContent = `Pergunta ${perguntaAtual + 1} de ${perguntasQuiz.length}`;
    pontuacaoQuiz.textContent = `${pontuacao} acertos`;
    elementoPergunta.textContent = pergunta.pergunta;
    elementoFeedback.textContent = "";
    botaoProximo.disabled = true;
    botaoProximo.textContent =
      perguntaAtual === perguntasQuiz.length - 1
        ? "Ver resultado"
        : "Próxima pergunta";
    elementoOpcoes.innerHTML = "";
  
    pergunta.opcoes.forEach((opcao, indice) => {
      const botao = document.createElement("button");
      botao.type = "button";
      botao.textContent = opcao;
      botao.addEventListener("click", () => selecionarResposta(indice));
      elementoOpcoes.appendChild(botao);
    });
  }
  
  function selecionarResposta(indiceSelecionado) {
    if (respondido) {
      return;
    }
  
    respondido = true;
    const pergunta = perguntasQuiz[perguntaAtual];
    const botoes = elementoOpcoes.querySelectorAll("button");
    const acertou = indiceSelecionado === pergunta.resposta;
  
    if (acertou) {
      pontuacao++;
      elementoFeedback.textContent =
        "Resposta correta. Essa é a base da segurança proposta.";
    } else {
      elementoFeedback.textContent = `Resposta incorreta. Correta: ${pergunta.opcoes[pergunta.resposta]}.`;
    }
  
    botoes.forEach((botao, indice) => {
      botao.disabled = true;
  
      if (indice === pergunta.resposta) {
        botao.classList.add("correto");
      }
  
      if (indice === indiceSelecionado && !acertou) {
        botao.classList.add("incorreto");
      }
    });
  
    pontuacaoQuiz.textContent = `${pontuacao} acertos`;
    botaoProximo.disabled = false;
  }
  
  function renderizarResultado() {
    const porcentagem = Math.round((pontuacao / perguntasQuiz.length) * 100);
  
    contadorQuiz.textContent = "Resultado final";
    pontuacaoQuiz.textContent = `${pontuacao} de ${perguntasQuiz.length}`;
    elementoPergunta.textContent = `Você acertou ${porcentagem}% do quiz.`;
    elementoOpcoes.innerHTML = "";
    elementoFeedback.textContent =
      porcentagem >= 70
        ? `Parabéns, ${nomeUsuario}! Excelente. Você entendeu os principais riscos e defesas quânticas.`
        : `${nomeUsuario}, revise as seções da página e tente novamente.`;
    botaoProximo.textContent = "Refazer quiz";
    botaoProximo.disabled = false;
  }
  
  botaoProximo?.addEventListener("click", () => {
    if (perguntaAtual === perguntasQuiz.length - 1 && respondido) {
      renderizarResultado();
      perguntaAtual++;
      return;
    }
  
    if (perguntaAtual >= perguntasQuiz.length) {
      perguntaAtual = 0;
      pontuacao = 0;
      renderizarPergunta();
      return;
    }
  
    perguntaAtual++;
    renderizarPergunta();
  });
  
  formularioQuiz?.addEventListener("submit", (evento) => {
    evento.preventDefault();
  
    if (!formularioQuiz.checkValidity()) {
      formularioQuiz.reportValidity();
      return;
    }
  
    nomeUsuario = campoNome.value.trim();
    formularioQuiz.hidden = true;
    areaQuiz.hidden = false;
    renderizarPergunta();
  });
  