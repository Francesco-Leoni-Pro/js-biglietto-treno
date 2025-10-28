/*
RAGIONAMENTO:

1. Prendere input:
   - chiedo all'utente tramite prompt il numero di km da percorrere.
   - chiedo all'utente tramite prompt l'età del passeggero.

2. Calcolo prezzo base:
   - prezzoBase = km * 0.21  (0.21 € per km)

3. Determino sconto:
   - se age < 18 => sconto = 20% (0.20)
   - else if age >= 65 => sconto = 40% (0.40)
   - else => sconto = 0

4. Calcolo prezzo finale:
   - prezzoFinale = prezzoBase * (1 - sconto)

5. Formattazione:
   - arrotondo e formatto il prezzo a massimo 2 decimali
   - Mostro il risultato in "modo umano"

6. Output:
   - stampo in console.
   */

// 1. Prendere input
const km = prompt("Quanti chilometri vuoi percorrere? (inserisci un numero)");
const age = prompt("Quanti anni ha il passeggero? (inserisci un numero)");

// 2. Calcolo prezzo base
const prezzoBase = km * 0.21;

// 3. Determino sconto
let sconto = 0;

if (age < 18) {
  sconto = 0.20; // 20% di sconto
} else if (age >= 65) {
  sconto = 0.40; // 40% di sconto
}

// 4. Calcolo prezzo finale
const prezzoFinale = prezzoBase * (1 - sconto);

// 5. Formattazione
const prezzoFormattato = prezzoFinale.toFixed(2);

// 6. Output
console.log(`Il prezzo del biglietto è: € ${prezzoFormattato}`);