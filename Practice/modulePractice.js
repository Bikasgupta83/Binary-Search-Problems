// const students = [
//     {
//         name: "Atharva",
//         age: 21,
//         department: "CSE",
//         marks: 85,
//         feesPaid: 50000,
//         skills: ["JavaScript", "React"]
//     },
//     {
//         name: "Rahul",
//         age: 22,
//         department: "IT",
//         marks: 72,
//         feesPaid: 45000,
//         skills: ["Python", "SQL"]
//     },
//     {
//         name: "Priya",
//         age: 20,
//         department: "CSE",
//         marks: 91,
//         feesPaid: 55000,
//         skills: ["JavaScript", "Node.js"]
//     },
//     {
//         name: "Sneha",
//         age: 23,
//         department: "ECE",
//         marks: 64,
//         feesPaid: 40000,
//         skills: ["C", "Embedded"]
//     },
//     {
//         name: "Rohan",
//         age: 21,
//         department: "IT",
//         marks: 88,
//         feesPaid: 48000,
//         skills: ["Java", "SQL"]
//     },
//     {
//         name: "Neha",
//         age: 22,
//         department: "CSE",
//         marks: 76,
//         feesPaid: 52000,
//         skills: ["Python", "Machine Learning"]
//     },
//     {
//         name: "Vishal",
//         age: 24,
//         department: "ME",
//         marks: 58,
//         feesPaid: 35000,
//         skills: ["AutoCAD", "C"]
//     },
//     {
//         name: "Ananya",
//         age: 20,
//         department: "IT",
//         marks: 95,
//         feesPaid: 50000,
//         skills: ["JavaScript", "React", "Node.js"]
//     },
//     {
//         name: "Karan",
//         age: 23,
//         department: "ECE",
//         marks: 81,
//         feesPaid: 42000,
//         skills: ["Python", "IoT"]
//     },
//     {
//         name: "Meera",
//         age: 21,
//         department: "CSE",
//         marks: 69,
//         feesPaid: 51000,
//         skills: ["HTML", "CSS", "JavaScript"]
//     }
// ];



// print name of student whose marks is above 80%
// let studentMarks = students.filter((ele)=>{return ele.marks > 80}).map((ele)=>ele.name);
// console.log(studentMarks);





//Average marks of CSE student marks
// let avg = students
//     .filter((ele) => { return ele.department === "CSE" })
//     .reduce((acc,curr,idx,arr) => { return acc + curr.marks / arr.length  }, 0);

// console.log(avg);




// print name of student whose Fees is above 45000
// let studentFees = students.filter((ele)=>{return ele.feesPaid > 45000}).map((ele)=>ele.name);
// console.log(studentFees);





//total fees paid , marks > 75
// let studentMarks = students.filter((ele)=>{return ele.marks > 75}).reduce((acc,curr,idx,arr)=>{return acc+curr.feesPaid},0);
// console.log(studentMarks);




//print studen name whise department CSE and score above 80 marks
// let marks = students
//     .filter((ele) => { return ele.department === "CSE" && ele.marks > 80})
//     .map((ele)=>ele.name);

// console.log(marks);





// let library = {
//     name: "Accio",
//     location: "Pune",

//     sections: [
//         {
//             name: "Science",
//             floor: 1,

//             books: [
//                 {
//                     title: "Concepts of Physics",
//                     author: {
//                         name: "HC Verma",
//                         country: "India"
//                     },
//                     price: 500,
//                     ratings: [4, 5, 5]
//                 },
//                 {
//                     title: "Understanding Physics",
//                     author: {
//                         name: "DC Pandey",
//                         country: "India"
//                     },
//                     price: 450,
//                     ratings: [4, 4, 5]
//                 }
//             ]
//         },

//         {
//             name: "Mathematics",
//             floor: 2,

//             books: [
//                 {
//                     title: "Mathematics",
//                     author: {
//                         name: "RD Sharma",
//                         country: "India"
//                     },
//                     price: 600,
//                     ratings: [5, 4, 4]
//                 },
//                 {
//                     title: "Higher Algebra",
//                     author: {
//                         name: "Hall and Knight",
//                         country: "UK"
//                     },
//                     price: 750,
//                     ratings: [5, 5, 4]
//                 }
//             ]
//         },

