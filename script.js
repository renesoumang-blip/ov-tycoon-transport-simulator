
const game = {
    company: "Mijn Vervoer BV",
    money: 300,
    ships: 0,
    concessions: 0
};

function updateGame() {
    document.getElementById("company-name").textContent =
        game.company;

    document.getElementById("money").textContent =
        "€" + game.money;

document.getElementById("balance").textContent = 
       "€" + game.money;
   

 document.getElementById("ships").textContent =
        game.ships;

    document.getElementById("concessions").textContent =
        game.concessions;
}

function changeCompany() {
    const name = prompt("Wat wordt de naam van je vervoersbedrijf?");

    if (name && name.trim() !== "") {
        game.company = name.trim();
        updateGame();
    }
}

updateGame();
