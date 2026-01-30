function tri_tab(t){
    let tmp = 0;
    for(let i = 0; i < t.length-1; i++){
      for(let j = t.length-1; i > 0; i--){
        if((t[i]%2 != 0)&&(t[j]%2 == 0)){
          t[i]=tmp;
          t[i]=t[j];
          t[j]=tmp;
          }else if((t[i]%2 != 0)&&(t[j]%2 != 0)){
            t[j-1]=t[i];
            }else if ((t[i]%2 == 0)&&(t[j]%2 == 0)){
              t[i+1]=t[j];
              }
        }
      }
      return t;
    }
    
  const tab = [1, 2, 3, 4, 5, 6, 7, 8, 9];
  console.log(tri_tab(tab));