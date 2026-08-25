const factorial = (n) => {
    if (n == 0) {
        return 1;
    }
    return n * factorial(n - 1);
}
// console.log(factorial(1));



const totalSum = (n) => {
    if (n == 1) {
        return 1;
    }

    return n + totalSum(n - 1);
}
// console.log(totalSum(5));



const fibonacci = (n) => {
    if (n == 0 || n == 1) {
        return n;
    }
    return fibonacci(n - 1) + fibonacci(n - 2);
}
// console.log(fibonacci(4)); 




// const isSort = (arr, n) => {
//     if (n == 0 || n == 1) {
//         return true;
//     }

//     return arr[n - 1] >= arr[n - 2] && isSort(arr, n - 1);
// }
// let arr = [1,2,3,4,5];
// console.log(isSort(arr,arr.length));



const binarySearch = (arr, target, startIdx, endIdx) => {
    if (startIdx <= endIdx) {
        let mid = Math.floor((startIdx + endIdx) / 2);
        if (arr[mid] === target) {
            return mid;
        } else if (arr[mid] <= target) {
            return binarySearch(arr, target, mid + 1, endIdx);
        } else {
            return binarySearch(arr, target, startIdx, mid - 1);
        }
    }
}
// let arr = [-1, 0, 3, 5, 9, 12];
// let startIdx = 0, endIdx = arr.length;
// console.log(binarySearch(arr, 5, startIdx, endIdx));



//include and exclude
const subSet = (arr, ans, i) => {
    if (i == arr.length) {
        console.log(ans);
        return;
    }

    ans.push(arr[i]);
    subSet(arr, ans, i + 1);
    ans.pop();
    subSet(arr, ans, i + 1);
}
let arr = [1,2,2];
subSet(arr,[],0);





function sumofArrayRec(arr, n) {
    if (n == 1) {
        return n;
    }

    return arr[n - 1] + sumofArrayRec(arr, n - 1);
}
// let arr = [1,2,3,4,5];
// console.log(sumofArrayRec(arr,arr.length));




const sumOfDigit = (n) => {
    if (n < 10) {
        return n;
    }

    return (n % 10) + sumOfDigit(Math.floor(n / 10));
}
// console.log(sumOfDigit(12345));





const reverseArray = (arr, n, ans) => {
    if (n < 0) {
        console.log(ans.join(","));
        return;
    }
    ans.push(arr[n]);
    return reverseArray(arr, n - 1, ans);
}
// let arr = [1,5,3,4,5];
// reverseArray(arr,arr.length-1,[]);




const maxElement = (arr, n) => {
    if (n == 1) {
        return arr[n];
    }

    return Math.max(arr[n - 1], maxElement(arr, n - 1));
}
// let arr = [1,8,3,4,5];
// console.log(maxElement(arr,arr.length));




const findLengthString = (str, i) => {
    if (i == str.length) {
        return 0;
    }
    return 1 + findLengthString(str, i + 1);
}
// console.log(findLengthString("Checking",0));



const reverseString = (i) => {
    if (i < 0) {
        return "";
    }
    return str[i] + reverseString(i - 1);
}
// let str = "bikas";
// console.log(reverseString(str.length-1));



const isPalindrome = (arr, i, j) => {
    if (arr[i] >= arr[j]) {
        return true;
    }

    if (arr[i] != arr[j]) {
        return false;
    }

    return isPalindrome(arr, i++, j--);
}
// let arr = [1,2,1];
// console.log(isPalindrome(arr,0,arr.length-1));





// const organization = [
//   {
//     id: 1,
//     name: "John Smith",
//     role: "CEO",
//     children: [
//       {
//         id: 2,
//         name: "Sarah Johnson",
//         role: "CTO",
//         children: [
//           {
//             id: 3,
//             name: "Michael Brown",
//             role: "Engineering Director"
//           },
//           {
//             id: 21,
//             name: "Ava Carter",
//             role: "QA Director",
//             children: [
//               {
//                 id: 22,
//                 name: "Logan Evans",
//                 role: "QA Manager",
//                 children: [
//                   { id: 23, name: "Ella Foster", role: "QA Engineer", children: [] },
//                   { id: 24, name: "Mason Reed", role: "Automation Tester", children: [] },
//                   { id: 25, name: "Harper Cook", role: "Performance Tester", children: [] }
//                 ]
//               }
//             ]
//           }
//         ]
//       },
//     ]
//   }
// ];




////AccioJob Portal

//Approach 1
// const isprime = (n) =>{
//     if(n<=1){
//         return false;
//     }
//     for(let i=2;i<n;i++){
//         if(n%i==0){
//             return false;
//         }
//     }
//     return true;
// }

//Approach 2
// const isprime = (n, i = 2) => {
//     if (n <= 1) return false;
//     if (n==i) return true;
//     if (n % i === 0) return false;

//     return isprime(n, i + 1);
// }
const primeNumberRange = (n) => {
    if (n == 0) {
        return 0;
    }

    primeNumberRange(n - 1);

    if (isprime(n)) {
        console.log(n);
    }
}
// primeNumberRange(10);




function printArrayRecursive(arr, i, n) {
  if(i==n){
    console.log(arr.join(" "));
    return;
  }
  printArrayRecursive(arr,i+1,n);
}
// let arr = [1,2,3,4];
// printArrayRecursive(arr,0,arr.length);





const merge = (arr, st, mid, ed) => {
    let temp = [];
    let i = st, j = mid + 1;

    //Left & Right Half
    while (i <= mid && j <= ed) {
        if (arr[i] <= arr[j]) {
            temp.push(arr[i]);
            i++;
        } else {
            temp.push(arr[j]);
            j++;
        }
    }

    //Left Half
    while (i <= mid) {
        temp.push(arr[i]);
        i++;
    }

    //Right Half
    while (j <= ed) {
        temp.push(arr[j]);
        j++;
    }

    for (let idx = 0; idx < temp.length; idx++) {
        arr[st + idx] = temp[idx];
    }
}

const mergeSort = (arr, st, ed) => {
    if (st >= ed) return;

    let mid = Math.floor((st + ed) / 2);

    mergeSort(arr, st, mid);
    mergeSort(arr, mid + 1, ed);

    merge(arr, st, mid, ed);
}

// let arr = [12, 31, 35, 8, 32, 17];
// mergeSort(arr, 0, arr.length - 1);
// console.log(arr);





