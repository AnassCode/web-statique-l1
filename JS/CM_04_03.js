const pizzas = [
  { name: "queen", ingredients: ["🐷", "🍄", "🍅", "🧀"], price: 5 },

  { name: "cheese", ingredients: ["🧀", "🍅"], price: 3 },

  { name: "oriental", ingredients: ["🍅", "🐑", "🍄", "🌶"], price: 5 },

  { name: "royal", ingredients: ["🍅", "🌵"], price: 10 },
];

// const pizza = [];
// for (let i = 0; i < pizzas.length; i++) {
//   pizza.push(pizzas[i]);
// }

// const pizzasAvecFormage = [];
// for (let i = 0; i < pizzas.length; i++) {
//   if (pizzas[i].ingredients.includes("🧀")) {
//     pizzasAvecFormage.push(pizzas[i]);
//   }
// }
// console.log(pizzasAvecFormage);

// let nbr = 0;
// for (let i = 0; i < pizzas.length; i++) {
//   nbr = nbr + pizzas[i].ingredients.length;
// }
// console.log(nbr);

const ingredients = [];
for (let i = 0; j < pizzas.length; i++) {
  const elt = pizzas[i];
  for (let j = 0; j < elt["ingredients"].lenght; j++) {
    const MyIngredient = elt["ingrdients"][j];
    if (!ingredients.includes(MyIngredient)) {
      ingredients.push(MyIngredient);
    }
  }
}
console.log(ingredients.length);
