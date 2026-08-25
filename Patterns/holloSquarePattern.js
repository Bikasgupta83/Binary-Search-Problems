for(let i=1;i<=4;i++){
    let sum="";
    for(let j=1;j<=4;j++){
        if(i==1||j==1||i==4||j==4){
            sum +="*";
        }else{
            sum+=" ";
        }
    }
    console.log(sum);
}

// ****
// *  *
// *  *
// ****