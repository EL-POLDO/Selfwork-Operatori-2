/* Crea due variabili contenenti l’anno corrente e l’anno di nascita di una persona. Crea un programma che calcoli:
l’eta' della persona
quanti anni sono necessari per raggiungere i 100

In console poi mostra la frase “Hai tot anni e ti mancano tot anni per compierne 100“. */

let annoCorrente = 2026;
let annoNascita = 2001;
let anniCento = 100;
let anni = annoCorrente - annoNascita;
let mancanoAnni = anniCento - anni;
console.log('hai ' + anni + ' anni e ti mancano ' + mancanoAnni + ' per compiere ' + anniCento);




