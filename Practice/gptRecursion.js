// Print 1 to N
const print1toN = (n) =>{
    if(n==0){
        return n;
    }
    print1toN(n-1);
    console.log(n);
    return;
}
// print1toN(10);


// Print N to 1
const printNto1 = (n) =>{
    if(n==0){
        return n;
    }
    console.log(n);
    printNto1(n-1);
}
// printNto1(10);



// Sum of N numbers
const sumOfN = (n)=>{
    if(n==0){
        return n;
    }

    return n+sumOfN(n-1);
}
// console.log(sumOfN(5));



// Factorial
const fact = (n) =>{
    if(n==0 || n==1){
        return n
    }
    return n*fact(n-1);
}
// console.log(fact(5));



// Power(x,n)
const power = (x,n) =>{
    if(n==0){
        return 1;
    }
    return x*power(x,n-1);
}
// console.log(power(2,3));



// Sum of array
const sumOfArray = (arr,i)=>{
    if(i==arr.length){
        return 0;
    }
    return arr[i] + sumOfArray(arr,i+1);
}
// let arr = [1,2,3,4,5];
// console.log(sumOfArray(arr,0));



// Maximum element
const maxElement = (arr,i)=>{
    if(i==arr.length){
        return arr[0];
    }
    return Math.max(arr[i],maxElement(arr,i+1));
}
// let arr = [1,2,9,3,4,5];
// console.log(maxElement(arr,0));



// Minimum element
const minElement = (arr,i) =>{
    if(i==arr.length){
        return arr[0];
    }
    return Math.min(arr[i],minElement(arr,i+1));
}
// let arr = [9,2,3,4,5];
// console.log(minElement(arr,0));



// Reverse array
const reverseArray = (arr,i)=>{
    if(i==arr.length){
        return 0;
    }
    return reverseArray(arr,i+1) + arr[i] + " ";
}
// let arr = [1,2,3,4,5];
// console.log(reverseArray(arr,0));



// Check sorted array
const isSort = (arr) => {
    
}