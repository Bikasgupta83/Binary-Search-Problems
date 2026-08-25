
//Star Pattern 

// let n=5;
// let star = "";
// for(let i=1;i<=n;i++){
//     star += "*";
// }
// console.log(star);  //*****





// let n = 3;
// let m = 5;
// for(let i=1;i<=n;i++){
//     let star = " ";
//     for(let j=1;j<=m;j++){
//         star += "*";
//     }
//     console.log(star);
// }
//  *****
//  *****
//  *****




// let n = 3;
// let m = 5;
// for(let i=1;i<=n;i++){
//     let star = " ";
//     for(let j=1;j<=m;j++){
//         star += "#";
//     }
//     console.log(star);
// }
//  #####
//  #####
//  #####






// let n = 3;
// let m = 5;
// for(let i=1;i<=n;i++){
//     let star = " ";
//     let j=1
//     while(j<=m){
//         star+="#";
//         j++;
//     }
//     console.log(star);
// }






// let n = 4, m = 5;
// for (let row = 0; row < n; row++) {
//     let str = "";
//     for (let col = 0; col < m; col++) {

//         if (row % 2 == 0) { //even case
//             str += "#";
//         }

//         if (row % 2 !== 0) { // odd case
//             str += "*";
//         }        
//     }

//     console.log(str);
// }
// #####
// *****
// #####
// *****







// *#*#*#
// *#*#*#
// *#*#*#
// *#*#*#






// let n=5;
// for(let row=1;row<=n;row++){
//     let num = "";
//     for(let col=1;col<=n;col++){
//         num+=col;
//     }
//     console.log(num);
// }
// 12345
// 12345
// 12345
// 12345
// 12345





// print table from 1 to 5
// let n = 5;
// for(let i=1;i<=n;i++){
//     for(let j=1;j<=10;j++){
//         console.log(`${i}X${j}=${i*j}`);
//     }
// }




// let n=5;
// for(let i=0;i<n;i++){
//     let star = "";
//     for(let j=0;j<=i;j++){
//         star +="*";
//     }
//     console.log(star);
// }
// *
// **
// ***
// ****
// *****






// let n=5;
// for(let i=0;i<n;i++){
//     let star="";
//     //Approach 1
//     // for(let j=n;j>i;j--){
//     //     star +="*";
//     // }

//     //Approach 2
//     for(let j=0;j<n-i;j++){
//         star +="*";
//     }
//     console.log(star);
// }
// *****
// ****
// ***
// **
// *





// let n=5;
// for(let i=0;i<n;i++){
//     let ch="";
//     for(let j=0;j<=i;j++){
//         ch += String.fromCharCode(65+j);
//     }
//     console.log(ch);
// }
// A
// AB
// ABC
// ABCD
// ABCDE







// let n=5;
// for(let i=0;i<n;i++){
//     let ch="";
//     for(let j=0;j<=i;j++){
//         ch += String.fromCharCode(65+i);
//     }
//     console.log(ch);
// }
// A
// BB
// CCC
// DDDD
// EEEEE






// let n=5;
// let ch = 65;
// for(let i=0;i<n;i++){
//     let str="";
//     for(let j=0;j<=i;j++){
//         str += String.fromCharCode(ch);
//         ch++;
//     }
//     console.log(str);
// }
// A
// BC
// DEF
// GHIJ
// KLMNO








// let n=5;
// for(let i=0;i<n;i++){
//     let star="";

//     //Space
//     for(let j=0;j<=n-i;j++){
//         star += " " 
//     }

//     // Star
//     for(let j=0;j<=i;j++){
//         star += "*" 
//     }

//     console.log(star);
// }
// //     *
// //    **
// //   ***
// //  ****
// // *****







// let n=4;
// for(let i=0;i<n;i++){
//     let star = "";
//     //space
//     for(let j=0;j<i;j++){
//         star+=" ";
//     }

//     //star
//     for(let j=0;j<n-i;j++){
//         star +="*";
//     }
//     console.log(star);
// }
// // *****
// //  ****
// //   ***
// //    **
// //     *