//         {
//             name: "Programming",
//             floor: 3,

//             books: [
//                 {
//                     title: "JavaScript: The Good Parts",
//                     author: {
//                         name: "Douglas Crockford",
//                         country: "USA"
//                     },
//                     price: 800,
//                     ratings: [5, 4, 5]
//                 },
//                 {
//                     title: "You Don't Know JS",
//                     author: {
//                         name: "Kyle Simpson",
//                         country: "USA"
//                     },
//                     price: 700,
//                     ratings: [4, 5, 5]
//                 }
//             ]
//         }
//     ]
// };


// let titles = library.sections
//     .map((ele)=>
//         {
//             return ele.books.filter((val)=>
//                  val.price > 500)
//             .map((ele)=>ele.title)
//         });
// console.log(titles);



// let totalPriceMath = library.sections
//     .filter((ele) => ele.name === "Mathematics")
//     .reduce((acc, curr) => {
//         return acc + curr.books.reduce((sum, book) => {
//             return sum + book.price;
//         }, 0);
//     }, 0);

// console.log(totalPriceMath);



//###################################### SET #################################


// 1. Remove Duplicates

const removeDuplicate = (arr) => {
    let set = new Set(arr);
    console.log(set);
}

// removeDuplicate([1, 2, 2, 3, 4, 4, 5])




const commonElement = (arr1, arr2) => {
    let set = new Set(arr1);
    let common = [];

    for (let val of arr2) {
        if (set.has(val)) {
            common.push(val);
        }
    }

    console.log(common);
}

// commonElement([1,2,3,4,5,6],[5,6,7,3,2,1]);



//###################################### MAP #################################


const firstRepeated = (arr) => {
    let seen = new Map();

    for (let item of arr) {
        if (seen.has(item)) {
            return item;
        }
        seen.set(item);
    }

    return -1
}

// console.log(firstRepeated([5,3,1,4,3,5])); // 3
// console.log(firstRepeated([5,3,2,4,5,3])) // 5




const mostFreqElement = (arr) => {
    let seen = new Map();
    let max = 0;
    let result;

    for (let item of arr) {
        if (seen.has(item)) {
            seen.set(item, seen.get(item) + 1);
        } else {
            seen.set(item, 1);
        }
    }

    for (let [key, value] of seen) {
        if (value > max) {
            max = value;
            result = key;
        }
    }

    console.log(`${result} -> ${max}`);

}

// mostFreqElement([1, 1, 1, 1, 2, 2, 3, 3, 4]);

const firstNonReapeatingCh = (string) => {
    let seen = new Map();

    for (let str of string) {
        if (seen.has(str)) {
            seen.set(str, seen.get(str) + 1);
        } else {
            seen.set(str, 1);
        }
    }

    for (let [key, value] of seen) {
        if (value === 1) {
            console.log(key);
            break;
        }
    }
}

// firstNonReapeatingCh("aabbcdde");



let data = [
    { name: "Brijesh", city: "Pune" },
    { name: "Brijesh", city: "Delhi" },
    { name: "Abhishek", city: "Chandigarh" },
    { name: "Mahesh", city: "Mumbai" }
]


const groupByName = (datas) => {
    let group = new Map();

    for (let data of datas) {
        if (!group.has(data["name"])) {
            group.set(data["name"], [data.city]);
        } else {
            group.get(data.name).push(data.city);
        }
    }
    console.log(group);
}

// groupByName(data);




// const groupByChar = (arr) =>{
//     let group = new Map();

//     for(let word of arr){
//         let ch = word.charAt(0);

//         if(!(group.has(ch))){
//             group.set(ch,[word]);
//         }else{
//             group.get(ch).push(word);
//         }
//     }

//     console.log(group);
// }

// groupByChar(["apple","ant","ball","bat","cat"]);



//###################################### Pattern #################################

const rightTriangle = (n) => {
    for (let i = 1; i <= n; i++) {
        let star = "";
        for (let j = 1; j <= i; j++) {
            star += "* ";
        }
        console.log(star);
    }
}
// rightTriangle(4);



