/*  #a42266 cor da img3
    #e2aeae cor da img2
*/

let imagem = document.querySelector(".starbucks")
let circulo = document.querySelector(".circulo")
let l = document.querySelector(".L") 
let b = document.querySelector(".button")

function trocabotao(botao){
    b.style.background = botao
}

function trocarCor(letra){
    l.style.color = letra
}

function trocaCor(cor){
    circulo.style.background = cor
}

function trocaImagem(endereco){
    imagem.src = endereco
}