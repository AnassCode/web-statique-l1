const tab = [1,2,3,2,"dupont"];

console.log(tab.indexOf(1));
console.log(tab.indexOf(2,2));
console.log(tab.indexOf("dupond"));

//---------

const tab_2 = [1,2,3,4,'2','dupont'];

const nbOccurenceNumber = (valeur)=>{
    let nb = 0;
    for(let index=0; index<tab_2.length; index++){
    
        if(tab_2[index] === valeur){
            nb = nb + 1;
        }
    }
    return nb;
}
console.log(`le nombre de 2 = ${nbOccurenceNumber(2)}`);
console.log(`le nombre de 1 = ${nbOccurenceNumber(1)}`);
console.log(`le nombre de toto = ${nbOccurenceNumber('toto') ? "nb" : "ff"}`);

// tab.push(5);
// tab.pop();

// let u = 3;
// console.log(`la valeur de u vaut ${u}`)  //afficher la valeur dans le terminale

// console.log(`les valeurs du tableau sont ${tab}`) 
// console.log(tab);
// console.log(tab.length);
// console.log(`la valeur à l'index zéro vaut ${tab[0]}`)
