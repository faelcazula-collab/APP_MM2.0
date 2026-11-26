// A CORRENTE SANGUÍNEA — versão web (p5.js 2.0+)
// Mantenha as imagens originais na pasta raiz do sketch.

let mansaoImg, cenaCrimeImg, hallImg, quadroImg, papelImg, vinhetaImg;
let hemaciaImg, leucocitoImg, plaquetaImg, plasmaImg;

const MENU = 1;
const APRESENTACAO = 2;
const CENA_CRIME = 3;
const HALL = 4;
const INTERROGATORIO = 5;
const QUADRO = 6;
const CONCLUSAO = 7;
const CADERNO = 8;

let tela = MENU;
let telaAnterior = MENU;
let suspeitoAtual = 0;
let etapaQuadro = 1; // 1 = instruções, 2 = quiz, 3 = acusação
let questaoAtual = 0;
let respostaEscolhida = -1;
let pontuacao = 0;
let totalAcertos = 0;
let totalRespostas = 0;
let fadeAlpha = 255;
let inicioTexto = 0;
let caracteresVisiveis = 0;
let dicaUsada = 0;

let interrogado = [false, false, false, false];
let perguntaRespondida = [false, false, false, false];
let dicaUsadaNaQuestao = new Array(10).fill(false);
let depoimentoRevelado = false;
let respostaRegistrada = false;
let acusacaoCorreta = false;
let jogoFinalizado = false;

const nomes = ["Hemácia", "Leucócito", "Plaqueta", "Plasma"];
const depoimentos = [
  "Eu transporto oxigênio dos pulmões para os tecidos e também participo do transporte de parte do gás carbônico de volta aos pulmões. É um trabalho contínuo: preciso manter o organismo abastecido.",
  "Minha função é defender o organismo. Reconheço e combato agentes que podem causar doenças, como vírus e bactérias. Estou sempre atento a possíveis ameaças.",
  "Eu ajudo a conter sangramentos. Quando um vaso sanguíneo sofre uma lesão, participo da formação de um tampão que auxilia na coagulação.",
  "Sou a parte líquida do sangue. Transporto nutrientes, hormônios, proteínas e diversas outras substâncias pelo organismo, além de ajudar na distribuição de calor."
];

const temasPerguntas = [
  "HEMÁCIAS", "HEMÁCIAS",
  "LEUCÓCITOS", "LEUCÓCITOS",
  "PLAQUETAS", "PLAQUETAS",
  "PLASMA", "PLASMA",
  "REVISÃO GERAL", "REVISÃO GERAL"
];

const perguntas = [
  "Qual é a principal função das hemácias?",
  "Qual proteína presente nas hemácias se liga ao oxigênio?",
  "Qual é o papel dos leucócitos no organismo?",
  "O que pode acontecer quando bactérias invadem o corpo?",
  "Qual é a principal participação das plaquetas após um corte?",
  "Em qual processo as plaquetas atuam junto com proteínas do plasma?",
  "O que é o plasma sanguíneo?",
  "Qual substância pode ser transportada pelo plasma?",
  "Qual componente do sangue está mais diretamente ligado ao transporte de oxigênio?",
  "Uma pessoa sofre um ferimento e começa a sangrar. Quais componentes atuam diretamente para conter o sangramento?"
];

const alternativas = [
  ["Defender o organismo contra microrganismos.", "Transportar oxigênio e parte do gás carbônico.", "Formar coágulos para fechar ferimentos.", "Produzir hormônios para o corpo."],
  ["Insulina.", "Fibrina.", "Hemoglobina.", "Albumina."],
  ["Transportar nutrientes pelo corpo.", "Participar da defesa do organismo.", "Levar oxigênio dos pulmões aos tecidos.", "Produzir a parte líquida do sangue."],
  ["As hemácias passam a produzir anticorpos.", "As plaquetas transportam as bactérias.", "Os leucócitos podem reconhecer e combater os invasores.", "O plasma deixa de circular imediatamente."],
  ["Levar oxigênio até o ferimento.", "Ajudar a formar um tampão no local da lesão.", "Destruir todas as células próximas.", "Transportar impulsos nervosos."],
  ["Digestão.", "Respiração celular.", "Coagulação sanguínea.", "Produção de urina."],
  ["A parte líquida do sangue.", "Um tipo de glóbulo branco.", "Uma proteína que transporta oxigênio.", "Um conjunto de fragmentos celulares que forma tampões."],
  ["Apenas oxigênio ligado à hemoglobina.", "Somente células de defesa.", "Nutrientes, hormônios, proteínas e resíduos.", "Apenas gás carbônico."],
  ["Plaquetas.", "Leucócitos.", "Hemácias.", "Plasma."],
  ["Hemácias e leucócitos.", "Plaquetas e proteínas da coagulação presentes no plasma.", "Somente o plasma, sem participação de outros componentes.", "Leucócitos e hemoglobina."]
];

