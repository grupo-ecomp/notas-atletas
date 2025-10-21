/*
Especificações
Você deverá criar uma função capaz de receber uma matriz de objetos contendo o nome do atleta e as cinco notas atribuídas. A sua função deverá calcular a média das notas sem considerar a maior e menor nota do atleta. Por fim, deverá apresentar ao usuário o nome de cada atleta, seguido das notas e da média calculada.
Utilize a seguinte entrada:
let atletas = [
 {
   nome: "Cesar Abascal",
   notas: [10, 9.34, 8.42, 10, 7.88]
 },
 {
   nome: "Fernando Puntel",
   notas:  [8, 10, 10, 7, 9.33]
 },
 {
   nome: "Daiane Jelinsky",
   notas: [7, 10, 9.5, 9.5, 8]
 },
 {
   nome: "Bruno Castro",
   notas: [10, 10, 10, 9, 9.5]
 }
];


*/

class Atleta {
    constructor(nome,notas){
        this.nome = nome;
        this.notas = notas;
    }

    calcularMedia(notas){
        let soma = 0;
        notas.forEach(function(nota){
            soma += nota;
        });
        return soma / notas.length;
    }

    calcular(){
        let nortasOrdenadas = this.notas.sort(function(a,b){
            return a-b;
        });

        let notasValidas = nortasOrdenadas.slice(1, nortasOrdenadas.length - 1);
        let media = this.calcularMedia(notasValidas);
        return media;

    }

    nomeAtleta(){
        return this.nome;      
    }   
    notasAtleta(){
        return this.notas;  
    }

}

// Entradas de dados
let atletas = [
 {
   nome: "Cesar Abascal",
   notas: [10, 9.34, 8.42, 10, 7.88]
 },
 {
   nome: "Fernando Puntel",
   notas:  [8, 10, 10, 7, 9.33]
 },
 {
   nome: "Daiane Jelinsky",
   notas: [7, 10, 9.5, 9.5, 8]
 },
 {
   nome: "Bruno Castro",
   notas: [10, 10, 10, 9, 9.5]
 }
];


// Processamento e saída de dados
atletas.forEach(function(atleta){
    let atletaObj = new Atleta(atleta.nome, atleta.notas);
    let media = atletaObj.calcular();
    console.log(`Atleta: ${atletaObj.nome} \nNotas: ${atletaObj.notas.sort()} \nMédia: ${media}\n`);
});