const invertRightTriangle = (n) => {
    for (let i = 1; i <= n; i++) {
        let star = "";
        for (let j = 1; j <= n - i + 1; j++) {
            star += "* ";
        }
        console.log(star);
    }
}
// invertRightTriangle(4);


// Increasing Number Triangle
const increasingNumberTriangle = (n) => {
    for (let i = 1; i <= n; i++) {
        let num = "";
        for (let j = 1; j <= i; j++) {
            num += j + " ";
        }
        console.log(num);
    }
}
// increasingNumberTriangle(4);


// Same Number Triangle
const sameNumberTriangle = (n) => {
    for (let i = 1; i <= n; i++) {
        let num = "";
        for (let j = 1; j <= i; j++) {
            num += i + " ";
        }
        console.log(num);
    }
}
// sameNumberTriangle(4);



// 6. Right-Aligned Triangle
const rightAlignedTriangle = (n) => {
    for (let i = 1; i <= n; i++) {
        let star = "";

        //space
        for (let j = 1; j <= n - i; j++) {
            star += " ";
        }

        //star
        for (let j = 1; j <= i; j++) {
            star += "*";
        }

        console.log(star);
    }
}

// rightAlignedTriangle(4);


// 7. Inverted Right-Aligned Triangle
const invertRightAlignedTriangle = (n) => {
    for (let i = 1; i <= n; i++) {
        let star = "";

        //space
        for (let j = 1; j <= i - 1; j++) {
            star += " ";
        }

        //star
        for (let j = 1; j <= n - i + 1; j++) {
            star += "*";
        }

        console.log(star);
    }
}

// invertRightAlignedTriangle(4);


// Pyramid
const pyramid = (n) => {
    for (let i = 1; i <= n; i++) {
        let star = " ";

        //space
        for (let j = 1; j <= n - i; j++) {
            star += " ";
        }

        //star
        for (let j = 1; j <= (n + i) - (n - i + 1); j++) {
            star += "*";
        }

        console.log(star);
    }
}
// pyramid(5);



// 9. Inverted Pyramid
const invertedPyramid = (n) => {
    for (let i = 1; i <= n; i++) {
        let star = "";

        // spaces
        for (let j = 1; j <= i - 1; j++) {
            star += " ";
        }

        // stars
        for (let j = 1; j <= 2 * (n - i) + 1; j++) {
            star += "*";
        }

        console.log(star);
    }
};

// invertedPyramid(5);



// . Floyd's Triangle
const floydTriangle = (n) => {
    let num = 1;
    for (let i = 1; i <= n; i++) {
        let pattern = " ";

        for (let j = 1; j <= i; j++) {
            pattern += num;
            num++;
        }

        console.log(pattern);
    }
}
// floydTriangle(4);


// 16. Hollow Square
const hollowSqare = (n) => {
    for (let i = 1; i <= n; i++) {
        let star = "";
        for (let j = 1; j <= n; j++) {
            if (i == 1 || i == n || j == 1 || j == n) {
                star += "*";
            } else {
                star += " ";
            }
        }
        console.log(star);
    }
}
// hollowSqare(4);

// Hollow Triangle
const hollowRightTriangle = (n) => {
    for (let i = 1; i <= n; i++) {
        let star = "";

        for (let j = 1; j <= i; j++) {
            if (j === 1 || j === i || i === n) {
                star += "*";
            } else {
                star += " ";
            }
        }

        console.log(star);
    }
};

// hollowRightTriangle(5);




//###################################### Matrix #################################



// Q1. Snake Matrix Traversal
const snakeMatrixTraversal = (mat) => {
    for (let i = 0; i < mat.length; i++) {
        let result = "";
        if (i % 2 == 0) {
            for (let j = 0; j < mat[0].length; j++) {
                result += mat[i][j] + " ";
            }
        } else {
            for (let j = mat[0].length - 1; j >= 0; j--) {
                result += mat[i][j] + " ";
            }
        }

        console.log(result);
    }
}
// let mat = [
//     [1, 2, 3, 4],
//     [4, 5, 6, 7],
//     [8, 9, 10, 11]
// ];
// snakeMatrixTraversal(mat);



