function creaElementi(ingredients, measures, instructions, glass) {
    const divIngredients = document.querySelector("#box-ingredients");
    const divInstructions = document.querySelector("#box-instructions");
    const divGlass = document.querySelector("#box-glass");

    //creazione e aggiunta paragrafi di ingredienti e misure
    let divParagraph = document.createElement("div");
    divParagraph.id = "box-paragraph"

    for (let i = 0; i < ingredients.length; i++) {
        let pIngredient = document.createElement("p");

        if (measures[i]) {
            pIngredient.textContent = measures[i];
        }
        let textIngredient = document.createTextNode(`${ingredients[i]}`);
        pIngredient.appendChild(textIngredient);

        divParagraph.appendChild(pIngredient);
    }
    divIngredients.appendChild(divParagraph);

    //istruzioni
    let pInstructions = document.createElement("p");
    pInstructions.textContent = instructions;
    divInstructions.appendChild(pInstructions);

    //bicchiere
    let pGlass = document.createElement("p");
    pGlass.textContent = glass;
    divGlass.appendChild(pGlass);
}

async function fetchCocktailId(linkJson) {
    let keyIngredient = 2;
    let margarita = await fetch(linkJson);
    let margaritaJson = await margarita.json();

    const ingredients = [];
    const measures = [];
    for (let i = 0; i < 15; i++) {
        let ingredient = margaritaJson["drinks"][0][`strIngredient${i}`];
        if (ingredient) {
            ingredients.push(ingredient);
        }

        let measure = margaritaJson["drinks"][0][`strMeasure${i}`];
        if (measure) {
            measures.push(measure);
        }
    }
    let instructions = margaritaJson.drinks[0].strInstructions;
    let glass = margaritaJson.drinks[0].strGlass;
    creaElementi(ingredients, measures, instructions, glass);
}