// Índices das respostas corretas: B, C, B, C, B, C, A, C, C, B.
const respostasCorretas = [1, 2, 1, 2, 1, 2, 0, 2, 2, 1];

const explicacoes = [
  "As hemácias, também chamadas de glóbulos vermelhos, transportam oxigênio dos pulmões para os tecidos. Também participam do transporte de parte do gás carbônico.",
  "A hemoglobina é uma proteína presente nas hemácias. Ela contém ferro e se liga ao oxigênio, permitindo seu transporte pelo sangue.",
  "Os leucócitos são células de defesa. Eles participam do reconhecimento e do combate a agentes que podem causar doenças, como bactérias e vírus.",
  "Quando microrganismos invadem o corpo, diferentes tipos de leucócitos podem atuar na resposta imune para reconhecer e combater a ameaça.",
  "As plaquetas aderem à região lesionada e se agregam, ajudando a formar um tampão que reduz a perda de sangue.",
  "A coagulação envolve as plaquetas e proteínas presentes no plasma. Essas etapas ajudam a formar uma rede de fibrina que estabiliza o coágulo.",
  "O plasma é a porção líquida do sangue. Nele ficam suspensas as células sanguíneas e diversos componentes dissolvidos.",
  "O plasma transporta diversas substâncias, como nutrientes, hormônios, proteínas e resíduos do metabolismo, entre outras.",
  "As hemácias contêm hemoglobina, responsável por se ligar ao oxigênio e facilitar seu transporte dos pulmões para os tecidos.",
  "As plaquetas formam o tampão inicial, enquanto proteínas da coagulação presentes no plasma ajudam a formar e estabilizar o coágulo."
];

const dicas = [
  "Pense na função que permite levar o gás captado nos pulmões até as células.",
  "É uma proteína cujo nome começa com 'hemo' e contém ferro.",
  "Essas células são conhecidas como glóbulos brancos.",
  "O corpo possui células especializadas em reconhecer e combater invasores.",
  "Elas se acumulam no local do ferimento e ajudam a formar um tampão.",
  "É o processo que ajuda a estancar o sangue após uma lesão.",
  "É a fração líquida na qual os elementos celulares do sangue ficam suspensos.",
  "Ele carrega substâncias dissolvidas entre diferentes partes do organismo.",
  "É o componente que possui hemoglobina.",
  "Pense no tampão formado pelas plaquetas e na rede produzida durante a coagulação."
];

const opcoesLetras = ["A", "B", "C", "D"];

async function setup() {
  createCanvas(1280, 720);
  smooth();
  textFont("sans-serif", 24);
  imageMode(CORNER);

  [
    mansaoImg,
    cenaCrimeImg,
    hallImg,
    quadroImg,
    papelImg,
    vinhetaImg,
    hemaciaImg,
    leucocitoImg,
    plaquetaImg,
    plasmaImg
  ] = await Promise.all([
    loadImage("imagem.mansao.png"),
    loadImage("imagem.cena.crime.png"),
    loadImage("imagem.hall.png"),
    loadImage("imagem.quadro.png"),
    loadImage("imagem.papel.png"),
    loadImage("imagem.vinheta.png"),
    loadImage("imagem.hemacia.png"),
    loadImage("imagem.leucocito.png"),
    loadImage("imagem.plaqueta.png"),
    loadImage("imagem.plasma.png")
  ]);
}

function draw() {
  background(18, 12, 13);
  switch (tela) {
    case MENU: desenharMenu(); break;
    case APRESENTACAO: desenharApresentacao(); break;
    case CENA_CRIME: desenharCenaCrime(); break;
    case HALL: desenharHall(); break;
    case INTERROGATORIO: desenharInterrogatorio(); break;
    case QUADRO: desenharQuadro(); break;
    case CONCLUSAO: desenharConclusao(); break;
    case CADERNO: desenharCaderno(); break;
  }
  desenharTransicao();
}

// ---------- RECURSOS VISUAIS ----------

function imagemValida(img) {
  return img && img.width > 0;
}

function desenharImagem(img, x, y, w, h) {
  if (imagemValida(img)) {
    image(img, x, y, w, h);
  } else {
    noStroke(); fill(45, 35, 35); rect(x, y, w, h, 12);
    fill(210); textAlign(CENTER, CENTER); textSize(16);
    text("Imagem não encontrada", x + w / 2, y + h / 2);
  }
}

function fundoEscuro() {
  desenharMansao(2);
}

