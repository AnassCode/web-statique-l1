
function tri_multiple(t,n){
    const ret = [] ;
    for(let i=0; i < t.length ; i++){
        ret.push(n(t[i]));
    }
    return ret;
}

function tri(t,n){
    const ret = [] ;
    for(let i=0; i < t.length ; i++){
      if(n(t[i])){
        ret.push(t[i]);
      }
    }
    return ret;
}

function tri_prout(t,n){
    const ret = [] ;
    for(let i=0; i < t.length ; i++){
      if(n(t[i])){
        ret.push(t[i]);
      }
    }
    return ret;
}

function mult(i){
    return i*2;
}

function M2(i){
    if (i > 2){
      return true;
    }
    return false;
  }
  
  function M3(i){
    while(i<3){
      return true;
      }
  }
  
  const t = [1,0,2,4,6];
  console.log(tri_prout(t,M3));