// Find Maximum Element in a Matrix
const maxElement = (mat) => {
    let max = mat[0][0];
    for (let i = 0; i < mat.length; i++) {
        for (let j = 0; j < mat[0].length; j++) {
            if (mat[i][j] > max) {
                max = mat[i][j];
            }
        }
    }
    console.log("Maximum Element is : ", max);
}
// let mat = [
//     [10, 4, 7],
//     [3, 25, 8],
//     [12, 6, 55]
// ]
// maxElement(mat);



// Q3. Search an Element in a Matrix
const searchElement = (mat, target) => {
    for (let i = 0; i < mat.length; i++) {
        for (let j = 0; j < mat[0].length; j++) {
            if (mat[i][j] === target) {
                console.log(`Found at index of : ${i},${j}`);
            }
        }
    }
}
// mat = [
//     [1, 2, 3],
//     [4, 5, 6],
//     [7, 8, 9]
// ];

// searchElement(mat,9);



// Q4. Spiral Traversal of Matrix
const spiralMatrix = (mat) => {
    let top = 0;
    let right = mat[0].length - 1;
    let bottom = mat.length - 1;
    let left = 0;
    let ans = [];

    while (left <= right && top <= bottom) {

        // Top row
        for (let j = left; j <= right; j++) {
            ans.push(mat[top][j]);
        }
        top++;

        // Right column
        for (let i = top; i <= bottom; i++) {
            ans.push(mat[i][right]);
        }
        right--;

        // Bottom row
        if (left <= right) {
            for (let j = right; j >= left; j--) {
                ans.push(mat[bottom][j]);
            }
            bottom--;
        }

        // Left column
        if (top <= bottom) {
            for (let i = bottom; i >= top; i--) {
                ans.push(mat[i][left]);
            }
            left++;
        }
    }

    console.log(ans.join(" "));
};

// let mat = [
//     [1, 2, 3, 4],
//     [5, 6, 7, 8],
//     [9, 10, 11, 12]
// ];

// spiralMatrix(mat);




// Q5. Transpose of a Matrix
const transposeMat = (mat) => {
    for (let i = 0; i < mat.length; i++) {
        let result = "";
        for (let j = 0; j < mat[0].length; j++) {
            result += mat[j][i] + " ";
        }
        console.log(result);
    }
}
// let mat = [
//     [1, 2, 3],
//     [4, 5, 6],
//     [7, 8, 9]
// ]
// transposeMat(mat);



// Q6. Boundary Traversal
const boundaryTraversal = (mat) => {
    let n = mat.length - 1;
    let m = mat[0].length - 1;

    for (let i = 0; i <= n; i++) {
        let result = "";
        for (let j = 0; j <= m; j++) {
            if (i == n || j == m || i == 0 || j == 0) {
                result += mat[i][j] + " ";
            } else {
                result += " ";
            }
        }
        console.log(result);
    }

}
// let mat = [
//     [1, 2, 3, 4],
//     [5, 6, 7, 8],
//     [9, 10, 11, 12]
// ]

// boundaryTraversal(mat);




// Q7. Row Having Maximum Number of 1s
const maximumNumber1s = (mat) => {
    let map = new Map();
    for (let i = 0; i < mat.length; i++) {
        let count = 0;
        for (let j = 0; j < mat[0].length; j++) {
            if (mat[i][j] === 1) {
                count++;
            }
        }
        map.set(i, count);
    }

    let max = 0;
    let result;
    for (let [key, value] of map) {
        if (value > max) {
            max = value;
            result = key;
        }
    }
    console.log(result);

}
// let mat = [
//     [0, 1, 1, 1],
//     [1, 1, 1, 1],
//     [0, 0, 1, 1],
//     [1, 1, 1, 1]
// ]
// maximumNumber1s(mat);




// Q13. Print All Subarrays of Size K
const subArrays = (arr, k) => {
    let ans = [];

    for (let i = 0; i <= arr.length - k; i++) {
        let temp = [];

        for (let j = i; j < i + k; j++) {
            temp.push(arr[j]);
        }

        ans.push(temp);
    }

    console.log(ans);
};

// let arr = [1, 4, 5, 6, 7];
// let k = 2;

// subArrays(arr, k);


//###################################### Binary #################################

