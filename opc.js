export function calcularMedia(nota1, nota2, nota3){
    nota1 = parseInt(nota1.textContent)
    nota2 = parseInt(nota2.textContent)
    nota3 = parseInt(nota3.textContent)
    let media = (nota1 + nota2 + nota3) / 3
    return media
}

export function definirStatus(media, statusAluno){
    
    if(media < 4){
    // reprovado
    statusAluno.textContent = "REPROVADO"
} else if(media <= 6){
    // recuperação
    statusAluno.textContent = "RECUPERAÇÃO"
} else{
    // aprovado
    statusAluno.textContent = "APROVADO"
}
}

