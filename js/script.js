// Tópico 23 - Variáveis e tipos
const nomeEmpresa = "Nexora Tech";
let anoFundacao = 2024;
let orcamentoGratis = true;

console.log("Nome da empresa:", nomeEmpresa);
console.log("Tipo do orçamento grátis:", typeof orcamentoGratis);

// Tópico 24 - Operadores
let anoAtual = new Date().getFullYear();
let anosDeMercado = anoAtual - anoFundacao;
console.log("Anos de mercado:", anosDeMercado);

let valorServico = 1490;
let descontoPix = valorServico * 0.10;
let precoComDesconto = valorServico - descontoPix;
console.log("Preço com 10% de desconto no Pix:", precoComDesconto);

let clienteVip = false;
let ganhaBrinde = valorServico >= 100 || clienteVip;
console.log("Ganha brinde?", ganhaBrinde);

// Tópico 25 - if / else
let hora = new Date().getHours();
let saudacao = "";

if (hora < 12) {
  saudacao = "Bom dia";
} else if (hora < 18) {
  saudacao = "Boa tarde";
} else {
  saudacao = "Boa noite";
}

let lojaAberta = hora >= 9 && hora < 18;
console.log("Loja aberta agora?", lojaAberta);

// Tópico 25 - switch
let diaSemana = new Date().getDay();
let promocao = "";

switch (diaSemana) {
  case 0:
    promocao = "Domingo: Frete grátis em pedidos acima de R$ 500";
    break;
  case 1:
    promocao = "Segunda: 15% de desconto em consultoria";
    break;
  case 2:
    promocao = "Terça: Análise de site gratuita";
    break;
  case 3:
    promocao = "Quarta: 10% off em sites institucionais";
    break;
  case 4:
    promocao = "Quinta: Suporte prioritário grátis no primeiro mês";
    break;
  case 5:
    promocao = "Sexta: Combo site + e-commerce com desconto";
    break;
  case 6:
    promocao = "Sábado: Atendimento especial via WhatsApp";
    break;
  default:
    promocao = "Promoção especial do dia!";
}

console.log("Promoção de hoje:", promocao);

// Alert final
alert(saudacao + "! Bem-vindo à " + nomeEmpresa + ".\n" + promocao);