const binarySearch = (arr, target) => {
    let low = 0;
    let high = arr.length - 1;

    while (low <= high) {
        let mid = Math.floor((low + high) / 2);

        if (arr[mid] > target) {
            high = mid - 1;
        } else if (arr[mid] < target) {
            low = mid + 1;
        } else {
            return mid;
        }
    }
}
// console.log(binarySearch([1,2,3,4,5],4));


//###################################### MAP #################################



// 19. Group Anagrams - Group words that are anagrams

const anagrams = (words) => {
    let map = new Map();

    for (let word of words) {
        let key = word.split("").sort().join("");

        if (map.has(key)) {
            map.get(key).push(word);
        } else {
            map.set(key, [word]);
        }
    }
    console.log(map.values());
}
// let words = ["eat", "tea", "tan", "ate", "nat", "bat"];
// anagrams(words);





//###################################### Recursion #################################

const print1toN = (n, i) => {
    if (i > n) {
        return;
    }
    console.log(i);
    return print1toN(n, i + 1);
}
// print1toN(10,1);


const printNto1 = (n) => {
    if (n == 1) {
        console.log(1);
        return;
    }
    console.log(n);
    printNto1(n - 1);
}
// printNto1(5);

const sumOfNth = (n) => {
    if (n == 1) return 1;
    return n + sumOfNth(n - 1);
}
// console.log(sumOfNth(5));

const factorial = (n) => {
    if (n <= 1) {
        return 1;
    }

    return n * factorial(n - 1);
}
// console.log(factorial(5));



//###################################### Bubble Sort #################################

const bubble = (arr) => {
    for (i = 0; i < arr.length - 1; i++) {
        for (let j = 0; j <= arr.length - 1 - i; j++) {
            if (arr[j] > arr[j + 1]) {
                let temp = arr[j];
                arr[j] = arr[j + 1];
                arr[j + 1] = temp;
            }
        }
    }
    console.log(arr);
}
// bubble([5,1,6,2,7,4]);

// Time complexity 1) Best Case - O(n) if sorted
// 2) Average Case - O(n^2)
// 3) Worst Case - O(n^2)
// Space Compexity - O(1);



//###################################### Selection Sort #################################

const selection = (arr) => {
    for (let i = 0; i < arr.length - 1; i++) {
        let min = i;
        for (let j = i + 1; j < arr.length; j++) {
            if (arr[j] < arr[min]) {
                min = j;
            }
        }
        let temp = arr[i];
        arr[i] = arr[min];
        arr[min] = temp;
    }
    return arr;
}
// console.log(selection([5,1,6,2,7,4]));

// Time Complexcity 1) Best Case : O(n^2)
//  2) Average Case : O(n^2)
//  3) Worst Case : O(n^2)
// Space Complexcity - O(1)


//###################################### Insertion Sort #################################

const insertion = (arr) => {
    for (let i = 1; i < arr.length; i++) {

        let key = arr[i];
        let prev = i - 1;

        while (prev >= 0 && arr[prev] > key) {
            arr[prev + 1] = arr[prev];
            prev--;
        }

        arr[prev + 1] = key;

    }

    console.log(arr);
}

// insertion([7,4,5,2]);
// Time Complexcity 1) Best Case - O(n) - Already Sorted
//  2) Average Case - O(n^2)
//  3) Worst Case - O(n^2)
// Space Complexcity - O(1);





//###################################### Merge Sort #################################
const partitionMerge = (arr, st, mid, ed) => {
    let i = st;
    let j = mid + 1;
    let temp = [];

    while (i <= mid && j <= ed) {
        if (arr[i] <= arr[j]) {
            temp.push(arr[i]);
            i++;
        } else {
            temp.push(arr[j]);
            j++;
        }
    }

    while (i <= mid) {
        temp.push(arr[i]);
        i++;
    }

    while (j <= ed) {
        temp.push(arr[j]);
        j++;
    }

    for (let k = 0; k < temp.length; k++) {
        arr[st + k] = temp[k];
    }
}
const merge = (arr, st, ed) => {
    if (st >= ed) return;

    let mid = Math.floor((st + ed) / 2);

    merge(arr, st, mid);
    merge(arr, mid + 1, ed);

    partitionMerge(arr, st, mid, ed);
}
// let arr = [6,5,7,3,8,2];
// merge(arr,0,arr.length-1);
// console.log(arr);;