function painel(x, y, w, h, alpha) {
  rectMode(CORNER);
  noStroke(); fill(7, 4, 6, alpha); rect(x + 5, y + 6, w, h, 10);
  fill(28, 12, 15, alpha); rect(x, y, w, h, 10);
  stroke(190, 132, 68); strokeWeight(2); noFill(); rect(x, y, w, h, 10);
  stroke(91, 35, 33); strokeWeight(1); rect(x + 6, y + 6, w - 12, h - 12, 7);
}

function titulo(s, x, y, tamanho) {
  textAlign(CENTER, CENTER);
  textSize(tamanho);
  fill(0, 0, 0, 130);
  text(s, x + 2, y + 3);
  fill(245, 225, 205);
  text(s, x, y);
}

function textoCentral(s, x, y, tamanho, cor) {
  textAlign(CENTER, CENTER);
  textSize(tamanho);
  fill(cor);
  text(s, x, y);
}

function sobreBotao(x, y, w, h) {
  return mouseX >= x && mouseX <= x + w && mouseY >= y && mouseY <= y + h;
}

function botao(rotulo, x, y, w, h) {
  let hover = sobreBotao(x, y, w, h);
  noStroke(); fill(0, 0, 0, 150); rect(x + 4, y + 5, w, h, 9);
  fill(hover ? color(111, 23, 25) : color(35, 12, 15));
  rect(x, y, w, h, 9);
  stroke(hover ? color(255, 207, 119) : color(185, 126, 62));
  strokeWeight(hover ? 3 : 2); noFill(); rect(x, y, w, h, 9);
  stroke(92, 39, 34); strokeWeight(1); rect(x + 6, y + 6, w - 12, h - 12, 6);
  fill(hover ? color(255, 235, 194) : color(239, 216, 178));
  textAlign(CENTER, CENTER); textSize(19); text(rotulo, x + w / 2, y + h / 2);
}

function desenharBarraProgresso(x, y, w, h, valor) {
  noStroke(); fill(35, 25, 25); rect(x, y, w, h, 5);
  fill(155, 45, 45); rect(x, y, w * constrain(valor, 0, 1), h, 5);
  noFill(); stroke(190, 145, 105); rect(x, y, w, h, 5);
}

function desenharTransicao() {
  if (fadeAlpha > 0) {
    noStroke(); fill(0, fadeAlpha); rect(0, 0, width, height);
    fadeAlpha = max(0, fadeAlpha - 14);
  }
}

function mudarTela(destino) {
  telaAnterior = tela;
  tela = destino;
  fadeAlpha = 210;
}

function desenharTextoDigitando(s, x, y, largura, altura) {
  if (inicioTexto === 0) inicioTexto = millis();
  caracteresVisiveis = min(s.length, floor((millis() - inicioTexto) / 22));
  let trecho = s.substring(0, caracteresVisiveis);
  textAlign(LEFT, TOP); textSize(23); fill(65, 39, 29);
  text(trecho, x, y, largura, altura);
}

function revelarTextoCompleto() {
  inicioTexto = millis() - 100000;
}

