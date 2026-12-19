let Barbatos = {
    name: "Barbatos",
    health: 100,
    attack: 75,
    accurate: 0.7
};

let Morax = {
    name: "Morax",
    health: 150,
    attack: 95,
    accurate: 0.3
};

function precision(personnage) {
    let hasard = Math.random();

    if (hasard < personnage.accurate) {
        return true;
    } else {
        return false;
    }
}

function attaquer(attaquant, defenseur) {
    console.log(attaquant.name + " attaque " + defenseur.name);

    if (precision(attaquant)) {
        defenseur.health = Math.max(
            0,
            defenseur.health - attaquant.attack
        );

        console.log("L'attaque frappe !");
        console.log(defenseur.name + " perd " + attaquant.attack + " PV");
    } else {
        console.log("L'attaque a été esquivée !");
    }

    console.log("PV restants de " + defenseur.name + " : " + defenseur.health);
}

// COMBAT : 2 premiers tours
for (let tour = 1; tour <= 2; tour++) {
    console.log("----- TOUR " + tour + " -----");

    if (Barbatos.health > 0 && Morax.health > 0) {
        attaquer(Barbatos, Morax);
    }

    if (Morax.health > 0 && Barbatos.health > 0) {
        attaquer(Morax, Barbatos);
    }
}

// 2 TOURS SUPPLEMENTAIRES
for (let tour = 3; tour <= 4; tour++) {
    console.log("----- TOUR " + tour + " -----");

    if (Morax.health > 0 && Barbatos.health > 0) {
        attaquer(Morax, Barbatos);
    }

    if (Barbatos.health > 0 && Morax.health > 0) {
        attaquer(Barbatos, Morax);
    }
}

console.log("----- FIN DU COMBAT -----");

if (Morax.health > 0 && Barbatos.health <= 0) {
    console.log("Morax a gagné !");
} else if (Barbatos.health > 0 && Morax.health <= 0) {
    console.log("Barbatos a remporté la victoire !");
} else {
    console.log("Le combat se termine sans vainqueur !");
}









