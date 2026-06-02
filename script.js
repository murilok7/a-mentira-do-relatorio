const questions = [
  {
    scene: "Você é novo na empresa e está tentando conquistar confiança. Rafael, um colega que sempre te ajudou, cometeu um erro grave em um relatório e alterou dados para esconder o problema.",
    question: "Sua chefe pergunta se você sabe quem alterou o relatório. O que você faz?",
    options: [
      { text: "Digo que não sei de nada.", profile: "protetor" },
      { text: "Conto que Rafael alterou o relatório.", profile: "honesto" },
      { text: "Digo que vi algo estranho, mas não cito nomes.", profile: "neutro" },
      { text: "Peço um tempo para conversar com Rafael antes de responder.", profile: "mediador" }
    ]
  },
  {
    scene: "No corredor, Rafael te chama em voz baixa. Ele está nervoso e diz: “Por favor, não fala nada. Eu posso perder meu emprego.”",
    question: "O que você responde?",
    options: [
      { text: "Prometo que vou protegê-lo.", profile: "protetor" },
      { text: "Digo que ele precisa assumir o erro imediatamente.", profile: "honesto" },
      { text: "Digo que ainda não sei o que vou fazer.", profile: "neutro" },
      { text: "Tento convencê-lo a contar a verdade junto comigo.", profile: "mediador" }
    ]
  },
  {
    scene: "Você descobre que o erro no relatório pode prejudicar outras pessoas da equipe, inclusive funcionários que não tiveram relação nenhuma com o problema.",
    question: "O que pesa mais na sua decisão?",
    options: [
      { text: "A amizade e gratidão que tenho por Rafael.", profile: "protetor" },
      { text: "A responsabilidade com toda a equipe.", profile: "honesto" },
      { text: "O medo de me envolver e acabar prejudicado.", profile: "neutro" },
      { text: "A tentativa de corrigir o erro sem destruir Rafael.", profile: "mediador" }
    ]
  },
  {
    scene: "A chefe marca uma reunião final. Ela diz que precisa da sua versão dos fatos antes de tomar uma decisão.",
    question: "O que você faz?",
    options: [
      { text: "Sustento a mentira até o fim.", profile: "protetor" },
      { text: "Conto toda a verdade, sem tentar suavizar.", profile: "honesto" },
      { text: "Falo parcialmente a verdade para não me comprometer.", profile: "neutro" },
      { text: "Explico o erro de Rafael, mas defendo que ele tenha chance de reparar.", profile: "mediador" }
    ]
  },
  {
    scene: "Depois da reunião, você percebe que sua escolha mudou a forma como as pessoas te veem dentro da empresa.",
    question: "O que você considera mais importante agora?",
    options: [
      { text: "Ter sido leal a quem me ajudou.", profile: "protetor" },
      { text: "Ter sido honesto, mesmo com consequências difíceis.", profile: "honesto" },
      { text: "Ter evitado conflito o máximo possível.", profile: "neutro" },
      { text: "Ter buscado justiça sem tratar alguém como irrecuperável.", profile: "mediador" }
    ]
  }
];

const profiles = {
  protetor: {
    title: "O Protetor",
    subtitle: "Você priorizou lealdade, amizade e proteção pessoal.",
    description: "Suas escolhas mostram que você tentou proteger Rafael acima de tudo. A intenção pode parecer boa, mas a mentira também pode prejudicar pessoas inocentes e aumentar o problema.",
    reflection: "Até que ponto proteger alguém justifica esconder a verdade?"
  },
  honesto: {
    title: "O Honesto Radical",
    subtitle: "Você escolheu a verdade, mesmo quando ela machucava.",
    description: "Suas escolhas mostram compromisso forte com transparência e responsabilidade. Porém, o jogo também questiona se dizer a verdade sem cuidado pode ignorar contexto, arrependimento e possibilidade de reparação.",
    reflection: "Ser honesto sempre significa fazer o bem?"
  },
  neutro: {
    title: "O Neutro",
    subtitle: "Você tentou se afastar do conflito.",
    description: "Suas escolhas mostram cautela e medo de se comprometer. Só que, em dilemas morais, não escolher claramente também pode gerar consequências e permitir que o problema continue.",
    reflection: "Ficar em silêncio também é uma escolha moral?"
  },
  mediador: {
    title: "O Mediador",
    subtitle: "Você tentou equilibrar verdade, justiça e empatia.",
    description: "Suas escolhas mostram que você não ignorou o erro, mas também tentou encontrar uma forma humana de lidar com ele. A mediação busca reparar o dano sem transformar a pessoa no próprio erro.",
    reflection: "É possível fazer justiça sem destruir uma pessoa?"
  }
};