// let n=5;
// for(let i=1;i<=n;i++){
//     let num="";
//     for(let j=1;j<=i;j++){
//         num +=j;
//     }
//     console.log(num);
// }
// // 1
// // 12
// // 123
// // 1234
// // 12345






// 12345
// 1234
// 123
// 12
// 1
// let n=5;
// for(i=1;i<=n;i++){
//     let num="";
//     for(let j=1;j<=n-i+1;j++){
//         num += j;
//     }
//     console.log(num);
// }








// 1
// 22
// 333
// 4444
// 55555
// let n=5;
// for(let i=1;i<=n;i++){
//     let num="";
//     for(let j=1;j<=i;j++){
//         num += i
//     }
//     console.log(num);
// }










// 1
// 21
// 321
// 4321
// 54321
// let n=5;
// for(let i=1;i<=n;i++){
//     let num="";
//     for(let j=i;j>=1;j--){
//         num += j;
//     }
//     console.log(num);
// }




// 1
// 23
// 456
// 78910
// 1112131415
// let n=5;
// let num=1;
// for(let i=1;i<=n;i++){
//     let pattern="";
//     for(let j=1;j<=i;j++){
//         pattern += num;
//         num++;
//     }
//     console.log(pattern);
// }








//     *
//    ***
//   *****
//  *******
// *********

// let n=5;
// for(let i=0;i<n;i++){
//     let star="";

//     //space
//     for(let j=0;j<n-i-1;j++){
//         star += " ";
//     }

//     //star
//     for(let j=0;j<2*i+1;j++){
//         star += "*";
//     }

//     //space
//     for(let j=0;j<n-i-1;j++){
//         star += " ";
//     }

//     console.log(star);
// }








// let n=5;
// for(let i=1;i<=n;i++){
//     let hash = "";

//     //space
//     for(let j=1;j<=n-i;j++){
//         hash += " ";
//     }

//     //hash
//     for(let k=1;k<=i;k++){
//         hash += "#";
//     }

//     console.log(hash);
// }









// *********
//  *******
//   *****
//    ***
//     *

// let n=5;
// for(let i=n;i>=1;i--){
//     let star="";

//     //space
//     for(let j=1;j<=n-i;j++){
//         star += " ";
//     }

//     //star
//     for(let k=1;k<=2*i-1;k++){
//         star +="*";
//     }

//     //space
//     for(let j=1;j<=n-i;j++){
//         star += " ";
//     }

//     console.log(star);
// }










//     1
//    121
//   12321
//  1234321
// 123454321

// let n=5;
// for(let i=1;i<=n;i++){
//     let num="";

//     //space
//     for(let j=1;j<=n-i;j++){
//         num += " ";
//     }

//     //increasing
//     for(let j=1;j<=i;j++){
//         num += j;
//     }

//     //decreasing
//     for(let j=i-1;j>=1;j--){
//         num+=j;
//     }

//     console.log(num);
// }








//     A
//    ABA
//   ABCBA
//  ABCDCBA
// ABCDEDCBA

// let n = 5;

// for (let i = 1; i <= n; i++) {
//     let alphabet = "";

//     // Spaces
//     for (let j = 1; j <= n - i; j++) {
//         alphabet += " ";
//     }

//     // Increasing
//     for (let j = 1; j <= i; j++) {
//         alphabet += String.fromCharCode(64 + j);
//     }

//     // Decreasing
//     for (let j = i - 1; j >= 1; j--) {
//         alphabet += String.fromCharCode(64 + j);
//     }

//     console.log(alphabet);
// }








// *
// **
// ***
// ****
// *****
// ****
// ***
// **
// *

// let n=5;
// //upper Star
// for(let i=1;i<=n;i++){
//     let star="";
//     for(let j=1;j<=i;j++){
//         star += "*";
//     }
//     console.log(star);
// }
// //Lower Star
// for(let i=n-1;i>=1;i--){
//     let star ="";
//     for(let j=1;j<=i;j++){
//         star+="*";
//     }
//     console.log(star);
// }








// 1
// 01
// 101
// 0101
// 10101