// Time Complexcity 1) Best Case - O(n logn)
//  2) Average Case - (O(n logn))
//  3) Worst Case - O(n logn)
// Space Complexity - O(n);


//###################################### Quick Sort #################################

const partitionQuick = (arr, st, ed) => {
    let idx = st - 1;
    let pivot = arr[ed];

    for (let j = st; j <= ed - 1; j++) {
        if (arr[j] <= pivot) {
            idx++;
            [arr[j], arr[idx]] = [arr[idx], arr[j]];
        }
    }

    idx++;

    [arr[idx], arr[ed]] = [arr[ed], arr[idx]];

    return idx;
};


const quick = (arr, st, ed) => {
    if (st >= ed) return;

    let pivotIdx = partitionQuick(arr, st, ed);
    quick(arr, st, pivotIdx - 1);
    quick(arr, pivotIdx + 1, ed);
};


// let arr = [6, 5, 7, 3, 8, 2];
// quick(arr, 0, arr.length - 1);
// console.log(arr);






//###################################### Prefix #################################

const prefixSum = (arr) => {
    let prefix = [];
    for (let i = 0; i < arr.length; i++) {
        if (i == 0) {
            prefix[0] = arr[i];
        } else {
            prefix[i] = prefix[i - 1] + arr[i];
        }
    }
    console.log(prefix);
}

// prefixSum([1, 2, 3, 4, 5]); // 1,3,6,10,15



//###################################### Suffix #################################


const suffixSum = (arr) => {
    let suffix = [];
    for (let i = arr.length - 1; i >= 0; i--) {
        if (i == arr.length - 1) {
            suffix[i] = arr[i];
        } else {
            suffix[i] = suffix[i + 1] + arr[i];
        }
    }
    console.log(suffix);
}
// suffixSum([1, 2, 3, 4, 5]); // 5,9,12,14,15
































// ##################### JS2 Revision: Notion ###############

// Q1. What will be the output?
// for(let i = 1; i <= 3; i++) {
//     for(let j = 1; j <= i; j++) {
//         process.stdout.write(j + " ");
//     }
//     console.log();
// }

// 1
// 1 2
// 1 2 3


// Q2. Write code to print this pattern:
// *****
// ****
// ***
// **
// *
// let n=5;
// for(let i=1;i<=n;i++){
//     let star = "";
//     for(let j=1;j<=n-i+1;j++){
//         star += "*";
//     }
//     console.log(star);
// }



// Q3. True/False: In nested loops,
//  the inner loop completes all iterations
//   for each single iteration of the outer loop.

// Ans : - True



// Section 2: Arrays & Strings with Nested Loops
// Q4. Find all pairs in array that sum to target:
// const arr = [2, 4, 3, 5, 7, 8, 1];
// const target = 9;
// let result = [];
// for (let i = 0; i < arr.length-1; i++) {
//     for (let j = i+1; j <= arr.length; j++) {
//         if (arr[i] + arr[j] == target) {
//             result.push([arr[i], arr[j]]);
//         }
//     }
// }
// console.log(result);



// Q5. Check if a string is a palindrome using nested approach (without built-in reverse):
function isPalindrome(str) {
    let ch = str.split("");
    let j=ch.length-1;
    let i = 0;
    let equal = true;
    while(i <= j){
        if(ch[i]==ch[j]){
            i++;
            j--;
        }else{
            equal = false;
            break;
        }
    }

    console.log(equal?"Palindrome":"Not Palindrome");
}
// isPalindrome("racecar");   // Palindrome
// isPalindrome("hello");     // Not
// isPalindrome("madam");     // Palindrome
// isPalindrome("level");     // Palindrome
// isPalindrome("world");     // Not


// Q6. Given array of strings, find all anagram pairs:
const words = ["eat", "tea", "tan", "ate", "nat", "bat"];
// ["eat","tea","ate"]["tan","nat"]["bat"]
const anagramArray = (words) =>{
    let map = new Map();

    for(let word of words){
        let sort = word.split("").sort().join("");
        
        if(map.has(sort)){
            
        }else{
            map.set(sort,[word]);
        }
    }
}
anagramArray(words);