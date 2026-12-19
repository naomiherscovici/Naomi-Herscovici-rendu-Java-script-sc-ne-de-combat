// differents exercices


console.log('helo world !')
let prenom = "naomi";
console.log(prenom);
let age = "18";
console.log(age);
console.log(" je m'apelle "+ prenom +" et j'ai "+ age +" ans ");
console.log(`je m'appelle ${prenom} et j'ai ${age} ans`);

let isDoorOpen = "false"
if(isDoorOpen = true) {
    console.log(" la porte est ouverte =")
} else {
    console.log("la porte est fermée")
}
let question =prompt("quelle est ton nom ?");
console.log(" bonjour " + question + " ! ");

const SECRET_CODE = "2827"
let entreCode = prompt("Entrez le code du cofffre( 4 chifre)");

if ( entreCode === SECRET_CODE) {
    console.log("Cofffre ouvert");
} else {
    console.log("Cofffre fermé");
}

function sayHello(blabla){
    console.log(" bonjour " + blabla);

}
sayHello("Qifrey");
sayHello("Shiro")

function add(a, b) {
    console.log(a + b);
}

add(14, 25);

function calculate ( a, b, c) {
    let result;

    if (c === "+"){
        result = a + b;
    } else if (c ==="-"){
        result = a - b;
    } else {
        console.log("Opération inconnue:"+ c);
        return;
    }


    console.log(a + " " + c + " " + b + " = " + result);
    return result;
}


calculate(10, 12, "+");
calculate(10, 12, "-");


function countToFive(){
    for(let i = 1; i < 6; i++) {
        console.log(i);
}

}

countToFive();

let dudu =prompt("exercice 6: tapez un mots");

for (let i = 1; i <= 6; i++) {
    console.log(i + " : " + dudu )
}




const WATER_PER_COFFEE = 60;
const GROUND_COFFEE_PER_COFFEE = 8;
const COFFEE_PRICE = 1.45;

let remainingWater = 1000;
let remainingCoffee = 100;
let moneyEarned = 0;
let customerCount = 20;
let coffeesServed = 0;

function canServeCoffee() {
  return (
    remainingWater >= WATER_PER_COFFEE &&
    remainingCoffee >= GROUND_COFFEE_PER_COFFEE
  );
}

function serveCoffee(number) {
  console.log(`Préparation du café n°${number}`);

  remainingWater = remainingWater - WATER_PER_COFFEE;
  remainingCoffee = remainingCoffee - GROUND_COFFEE_PER_COFFEE;
  moneyEarned = moneyEarned + COFFEE_PRICE;
  coffeesServed = coffeesServed + 1;

  console.log("Café distribué !");
  console.log(
    `Eau restante : ${remainingWater} ml, Café restant : ${remainingCoffee} g, Argent gagné : ${moneyEarned.toFixed(2)} €`,
  );
}

function displaySummary() {
  console.log("===== Récapitulatif =====");
  console.log(`Nombre de cafés distribués : ${coffeesServed}`);
  console.log(`Clients non servis : ${customerCount - coffeesServed}`);
  console.log(`Eau restante : ${remainingWater} ml`);
  console.log(`Café moulu restant : ${remainingCoffee} g`);
  console.log(`Argent gagné : ${moneyEarned.toFixed(2)} €`);
}

for (let customer = 1; customer <= customerCount; customer++) {
  if (canServeCoffee() === false) {
    console.log("Plus assez d'eau ou de café : arrêt de la machine.");
    break;
  }

  serveCoffee(customer);
}

displaySummary();



let couleur = ['vert', 'bleue', 'blanc' ]
couleur.forEach(function (color) {
    console.log(color)
    })

    console.log(couleur[0])
    //vert
    console.log(couleur[1])
    //bleue
    console.log(couleur[2])
    //blanc




    let person = {
  name: "Alice",
  age: 25,
  sentMsg: false,
};

console.log(person);

console.log("--- Exercice 5 ---");

let guests = [
  { name: "Alice", age: 25, sentMsg: false },
  { name: "Bob", age: 30, sentMsg: false },
  { name: "Chloé", age: 16, sentMsg: false },
  { name: "David", age: 42, sentMsg: false },
];

console.log(guests);

console.log("--- Exercice 6 ---");

function sendInvitations(people) {
  people.forEach(function (guest) {
    if (guest.age >= 18) {
      guest.sentMsg = true;
    }
  });

  let minors = [];
  people.forEach(function (guest) {
    if (guest.sentMsg === false) {
      minors.push(guest.name);
    }
  });

  console.log(
    `Tous les messages ont été envoyés, sauf aux personnes mineures suivantes : ${minors.join(", ")}`,
  );
}

sendInvitations(guests);
