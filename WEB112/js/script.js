"use strict";
// WEB112 - JavaScript basico: abra o Console (F12).
// Variaveis e tipos de dados
const nome = "Tio LOBIANCO";
const curso = "ADS";
const tecnologiaFavorita = "JavaScript";
let quantidadeTecnologias = 4;
const anoAtual = 2026;
const projetoPublicado = false;
console.log("=== WEB112: JavaScript Basico ===");
console.log("Nome:", nome, "Curso:", curso);
console.log("Tecnologia favorita:", tecnologiaFavorita);
console.log("Tipos:", typeof nome, typeof quantidadeTecnologias, typeof projetoPublicado);

// Operadores e calculos
const tecnologiasPlanejadas = 5;
const percentualEstudado = (quantidadeTecnologias / tecnologiasPlanejadas) * 100;
console.log("Progresso de tecnologias:", percentualEstudado + "%");

// Condicional
if (quantidadeTecnologias >= 5) {
  console.log("Excelente evolucao!");
} else {
  console.log("Continue estudando: faltam", 5 - quantidadeTecnologias, "tecnologias para a meta.");
}

// Funcoes: organizam comportamentos reutilizaveis
function apresentarAluno(nomeAluno, nomeCurso) {
  return `Ola! Eu sou ${nomeAluno} e estudo ${nomeCurso}.`;
}
function calcularMedia(nota1, nota2) {
  return (nota1 + nota2) / 2;
}
function mostrarMensagem() {
  console.log("Cada aula e uma nova evolucao do projeto!");
}
console.log(apresentarAluno(nome, curso));
console.log("Media de exemplo:", calcularMedia(8, 6));
mostrarMensagem();

// Repeticao simples (reforco opcional)
const tecnologias = ["HTML", "CSS", "Flexbox", "Grid"];
for (const tecnologia of tecnologias) {
  console.log("Tecnologia estudada:", tecnologia);
}
console.log("Ano:", anoAtual);
// Na WEB113, estas funcoes serao ligadas a botoes e elementos pelo DOM.