function desenharMansao(variante) {
  // Paredes vermelhas, madeira escura e detalhes dourados.
  for (let y = 0; y < height; y += 4) {
    let t = map(y, 0, height, 0, 1);
    let c = lerpColor(color(55, 5, 13), color(20, 9, 12), t);
    noStroke(); fill(c); rect(0, y, width, 4);
  }
  // Painéis verticais da parede
  stroke(105, 28, 31, 170); strokeWeight(3); noFill();
  for (let x = 25; x < width; x += 155) {
    rect(x, 25, 125, 390, 5);
    line(x + 12, 40, x + 12, 400);
    line(x + 112, 40, x + 112, 400);
  }
  // Molduras e retratos
  for (let i = 0; i < 4; i++) {
    let x = 95 + i * 300;
    noStroke(); fill(8, 5, 7, 180); rect(x, 90, 115, 155, 4);
    stroke(184, 127, 62); strokeWeight(4); noFill(); rect(x - 5, 85, 125, 165, 4);
    stroke(95, 55, 42); strokeWeight(2); rect(x + 7, 97, 101, 141);
    noStroke(); fill(42, 27, 29); ellipse(x + 58, 148, 43, 54);
    fill(20, 14, 17); rect(x + 37, 169, 42, 57, 10);
  }
  // Janelas altas
  stroke(190, 139, 80); strokeWeight(5); noFill();
  rect(545, 35, 190, 250, 85);
  noStroke(); fill(18, 30, 48); rect(553, 43, 174, 234, 80);
  fill(90, 110, 140, 90); ellipse(640, 125, 75, 75);
  stroke(135, 105, 85); strokeWeight(3);
  line(640, 45, 640, 275); line(555, 160, 725, 160);
  // Colunas laterais
  for (let x = 18; x < width; x += width - 38) {
    noStroke(); fill(27, 18, 19); rect(x, 250, 30, 355);
    fill(105, 55, 43); rect(x - 7, 245, 44, 13); rect(x - 7, 590, 44, 15);
    fill(170, 112, 62); rect(x + 4, 260, 3, 325);
  }
  // Escadaria
  noStroke(); fill(18, 10, 13);
  quad(520, 350, 790, 350, 1060, 625, 410, 625);
  for (let i = 0; i < 9; i++) {
    let yy = 365 + i * 28;
    fill(75 + i * 2, 13, 22); quad(535 - i * 13, yy, 775 + i * 13, yy, 795 + i * 13, yy + 13, 515 - i * 13, yy + 13);
    stroke(176, 112, 59); strokeWeight(1); line(535 - i * 13, yy + 12, 795 + i * 13, yy + 12);
  }
  // Piso de mármore
  noStroke(); fill(15, 10, 12); rect(0, 610, width, 110);
  for (let x = 0; x < width; x += 100) {
    stroke(112, 60, 48, 130); strokeWeight(1);
    line(x, 610, x - 70, 720); line(x, 610, x + 70, 720);
  }
  stroke(185, 119, 62, 160); strokeWeight(3); noFill();
  rect(12, 620, 1256, 88);
  // Lustre
  stroke(201, 143, 73); strokeWeight(3); line(640, 0, 640, 45);
  noStroke(); fill(218, 158, 77, 80); ellipse(640, 95, 210, 105);
  fill(193, 129, 54); ellipse(640, 67, 75, 18);
  for (let i = 0; i < 7; i++) {
    let a = map(i, 0, 6, PI, TWO_PI);
    let xx = 640 + cos(a) * 88, yy = 95 + sin(a) * 34;
    stroke(218, 162, 82); strokeWeight(3); line(640, 67, xx, yy);
    noStroke(); fill(255, 190, 95); ellipse(xx, yy, 13, 23);
    fill(255, 220, 155, 90); ellipse(xx, yy - 10, 22, 28);
  }
  // Sombra e tonalidade
  noStroke(); fill(0, 0, 0, 65); rect(0, 0, width, height);
  if (variante === 1) {
    fill(80, 5, 15, 70); rect(0, 0, width, height);
  } else if (variante === 2) {
    fill(5, 4, 10, 95); rect(0, 0, width, height);
  }
}

function cabecalhoGothico(tituloTela, subtitulo) {
  fill(8, 5, 7, 225); stroke(193, 137, 73); strokeWeight(2.5);
  rect(28, 20, 1224, 92, 12);
  noFill(); stroke(105, 35, 34); rect(36, 28, 1208, 76, 8);
  titulo(tituloTela, 640, 53, 31);
  textoCentral(subtitulo, 640, 86, 16, color(226, 204, 180));
}

function tituloPapel(s, x, y, tamanho) {
  textAlign(CENTER, CENTER); textSize(tamanho);
  fill(91, 31, 28); text(s, x, y);
}

function painelPergaminho(x, y, w, h) {
  noStroke(); fill(5, 3, 4, 130); rect(x + 7, y + 8, w, h, 10);
  fill(211, 180, 133); rect(x, y, w, h, 9);
  fill(238, 220, 184); rect(x + 5, y + 5, w - 10, h - 10, 7);
  stroke(112, 65, 39); strokeWeight(2); noFill(); rect(x + 9, y + 9, w - 18, h - 18, 5);
  stroke(177, 124, 62); strokeWeight(1); line(x + 20, y + 22, x + w - 20, y + 22);
}

// ---------- TELAS ----------

