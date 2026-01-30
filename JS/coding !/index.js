function recherche(lettre, mot) {
  let compteur = 0;
  for (let i = 0; i < mot.length; i++) {
    if (mot[i] == lettre) {
      compteur++;
    }
  }
  return compteur;
}
console.log(recherche("a", "ananas"));

const recherche_2 = function (char, mot) {
    let nb = 0;
    for (let i = 0; i< mot.length ; i++) {
        if (mot[i] == char) {
            nb = nb + 1;
        }
    }
    return nb;
}
console.log(recherche_2('i',"mississippi"));

const action = function (tab) {
  let i = 0,
    j = tab.length - 1;
  while (i < j) {
    if (tab[i] <= 0) {
      i++;
    } else {
      let tmp = tab[i];
      tab[i] = tab[j];
      tab[j] = tmp;
      j--;
    }
  }

  return tab;
}
const surprise = action([-1, 1, -2, 10, 3]);
console.log(surprise);
