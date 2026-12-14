console.log("JavaScript carregado");

const anterior = document.getElementById("anterior");
const seguinte = document.getElementById("seguinte");

const grelha = document.querySelector(".grelha-competencias");
const cartao = document.querySelector(".grelha-competencias .projeto");

seguinte.addEventListener("click", function () {
    grelha.scrollLeft += cartao.offsetWidth + 20;
});

anterior.addEventListener("click", function () {
    grelha.scrollLeft -= cartao.offsetWidth + 20;
});