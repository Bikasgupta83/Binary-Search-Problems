// ###################################### Map #############################


// let arr = [1,2,1,5];

// let mul = arr.map((value,idx,arr)=>{
//     return value*2;
// })

// console.log(mul);








// let arr = [2,3,4,5];

// let mul = arr.map((elem,idx)=>{
//     if((idx+1)%2==0){
//         return elem*2;
//     }else{
//         return elem*3;
//     }
// })

// console.log(mul);









//Return an array consiting name of the person who is eligible to vote,
// person who is greater than or equal to 18 is eligiable

// let person = [
//     {name:"Abishek",age:20},
//     {name:"Ravi",age:17},
//     {name:"Santosh",age:19},
//     {name:"Brijesh",age:21}
// ]

// let personEligible = person.map((ele)=>{
//     if(ele.age >= 18){
//         return ele.name;
//     }
// })

// console.log(personEligible);








// let person = [
//     {name:"Abishek",age:20,address:{city:"Pune",state:"Maharashtra"}},
//     {name:"Ravi",age:17,address:{city:"Lucknow",state:"UP"}},
//     {name:"Santosh",age:19,address:{city:"Dehradun",state:"UK"}}
// ]

// let transForm = person.map((ele,idx)=>{
//     return {
//         name: ele.name,
//         city: ele.address.city
//     }

// })

// console.log(transForm);















// ######################### Filter ###############################


// Filter -> filter is also higher order function.
// Filter takes a callback function ans filter the items of the array
// based on the condition written in callback

// let arr = [2,3,6,7,8];
// let even = arr.filter((ele,idx,arr)=>{
//     if(ele%2==0){
//         return true;
//     }else{
//         return false;
//     }
// })

// console.log(even);









// let person = [
//     { name: "Abishek", age: 20 },
//     { name: "Ravi", age: 17 },
//     { name: "Santosh", age: 19 },
//     { name: "Brijesh", age: 21 }
// ]

// let personEligible = person.filter((ele)=>{
//     if(ele.age >= 18){

//         return true;
//     }else{
//         return false;
//     }
// })

// let names = personEligible.map((ele)=>{
//     return ele.name;
// })

// console.log(names);


// let personEligible = person.filter((ele)=>{  //{ name: 'Abishek', age: 20 }, { name: 'Santosh', age: 19 },{ name: 'Brijesh', age: 21 }
//     if(ele.age >= 18){
//         return true;
//     }
// })

// let names = personEligible.map((ele)=>{
//     return ele.name;
// })

// let personEligible = person
//     .filter((ele)=> ele.age >=18 )
//     .map((ele)=> ele.name);
// console.log(personEligible);












// let library = [
//     {
//         name: "accio1",
//         location: "Pune",
//         books: [
//             {
//                 subject: "physics",
//                 author: "H.C verma"
//             },
//             {
//                 subject: "math",
//                 author: "R.D Sharma"
//             },
//             {
//                 subject: "math2",
//                 author: "R.D Sharma"
//             }
//         ]
//     },
//     {
//         name: "accio2",
//         location: "Delhi",
//         books: [
//             {
//                 subject: "Geography",
//                 author: "M.k bharti"
//             },
//             {
//                 subject: "math",
//                 author: "R.D Sharma"
//             }
//         ]
//     }
// ]

// let filterData = library
//     .filter((ele)=> ele.books.length > 2)
//     .map((ele)=> ele.name);
// console.log(filterData);



// let filterData2 = library.filter((ele)=>{return ele.books.every(emp => emp.subject !== "physics")}).map((ele)=>ele.name);
// console.log(filterData2);


// let filterData2 = library
//     .filter((ele)=>{
//         for(let book of ele.books){
//             if(book.subject == "physics"){
//                 return false;
//             }
//         }
//         return true;
//     })
//     .map((ele)=>{
//         return ele.name;
//     });

// console.log(filterData2);











// ############################# Reduce ##########################

// let arr = [1,2,3,4];
// let output = arr.reduce((prev,curr)=>{
//     return prev*curr;
// })
// console.log(output);





// let library = {
//     name: "accio1",
//     location: "Pune",
//     books: [
//         { subject: "physics", author: "H.C verma", price: 200 },
//         { subject: "math", author: "R.D Sharma", price: 300 },
//         { subject: "math2", author: "R.D Sharma", price: 500 }
//     ]
// };

// let calCulatePrice = (acc, book) => {
//     return acc + book.price;
// };

// let totalPrice = library.books.customReduce(calCulatePrice, 0); 

// console.log(totalPrice);















// let students = [
//     { name: "Abhshek", grade: "A" },
//     { name: "Suresh", grade: "B" },
//     { name: "Naresh", grade: "C" },
//     { name: "Gagan", grade: "A" },
//     { name: "Atharva", grade: "B" },
// ]

// const groupBy = (acc,curr) =>{
//     if(curr.grade in acc){
//         acc[curr.grade].push(curr.name);
//     }else{
//         acc[curr.grade] = [curr.name];
//     }
//     return acc;
// }

// const res = students.reduce(groupBy,{});
// console.log(res);
















let library = [
    {
        name: "accio1",
        location: "Pune",
        books: [
            {
                subject: "physics",
                author: "H.C verma",
                price:200
            },
            {
                subject: "math",
                author: "R.D Sharma",
                price:200
            },
            {
                subject: "math2",
                author: "R.D Sharma",
                price:500
            }
        ]
    },
    {
        name: "accio2",
        location: "Delhi",
        books: [
            {
                subject: "Geography",
                author: "M.k bharti",
                price:500
            },
            {
                subject: "math",
                author: "R.D Sharma",
                price:600
            }
        ]
    }

]



let totalPrice = library.reduce((accum,curr)=>{
    for(let book of curr.books){
        accum += book.price;
    }
    return accum;
},0)
console.log(totalPrice);
