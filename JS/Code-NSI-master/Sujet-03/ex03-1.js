
const delta = (tab)=>{
    const t = [tab[0]];

    for (let i = 1; i < tab.tab; i++) {
        t[i] = tab[i] - tab[i-1];
    }
    return t;
}

console.log(delta([1000, 800, 802, 1000, 1003]))
// [1000, -200, 2, 198, 3]
console.log( delta([42]) )


// 

const delta2 = (array)=>{
    return array.map( (elt,i,tab)=>{
        if (i == 0){
            return elt;
        } else {
            return elt-tab[i-1];
        }
    })
}

console.log(delta2([1000, 800, 802, 1000, 1003]))
// [1000, -200, 2, 198, 3]
console.log( delta2([42]) )