function desenharMenu() {
  desenharMansao(1);
  painel(55, 75, 560, 340, 225);
  titulo("A CORRENTE", 335, 145, 49);
  titulo("SANGUÍNEA", 335, 205, 54);
  textoCentral("UMA INVESTIGAÇÃO ALÉM DAS VEIAS", 335, 260, 18, color(231, 190, 147));
  stroke(183, 43, 43); strokeWeight(3); line(125, 286, 545, 286);
  textoCentral("Um mistério ameaça o equilíbrio do organismo.", 335, 325, 18, color(242, 224, 202));
  textoCentral("Descubra a verdade por trás do crime.", 335, 355, 18, color(220, 196, 174));
  let elencoMenu = [hemaciaImg, leucocitoImg, plaquetaImg, plasmaImg];
  let xElenco = [755, 900, 1045, 1180];
  for (let i = 0; i < 4; i++) {
    if (imagemValida(elencoMenu[i])) {
      imageMode(CENTER);
      image(elencoMenu[i], xElenco[i], 445 + sin(frameCount * 0.035 + i) * 3, 145, 255);
      imageMode(CORNER);
    }
  }
  botao("INICIAR INVESTIGAÇÃO", 165, 535, 340, 58);
  painel(55, 625, 560, 55, 190);
  textoCentral("HEMÁCIA  •  LEUCÓCITO  •  PLAQUETA  •  PLASMA", 335, 653, 15, color(235, 211, 177));
  desenharBarraProgresso(850, 55, 300, 15, quantidadeInterrogados() / 4.0);
  painel(825, 30, 390, 58, 205);
  textoCentral("PROGRESSO DA INVESTIGAÇÃO     " + quantidadeInterrogados() + "/4", 1020, 58, 16, color(244, 220, 184));
}

function desenharApresentacao() {
  desenharMansao(0);
  painelPergaminho(145, 95, 990, 500);
  tituloPapel("UM CASO INESPERADO", 640, 165, 38);
  textoCentral("Uma ocorrência misteriosa abalou a mansão Corrente Sanguínea.", 640, 245, 23, color(66, 37, 27));
  textoCentral("A vítima foi identificada como um vírus.", 640, 305, 23, color(115, 30, 29));
  textoCentral("Quatro componentes do sangue podem ter informações importantes.", 640, 390, 21, color(66, 37, 27));
  textoCentral("Converse com cada suspeito, reúna pistas e descubra a verdade.", 640, 430, 20, color(66, 37, 27));
  botao("CONTINUAR", 515, 510, 250, 55);
}

function desenharCenaCrime() {
  desenharMansao(2);
  painel(55, 35, 1170, 115, 225);
  titulo("A CENA DO CRIME", 640, 78, 39);
  textoCentral("Um ataque colocou em risco o equilíbrio da corrente sanguínea.", 640, 119, 18, color(239, 213, 188));
  painel(160, 205, 960, 365, 225);
  painelPergaminho(205, 245, 870, 280);
  tituloPapel("RELATÓRIO PRELIMINAR", 640, 300, 30);
  textoCentral("A vítima foi identificada como um vírus.", 640, 365, 25, color(89, 34, 30));
  textoCentral("Quatro componentes estavam próximos ao local.", 640, 415, 21, color(66, 37, 27));
  textoCentral("Investigue os depoimentos antes de fazer sua acusação.", 640, 455, 20, color(66, 37, 27));
  botao("IR PARA O HALL", 1000, 625, 220, 55);
}

function desenharHall() {
  desenharMansao(0);
  cabecalhoGothico("HALL DA MANSÃO", "Escolha os suspeitos e registre seus depoimentos");
  let personagens = [hemaciaImg, leucocitoImg, plaquetaImg, plasmaImg];
  let posicoes = [160, 480, 800, 1120];
  for (let i = 0; i < 4; i++) {
    let bob = sin(frameCount * 0.045 + i) * 4;
    painel(posicoes[i] - 137, 190, 274, 445, 220);
    if (imagemValida(personagens[i])) {
      imageMode(CENTER); image(personagens[i], posicoes[i], 380 + bob, 205, 315); imageMode(CORNER);
    } else {
      textoCentral("PERSONAGEM", posicoes[i], 370, 17, color(240));
    }
    textoCentral(nomes[i].toUpperCase(), posicoes[i], 548, 22, color(246, 218, 178));
    textoCentral(interrogado[i] ? "DEPOIMENTO REGISTRADO" : "AGUARDANDO INTERROGATÓRIO", posicoes[i], 572, 12,
      interrogado[i] ? color(165, 220, 150) : color(230, 190, 160));
    botao(interrogado[i] ? "REVER DEPOIMENTO" : "INTERROGAR", posicoes[i] - 115, 590, 230, 39);
  }
  let concluidos = quantidadeInterrogados();
  painel(25, 655, 420, 42, 205);
  textoCentral("INTERROGATÓRIOS  " + concluidos + "/4", 125, 676, 15, color(240, 220, 190));
  desenharBarraProgresso(235, 670, 190, 12, concluidos / 4.0);
  botao("CADERNO", 500, 655, 155, 43);
  if (concluidos === 4) botao("ABRIR QUADRO", 1000, 655, 230, 43);
  else textoCentral("Conclua os quatro interrogatórios", 950, 676, 15, color(238, 211, 183));
}

