import {calcularMedia, definirStatus} from './opc.js'

// Query selector tem como retorno a TAG
let nota1Aluno = document.querySelectorAll('.nota1_aluno')
let nota2Aluno = document.querySelectorAll('.nota2_aluno')
let nota3Aluno = document.querySelectorAll('.nota3_aluno')

let mediaTela = document.querySelectorAll('.media_aluno')

let statusAluno = document.querySelectorAll('.status_aluno')

// Retirar apenas o texto da tag

for (let i = 0; i <= 6; i++) {
    let media = calcularMedia(nota1Aluno[i], nota2Aluno[i], nota3Aluno[i])
    //toFixed foi feito pelo professor portanto não entendo
    mediaTela[i].textContent = media.toFixed(2)
    definirStatus(media, statusAluno[i])
}