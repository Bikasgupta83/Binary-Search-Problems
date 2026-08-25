const matrix180Degree = (mat) => {
    let result = [];
    for (let i = 0; i < mat.length; i++) {
        let temp = [];
        for (let j = mat[0].length - 1; j >= 0; j--) {
            temp.push(mat[i][j]);
        }
        result.push(temp);
    }
    console.log(result);
}
// let mat = [
//     [1, 2, 3],
//     [4, 5, 6],
//     [7, 8, 9]
// ]
// matrix180Degree(mat);



let words = ["eat", "tea", "tan", "ate", "nat", "bat"];
const anagramGrouping = (words) =>{
    let group = new Map();

    for(let word of words){
        let sort = word.split("").sort().join("");

        if(group.has(sort)){
            group.get(sort).push(word);
        }else{
            group.set(sort,[word]);
        }
    }
    console.log(group.values());
}
// anagramGrouping(words);




const pyramid = (n) =>{
    for(let i=1;i<=n;i++){
        let star = "";

        //space
        for(let j=1;j<=n-i;j++){
            star += " ";
        }

        //star
        for(let j=1;j<=2*(i)-1;j++){
            star += "*";
        }

        console.log(star);
    }
}
// pyramid(5);




const firstOccurence = (arr,targer) =>{
    let low = 0;
    let high = arr.length-1;
    let ans = -1;

    while(low <= high){
        let mid = Math.floor((low+high)/2);

        if(arr[mid]==targer){
            high=mid-1;
            ans = mid;
        }else if(arr[mid] >= targer){
            high = mid-1;
        }else{
            low = mid+1;
        }
    }
    return ans;
}
// let arr = [1,2,2,2,3,3,3,4,5];
// console.log(firstOccurence(arr,3));




const duplicateSet = (arr) =>{
    let seen = new Set();
    let result = [];

    for(let i=0;i<arr.length;i++){
        if(seen.has(arr[i])){
            result.push(arr[i]);
        }else{
            seen.add(arr[i]);
        }
    }
    console.log(result);
}
// let arr = [1,2,3,2,4,3,5];
// duplicateSet(arr);



// let mat = [
//     [1, 2, 3, 4],
//     [5, 6, 7, 8],
//     [9, 10, 11, 12]
// ];

// let result = [];

// for (let i = 0; i < mat[0].length; i++) {
//     let temp = [];

//     for (let j = mat.length - 1; j >= 0; j--) {
//         temp.push(mat[j][i]);
//     }

//     result.push(temp);
// }
// console.log(result);

// (2,0)(1,0)(0,0)
// (2,1)(1,1)(0,1)
// (2,2)(1,2)(0,2)
// (2,3)(1,3)(0,3)



// let students = [
//     { name: "Abhshek", grade: "A" },
//     { name: "Suresh", grade: "B" },
//     { name: "Naresh", grade: "C" },
//     { name: "Gagan", grade: "A" },
//     { name: "Atharva", grade: "B" },
// ]


// // group by grade 
// let res= {
//   A:["Abhishek","Gagan"],
//   B:["Atharva","Suresh"],
//   C:["Naresh"]
// }

// let result = {};
// students.map((ele)=>{
//     if(result[ele.grade]){
//         result[ele.grade].push(ele.name);
//     }else{
//         result[ele.grade] = [ele.name];
//     }
// })
// console.log(result);




//###################################### Recursion #################################
// print 1 to N
const print1toN = (n,i) =>{
    if(i>=n){
        console.log(n)
        return n;
    }
    console.log(i);
    print1toN(n,i+1);
}
// print1toN(5,1);



// print N to 1
const printNto1 = (n) =>{
    if(n<=1){
        console.log(n);
        return n;
    }
    console.log(n);
    printNto1(n-1)
}
// printNto1(5);


const power = (base,expo)=>{
    if(expo == 0){
        return 1;
    }
    return base*power(base,expo-1);
}
// console.log(power(2,3));


const factorial = (n) =>{
    if(n == 1){
        return 1;
    }
    return n*factorial(n-1);
}
// console.log(factorial(5));

const subSet = (arr,i,result) =>{
    if(i==arr.length){
        console.log(result);
        return;
    }

    result.push(arr[i]);
    subSet(arr,i+1,result);
    result.pop();
    subSet(arr,i+1,result);
}
// subSet([1,2,3],0,[]);


const sumDigit = (n) =>{
    if(n < 10){
        return n;
    }

    return (n%10) + sumDigit(Math.floor(n/10));
}
// console.log(sumDigit(123));


const reverseArray = (arr,i,ans) =>{
    if(i<0){
        console.log(ans);
        return;
    }

    ans.push(arr[i]);
    return reverseArray(arr,i-1,ans);
}
// let arr = [1,2,3,4];
// reverseArray(arr,arr.length-1,[])



// const fibo = (n) =>{

//     if(n==0||n==1){
//         return n;
//     }

//     return fibo(n-1)+fibo(n-2);
// }
// console.log(fibo(5));



const