function desenharInterrogatorio() {
  desenharMansao(2);
  cabecalhoGothico("INTERROGATÓRIO: " + nomes[suspeitoAtual].toUpperCase(), "Cada depoimento pode revelar uma pista importante");
  let personagem = imagemDoSuspeito(suspeitoAtual);
  if (imagemValida(personagem)) {
    imageMode(CENTER); image(personagem, 225, 430 + sin(frameCount * 0.05) * 4, 350, 535); imageMode(CORNER);
  }
  painelPergaminho(435, 175, 790, 410);
  titulo("DEPOIMENTO", 830, 225, 27);
  if (!depoimentoRevelado) {
    textoCentral("O suspeito está pronto para falar.", 830, 345, 23, color(70, 43, 31));
    textoCentral("Revele o depoimento para registrar sua versão.", 830, 390, 18, color(90, 57, 42));
    botao("REVELAR DEPOIMENTO", 660, 480, 340, 55);
  } else {
    fill(57, 34, 27); textAlign(LEFT, TOP); textSize(22);
    desenharTextoDigitando(depoimentos[suspeitoAtual], 500, 285, 660, 220);
    if (caracteresVisiveis < depoimentos[suspeitoAtual].length)
      textoCentral("CLIQUE PARA REVELAR TODO O DEPOIMENTO", 830, 535, 13, color(100, 70, 50));
    botao("VOLTAR AO HALL", 1000, 625, 220, 55);
  }
}

function desenharQuadro() {
  desenharMansao(2);
  painel(35, 25, 1210, 670, 215);
  painelPergaminho(85, 55, 1110, 605);
  if (etapaQuadro === 1) {
    tituloPapel("QUADRO DE INVESTIGAÇÃO", 640, 145, 37);
    textoCentral("Analise as informações e associe cada suspeito à função que desempenha no sangue.", 640, 270, 22, color(68, 40, 29));
    textoCentral("Responda às dez perguntas para desbloquear a acusação.", 640, 325, 20, color(91, 54, 38));
    textoCentral("Uma explicação será apresentada após cada resposta.", 640, 375, 18, color(91, 54, 38));
    botao("COMEÇAR QUIZ", 515, 500, 250, 58);
  } else if (etapaQuadro === 2) desenharQuiz();
  else desenharAcusacao();
}

function desenharQuiz() {
  fill(65, 39, 28); textAlign(CENTER, CENTER);
  textSize(16); text("PERGUNTA " + (questaoAtual + 1) + " DE 10", 640, 105);
  desenharBarraProgresso(420, 130, 440, 13, (questaoAtual + 1) / 10.0);
  textSize(30); fill(75, 30, 27); text(temasPerguntas[questaoAtual], 640, 190);
  textSize(19); text(perguntas[questaoAtual], 140, 210, 1000, 50);
  for (let i = 0; i < 4; i++) {
    let y = 275 + i * 67;
    let hover = sobreBotao(190, y, 800, 55);
    noStroke();
    if (respostaRegistrada && i === respostasCorretas[questaoAtual]) fill(88, 119, 67);
    else if (respostaRegistrada && i === respostaEscolhida) fill(139, 47, 43);
    else fill(hover ? color(115, 65, 43) : color(54, 29, 25));
    rect(190, y, 800, 55, 8);
    stroke(190, 132, 68); strokeWeight(1.5); noFill(); rect(190, y, 800, 55, 8);
    fill(247, 225, 190); textAlign(LEFT, CENTER); textSize(16);
    text(opcoesLetras[i] + ")  " + alternativas[questaoAtual][i], 210, y + 7, 755, 48);
  }
  if (!respostaRegistrada) {
    botao("USAR DICA", 1005, 300, 155, 48);
    if (dicaUsadaNaQuestao[questaoAtual]) {
      painelPergaminho(1000, 365, 165, 135);
      fill(70, 42, 29); textAlign(CENTER, CENTER); textSize(14);
      text(dicas[questaoAtual], 1015, 380, 135, 105);
    }
  } else {
    painelPergaminho(1000, 295, 165, 275);
    let acertou = respostaEscolhida === respostasCorretas[questaoAtual];
    fill(acertou ? color(55, 105, 49) : color(145, 42, 35));
    textAlign(CENTER, CENTER); textSize(13);
    text(acertou ? "RESPOSTA CORRETA" : "TENTE NOVAMENTE", 1015, 310, 135, 48);
    fill(70, 42, 29); textAlign(LEFT, TOP); textSize(14);
    text(explicacoes[questaoAtual], 1015, 378, 135, 155);
    botao(questaoAtual === 9 ? "IR À ACUSAÇÃO" : "PRÓXIMA", 990, 590, 185, 48);
  }
  fill(75, 45, 31); textAlign(CENTER, CENTER); textSize(16);
  text("ACERTOS: " + totalAcertos + "/10     PONTOS: " + pontuacao, 640, 640);
}