// let n=5;
// for(let i=1;i<=n;i++){
//     let num="";

//     for(let j=1;j<=i;j++){

//         //even
//         if((i+j)%2==0){
//             num+="1";
//         }

//         //odd
//         if((i+j)%2!==0){
//             num+="0";
//         }
//     }

//     console.log(num);
// }









// 1
// 2 3
// 4 5 6
// 7 8 9 10
// 11 12 13 14 15

// let n=5;
// let num=1;
// for(let i=1;i<=n;i++){
//     let pattern = "";
//     for(let j=1;j<=i;j++){
//         pattern += num;
//         num++;
//     }
//     console.log(pattern);
// }





// A
// BC
// CDE
// DEFG
// EFGHI
// let n=5;
// for(let i=0;i<n;i++){
//     let pattern = "";
//     for(let j=0;j<=i;j++){
//         pattern += String.fromCharCode(65+i+j);
//     }
//     console.log(pattern);
// }






// A
// BC
// DEF
// GHIJ
// KLMNO
// let n = 5;
// let ch = 65;
// for (let i = 0; i < n; i++) {
//     let pattern = "";
//     for (let j = 0; j <= i; j++) {
//         pattern += String.fromCharCode(ch);
//         ch++;
//     }
//     console.log(pattern);
// }





//       *
//     ***
//   *****
// *******
// let n = 4;

// for (let i = 1; i <= n; i++) {
//     let star = "";

//     // Spaces
//     for (let j = 1; j <= 2 * (n - i); j++) {
//         star += " ";
//     }

//     // Stars
//     for (let j = 1; j <= 2 * i - 1; j++) {
//         star += "*";
//     }

//     console.log(star);
// }










// let n=4;
// for(let i=1;i<=n;i++){
//     let star = "";

//     //space
//     for(let j=1;j<=n-i;j++){
//         star+=" ";
//     }

//     //star
//     for(let j=1;j<=i;j++){
//         star+="*";
//     }
//     console.log(star);
// }






// let n=4;
// for(let i=0;i<n;i++){
//     let star = "";

//     //space
//     for(let j=0;j<=i;j++){
//         star+=" ";
//     }

//     //star
//     for(let j=0;j<=n-i-1;j++){
//         star+="*";
//     }
//     console.log(star);
// }






// let n = 4;
// for (let i = 1; i <= n; i++) {
//     let star = "";

//     //space
//     for (let j = 1; j <= n - i; j++) {
//         star += " ";
//     }

//     //star
//     for (let j = 1; j <= 2 * i - 1; j++) {
//         star += "*";
//     }

//     console.log(star);

// }








//     *
//    * *
//   *   *
//  *     *
// *       *
//  *     *
//   *   *
//    * *
//     *

// let n = 5;

// // Upper Half
// for (let i = 1; i <= n; i++) {
//     let str = "";

//     // Left spaces
//     for (let j = 1; j <= n - i; j++) {
//         str += " ";
//     }

//     // Left star
//     str += "*";

//     // Inner space + Right star
//     if (i > 1) {
//         for (let j = 1; j <= 2 * i - 3; j++) {
//             str += " ";
//         }
//         str += "*";
//     }

//     console.log(str);
// }

// // Lower Half
// for (let i = n - 1; i >= 1; i--) {
//     let str = "";

//     // Left spaces
//     for (let j = 1; j <= n - i; j++) {
//         str += " ";
//     }

//     // Left star
//     str += "*";

//     // Inner space + Right star
//     if (i > 1) {
//         for (let j = 1; j <= 2 * i - 3; j++) {
//             str += " ";
//         }
//         str += "*";
//     }

//     console.log(str);
// }










// let n=5;
// for(let i=0;i<n;i++){
//     let pattern = "";

//     for(let j=0;j<i+1;j++){

//         //even
//         if((i+j)%2===0){
//             pattern += "1";
//         }

//         //odd
//         if((i+j)%2!==0){
//             pattern += "0";
//         }
//     }
//     console.log(pattern);
// }














// let n = 5;
// let rows = Math.ceil(n / 2);

// // Upper Half
// for (let i = 1; i <= rows; i++) {
//     let pattern = "";

