let n = 4;
let one = 1;
let zero = 0;
for(let i=1;i<=n;i++){
    let num="";
    for(let j=1;j<=i;j++){
        let sum = i+j;
        if(sum%2==0){
            num+=one;
        }else{
            num+=zero;
        }
    }
    console.log(num);
}

// 1
// 01
// 101
// 0101