function desenharAcusacao() {
  fill(67, 39, 28); textAlign(CENTER, CENTER);
  textSize(32); text("QUEM É O RESPONSÁVEL?", 640, 170);
  textSize(18); text("Reúna as pistas e escolha quem você acredita ser o culpado.", 640, 220);
  let nomesAcusacao = ["Hemácia", "Leucócito", "Plaqueta", "Plasma"];
  let retratos = [hemaciaImg, leucocitoImg, plaquetaImg, plasmaImg];
  for (let i = 0; i < 4; i++) {
    let x = (i % 2 === 0) ? 350 : 730, y = (i < 2) ? 280 : 445;
    painel(x - 35, y - 15, 240, 145, 180);
    if (imagemValida(retratos[i])) {
      imageMode(CENTER); image(retratos[i], x + 85, y + 45, 78, 105); imageMode(CORNER);
    }
    botao(nomesAcusacao[i], x, y + 95, 170, 42);
  }
  fill(70, 42, 29); textSize(18); text("Pontuação no quiz: " + totalAcertos + " de 10", 640, 620);
}

function desenharCaderno() {
  desenharMansao(2);
  painelPergaminho(95, 35, 1090, 650);
  tituloPapel("CADERNO DE INVESTIGAÇÃO", 640, 95, 35);
  textoCentral("ARQUIVO DE CONSULTA • COMPONENTES DO SANGUE", 640, 137, 15, color(100, 63, 42));
  let funcoes = [
    "HEMÁCIA\nTransporta oxigênio dos pulmões aos tecidos e participa do transporte de parte do gás carbônico.",
    "LEUCÓCITO\nAtua na defesa do organismo, reconhecendo e combatendo agentes potencialmente causadores de doenças.",
    "PLAQUETA\nParticipa da hemostasia, ajudando a formar um tampão no local de lesões nos vasos sanguíneos.",
    "PLASMA\nPorção líquida do sangue, responsável pelo transporte de nutrientes, hormônios, proteínas e outras substâncias."
  ];
  let retratos = [hemaciaImg, leucocitoImg, plaquetaImg, plasmaImg];
  for (let i = 0; i < 4; i++) {
    let y = 175 + i * 105;
    stroke(177, 126, 73); strokeWeight(1); line(155, y + 88, 1125, y + 88);
    if (imagemValida(retratos[i])) {
      imageMode(CENTER); image(retratos[i], 205, y + 42, 65, 88); imageMode(CORNER);
    }
    fill(65, 39, 28); textAlign(LEFT, TOP); textSize(17); text(funcoes[i], 265, y + 5, 820, 78);
  }
  botao("VOLTAR", 1000, 625, 190, 48);
}

function desenharConclusao() {
  desenharMansao(1);
  painelPergaminho(170, 85, 940, 535);
  if (acusacaoCorreta) {
    tituloPapel("CASO ENCERRADO!", 640, 175, 48);
    textoCentral("Sua acusação estava correta: o Leucócito era o responsável.", 640, 260, 22, color(73, 43, 30));
    textoCentral("Você concluiu a investigação e demonstrou conhecer as funções do sangue.", 640, 315, 18, color(73, 43, 30));
  } else {
    tituloPapel("A INVESTIGAÇÃO NÃO TERMINOU", 640, 175, 38);
    textoCentral("A acusação não corresponde às pistas reunidas.", 640, 260, 22, color(110, 39, 32));
    textoCentral("Revise os depoimentos e tente novamente.", 640, 315, 19, color(73, 43, 30));
  }
  painel(350, 375, 580, 105, 210);
  textoCentral("DESEMPENHO NO QUIZ", 640, 405, 17, color(225, 190, 140));
  textoCentral(totalAcertos + " acertos de 10 perguntas  |  " + pontuacao + " pontos", 640, 450, 23, color(245, 225, 195));
  if (acusacaoCorreta) botao("JOGAR NOVAMENTE", 500, 555, 280, 55);
  else {
    botao("TENTAR NOVAMENTE", 470, 555, 250, 55);
    botao("RECOMEÇAR", 750, 555, 200, 55);
  }
}

// ---------- LÓGICA ----------

function imagemDoSuspeito(indice) {
  if (indice === 0) return hemaciaImg;
  if (indice === 1) return leucocitoImg;
  if (indice === 2) return plaquetaImg;
  return plasmaImg;
}

function quantidadeInterrogados() {
  let total = 0;
  for (let i = 0; i < 4; i++) if (interrogado[i]) total++;
  return total;
}

function iniciarInterrogatorio(indice) {
  suspeitoAtual = indice;
  depoimentoRevelado = false;
  inicioTexto = 0;
  caracteresVisiveis = 0;
  mudarTela(INTERROGATORIO);
}

