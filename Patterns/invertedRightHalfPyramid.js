let n = 4;
for(let i=1;i<=n;i++){
    let star = "";
    //space
    for(j=1;j<=n-i;j++){
        star += " ";
    }

    //Star
    for(let k=1;k<=i;k++){
        star += "*";
    }
    
    console.log(star);
}


//    *
//   **
//  ***
// ****