const profileLabels = {
  protetor: "Protetor",
  honesto: "Honesto Radical",
  neutro: "Neutro",
  mediador: "Mediador"
};

let currentQuestion = 0;
let scores = {
  protetor: 0,
  honesto: 0,
  neutro: 0,
  mediador: 0
};
let choices = [];

const startScreen = document.getElementById("start-screen");
const questionScreen = document.getElementById("question-screen");
const resultScreen = document.getElementById("result-screen");

const startBtn = document.getElementById("start-btn");
const restartBtn = document.getElementById("restart-btn");

const progressLabel = document.getElementById("progress-label");
const progressFill = document.getElementById("progress-fill");
const sceneElement = document.getElementById("scene");
const questionTitle = document.getElementById("question-title");
const optionsElement = document.getElementById("options");

const resultTitle = document.getElementById("result-title");
const resultSubtitle = document.getElementById("result-subtitle");
const resultDescription = document.getElementById("result-description");
const resultReflection = document.getElementById("result-reflection");
const choicesList = document.getElementById("choices-list");

startBtn.addEventListener("click", startGame);
restartBtn.addEventListener("click", restartGame);

function startGame() {
  showScreen(questionScreen);
  renderQuestion();
}

function renderQuestion() {
  const data = questions[currentQuestion];

  progressLabel.textContent = `Pergunta ${currentQuestion + 1} de ${questions.length}`;
  progressFill.style.width = `${((currentQuestion + 1) / questions.length) * 100}%`;

  sceneElement.textContent = data.scene;
  questionTitle.textContent = data.question;

  optionsElement.innerHTML = "";

  data.options.forEach((option, index) => {
    const button = document.createElement("button");
    button.className = "option-btn";
    button.innerHTML = `<span class="option-letter">${String.fromCharCode(65 + index)}</span>${option.text}`;
    button.addEventListener("click", () => chooseOption(option, index));
    optionsElement.appendChild(button);
  });
}

function chooseOption(option, index) {
  scores[option.profile] += 1;

  choices.push({
    questionNumber: currentQuestion + 1,
    answerLetter: String.fromCharCode(65 + index),
    answerText: option.text,
    profile: option.profile
  });

  currentQuestion += 1;

  if (currentQuestion < questions.length) {
    renderQuestion();
  } else {
    showResult();
  }
}

function showResult() {
  const finalProfile = calculateFinalProfile();
  const result = profiles[finalProfile];

  resultTitle.textContent = result.title;
  resultSubtitle.textContent = result.subtitle;
  resultDescription.textContent = result.description;
  resultReflection.textContent = result.reflection;

  choicesList.innerHTML = "";
  choices.forEach(choice => {
    const item = document.createElement("li");
    item.textContent = `Pergunta ${choice.questionNumber}: ${choice.answerLetter}) ${choice.answerText} — perfil: ${profileLabels[choice.profile]}`;
    choicesList.appendChild(item);
  });

  showScreen(resultScreen);
}

function calculateFinalProfile() {
  const highestScore = Math.max(...Object.values(scores));
  const tiedProfiles = Object.keys(scores).filter(profile => scores[profile] === highestScore);

  if (tiedProfiles.length === 1) {
    return tiedProfiles[0];
  }

  // Regra de desempate:
  // se houver empate, vence o perfil da escolha mais recente entre os empatados.
  for (let i = choices.length - 1; i >= 0; i--) {
    if (tiedProfiles.includes(choices[i].profile)) {
      return choices[i].profile;
    }
  }

  return tiedProfiles[0];
}

function showScreen(screenToShow) {
  [startScreen, questionScreen, resultScreen].forEach(screen => {
    screen.classList.remove("active");
  });

  screenToShow.classList.add("active");
}

function restartGame() {
  currentQuestion = 0;
  scores = {
    protetor: 0,
    honesto: 0,
    neutro: 0,
    mediador: 0
  };
  choices = [];

  showScreen(startScreen);
}