//     // Spaces
//     for (let j = 1; j <= rows - i; j++) {
//         pattern += "  ";
//     }

//     // Stars
//     for (let j = 1; j <= 2 * i - 1; j++) {
//         pattern += "* ";
//     }

//     console.log(pattern);
// }

// // Lower Half
// for (let i = rows - 1; i >= 1; i--) {
//     let pattern = "";

//     // Spaces
//     for (let j = 1; j <= rows - i; j++) {
//         pattern += "  ";
//     }

//     // Stars
//     for (let j = 1; j <= 2 * i - 1; j++) {
//         pattern += "* ";
//     }

//     console.log(pattern);
// }





// 1
// 23
// 345
// 4567
// 56789
// let n=5;
// for(let i=1;i<=n;i++){
//     let num="";
//     for(let j=1;j<=i;j++){
//         num+=i+j-1;
//     }
//     console.log(num);
// }




// *****
// *   *
// *   *
// *****
// let n=4,m=5;
// for(let i=1;i<=n;i++){
//     let star="";
//     for(let j=1;j<=m;j++){
//         if(i==1||j==1||i==n||j==m){
//             star+="*";
//         }else{
//             star+=" ";
//         }
//     }
//     console.log(star);
// } 





// 12345
// 1234
// 123
// 12
// 1
// let n=5;
// for(let i=1;i<=n;i++){
//     let num="";
//     for(let j=1;j<=n-i+1;j++){
//         num+=j;
//     }
//     console.log(num);
// }





// 1 
// 2 3 
// 4 5 6 
// 7 8 9 10 
// 11 12 13 14 15 
// let n=5;
// let num=1;
// for(let i=1;i<=n;i++){
//     let pattern="";
//     for(let j=1;j<=i;j++){
//         pattern+=num + " ";
//         num++;
//     }
//     console.log(pattern);
// }








// 1
// 01
// 101
// 0101
// 10101
// let n=5;
// for(let i=1;i<=n;i++){
//     let num="";
//     for(let j=1;j<=i;j++){
//         if((i+j)%2===0){
//             num+="1";
//         }
        
//         if((i+j)%2!==0){
//             num+="0";
//         }
//     }
//     console.log(num);
// }







// *      *
// **    **
// ***  ***
// ********
// ***  ***
// **    **
// *      *

// let n=4;
// for(let i=1;i<=n;i++){
//     let star="";
//     //star
//     for(let j=1;j<=i;j++){
//         star+="*";
//     }

//     //space
//     for(let j=1;j<=2*(n-i);j++){
//         star+=" ";
//     }

//     //star
//     for(let j=1;j<=i;j++){
//         star+="*";
//     }
//     console.log(star);
// }
// for(let i=n-1;i>=1;i--){
//     let star="";
//     //star
//     for(let j=1;j<=i;j++){
//         star+="*";
//     }

//     //space
//     for(let j=1;j<=2*(n-i);j++){
//         star+=" ";
//     }

//     //star
//     for(let j=1;j<=i;j++){
//         star+="*";
//     }
//     console.log(star);
// }








//     *****
//    *****
//   *****
//  *****
// *****
// let n=5;
// for(let i=1;i<=n;i++){
//     let star="";
//     //space
//     for(let j=1;j<=n-i;j++){
//         star+=" ";
//     }

//     //star
//     for(let j=1;j<=n;j++){
//         star+="*";
//     }
//     console.log(star);
// }









const holloStar = (n,m) =>{
    for(let i=1;i<=n;i++){
        let star = "";
        for(let j=1;j<=m;j++){
            if(i==1||j==1||i==n||j==m){
                star+="*";
            }else{
                star+=" ";
            }
        }
        console.log(star);
    }
}
// holloStar(4,4);


const holloRightTriangle = (n) =>{
    for(let i=0;i<n;i++){
        star="";
        for(let j=0;j<=i;j++){
            if(i==j || j==0 || i == n-1){
                star+="*";
            }else{
                star+=" ";
            }
        }
        console.log(star);
    }
}
// holloRightTriangle(5);