function registrarResposta(alternativa) {
  if (respostaRegistrada) return;
  respostaEscolhida = alternativa;
  respostaRegistrada = true;
  totalRespostas++;
  if (alternativa === respostasCorretas[questaoAtual]) {
    totalAcertos++;
    pontuacao += dicaUsadaNaQuestao[questaoAtual] ? 5 : 10;
  }
}

function proximaQuestao() {
  if (questaoAtual < 9) {
    questaoAtual++;
    respostaEscolhida = -1;
    respostaRegistrada = false;
  } else {
    etapaQuadro = 3;
  }
}

function resetarQuiz() {
  questaoAtual = 0;
  respostaEscolhida = -1;
  respostaRegistrada = false;
  pontuacao = 0;
  totalAcertos = 0;
  totalRespostas = 0;
  etapaQuadro = 1;
  for (let i = 0; i < 10; i++) dicaUsadaNaQuestao[i] = false;
}

function reiniciarJogo() {
  for (let i = 0; i < 4; i++) {
    interrogado[i] = false;
    perguntaRespondida[i] = false;
  }
  resetarQuiz();
  suspeitoAtual = 0;
  acusacaoCorreta = false;
  jogoFinalizado = false;
  mudarTela(MENU);
}

function mousePressed() {
  if (fadeAlpha > 100) return;

  if (tela === MENU) {
    if (sobreBotao(165, 535, 340, 58)) mudarTela(APRESENTACAO);
  }
  else if (tela === APRESENTACAO) {
    if (sobreBotao(515, 510, 250, 55)) mudarTela(CENA_CRIME);
  }
  else if (tela === CENA_CRIME) {
    if (sobreBotao(1000, 625, 220, 55)) mudarTela(HALL);
  }
  else if (tela === HALL) {
    let posicoes = [160, 480, 800, 1120];
    for (let i = 0; i < 4; i++) {
      if (sobreBotao(posicoes[i] - 115, 590, 230, 39)) iniciarInterrogatorio(i);
    }
    if (sobreBotao(500, 655, 155, 43)) mudarTela(CADERNO);
    if (quantidadeInterrogados() === 4 && sobreBotao(1000, 655, 230, 43)) {
      resetarQuiz();
      mudarTela(QUADRO);
    }
  }
  else if (tela === INTERROGATORIO) {
    if (!depoimentoRevelado) {
      if (sobreBotao(660, 480, 340, 55)) {
        depoimentoRevelado = true;
        inicioTexto = millis();
      }
    } else if (caracteresVisiveis < depoimentos[suspeitoAtual].length) {
      revelarTextoCompleto();
    } else if (sobreBotao(1000, 625, 220, 55)) {
      interrogado[suspeitoAtual] = true;
      mudarTela(HALL);
    }
  }
  else if (tela === QUADRO) {
    if (etapaQuadro === 1) {
      if (sobreBotao(515, 500, 250, 58)) etapaQuadro = 2;
    }
    else if (etapaQuadro === 2) {
      if (!respostaRegistrada) {
        for (let i = 0; i < 4; i++) {
          let y = 275 + i * 67;
          if (sobreBotao(190, y, 800, 55)) registrarResposta(i);
        }
        if (sobreBotao(1005, 300, 155, 48)) dicaUsadaNaQuestao[questaoAtual] = true;
      } else if (sobreBotao(990, 590, 185, 48)) {
        if (questaoAtual === 9) etapaQuadro = 3;
        else proximaQuestao();
      }
    }
    else {
      let escolhido = -1;
      if (sobreBotao(350, 375, 170, 42)) escolhido = 0;
      else if (sobreBotao(730, 375, 170, 42)) escolhido = 1;
      else if (sobreBotao(350, 540, 170, 42)) escolhido = 2;
      else if (sobreBotao(730, 540, 170, 42)) escolhido = 3;
      if (escolhido !== -1) {
        acusacaoCorreta = escolhido === 1;
        jogoFinalizado = true;
        mudarTela(CONCLUSAO);
      }
    }
  }
  else if (tela === CADERNO) {
    if (sobreBotao(1000, 625, 190, 48)) mudarTela(HALL);
  }
  else if (tela === CONCLUSAO) {
    if (acusacaoCorreta && sobreBotao(500, 555, 280, 55)) reiniciarJogo();
    else if (!acusacaoCorreta) {
      if (sobreBotao(470, 555, 250, 55)) {
        etapaQuadro = 3;
        mudarTela(QUADRO);
      }
      if (sobreBotao(750, 555, 200, 55)) reiniciarJogo();
    }
  }
}