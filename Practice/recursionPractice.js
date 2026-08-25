const print1toN = (n, i) => {
    if (i > n) {
        return n;
    }
    console.log(i);
    print1toN(n, i + 1);
}
// print1toN(5,1);

const printNto1 = (n) => {
    if (n == 1) {
        console.log(1);
        return 1;
    }
    console.log(n);
    printNto1(n - 1);
}
// printNto1(5);



const sumOfNth = (n) => {
    if (n == 0) {
        return 0;
    }
    return n + sumOfNth(n - 1);
}
// console.log(sumOfNth(5));



const factorial = (n) => {
    if (n == 0) {
        return 1;
    }

    return n * factorial(n - 1);
}
// console.log(factorial(5));


const sumOfArray = (arr, i) => {
    if (i == arr.length - 1) {
        return arr[i];
    }
    return arr[i] + sumOfArray(arr, i + 1);
}
// let arr = [1,2,3,4,5];
// console.log(sumOfArray(arr,0))


const maxElement = (arr, n) => {
    if (n == 1) {
        return arr[n];
    }
    return Math.max(arr[n - 1], maxElement(arr, n - 1));
}
// let arr = [1,2,9,4,5];
// console.log(maxElement(arr,arr.length));


const minElement = (arr, n) => {
    if (n == 1) {
        return arr[0];
    }
    return Math.min(arr[n - 1], minElement(arr, n - 1));
}
// let arr = [1,2,3,4,5];
// console.log(minElement(arr,arr.length));


const numOfDigit = (num) => {
    if (num < 10) {
        return 1;
    }

    return 1 + numOfDigit(Math.floor(num / 10));
}
// console.log(numOfDigit(12345));


const sumOfDigit = (num) => {
    if (num < 10) {
        return num;
    }
    return (num % 10) + sumOfDigit(Math.floor(num / 10));
}
// console.log(sumOfDigit(12345));


const reverseString = (str, ch) => {
    if (ch == 0) {
        return str[ch];
    }
    return str[ch] + reverseString(str, ch - 1);
}
// let str = "hello";
// console.log(reverseString(str,str.length-1));




function findX(arr, n, x, result) {
    if (n < 0) {
        return result;
    }

    if (arr[n] == x) {
        result.push(n);
    }

    return findX(arr, n - 1, x, result);
}

// let arr = [1, 2, 3, 2, 4, 5];
// console.log(findX(arr, arr.length - 1, 2, []));




const fibonacci = (n) => {
    if (n <= 1) return n;
    return fibonacci(n - 1) + fibonacci(n - 2);
};

function NthEvenFibonacci(n, idx = 0, count = 0) {
    const current = fibonacci(idx);

    if (current !== 0 && current % 2 === 0) {
        count++;
    }

    if (count === n) {
        return current;
    }

    return NthEvenFibonacci(n, idx + 1, count);
}

// console.log(NthEvenFibonacci(3));

















