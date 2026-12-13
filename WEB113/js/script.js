"use strict";

// WEB113 - DOM e eventos. Nenhum dado e enviado a um servidor.
// 1. Dados e funcoes reaproveitados da WEB112
const perfil = {
  nome: "Tio LOBIANCO",
  curso: "ADS e Jogos Digitais",
  tecnologiaFavorita: "JavaScript"
};

function apresentarAluno(nome, curso) {
  return `Olá! Eu sou ${nome} e trabalho com ${curso}.`;
}

// 2. Referencias aos elementos da pagina
const titulo = document.querySelector("#titulo-principal");
const sobre = document.querySelector("#sobre");
const resposta = document.querySelector("#resposta-apresentacao");
const campoNome = document.querySelector("#nome-visitante");
const numeroCliques = document.querySelector("#numero-cliques");
const botaoTema = document.querySelector("#btn-tema");
const formulario = document.querySelector("#form-contato");
const statusFormulario = document.querySelector("#status-form");

// 3. Funcoes de interacao
function mostrarApresentacao() {
  resposta.textContent = apresentarAluno(perfil.nome, perfil.curso);
}

function destacarSobre() {
  sobre.classList.toggle("card-destaque");
}

function personalizarTitulo() {
  const nomeVisitante = campoNome.value.trim();
  if (!nomeVisitante) {
    resposta.textContent = "Digite seu nome antes de personalizar o título.";
    campoNome.focus();
    return;
  }
  titulo.textContent = `Bem-vindo(a), ${nomeVisitante}!`;
  resposta.textContent = "Título atualizado com sucesso.";
}

let cliques = 0;
function adicionarClique() {
  cliques += 1;
  numeroCliques.textContent = String(cliques);
}
function zerarCliques() {
  cliques = 0;
  numeroCliques.textContent = "0";
}

function alternarTema() {
  const escuro = document.body.classList.toggle("tema-escuro");
  botaoTema.setAttribute("aria-pressed", String(escuro));
  botaoTema.textContent = escuro ? "Ativar modo claro" : "Ativar modo escuro";
}

function simularEnvio(evento) {
  evento.preventDefault();
  if (!formulario.reportValidity()) return;
  statusFormulario.textContent = "Formulário validado! O envio ao servidor será estudado posteriormente.";
}

// 4. Eventos: separar comportamento do HTML
document.querySelector("#btn-apresentar").addEventListener("click", mostrarApresentacao);
document.querySelector("#btn-destacar").addEventListener("click", destacarSobre);
document.querySelector("#btn-personalizar").addEventListener("click", personalizarTitulo);
document.querySelector("#btn-contar").addEventListener("click", adicionarClique);
document.querySelector("#btn-zerar").addEventListener("click", zerarCliques);
botaoTema.addEventListener("click", alternarTema);
formulario.addEventListener("submit", simularEnvio);
