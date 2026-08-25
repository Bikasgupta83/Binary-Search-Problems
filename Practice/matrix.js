let arr = [
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9]
];


// Row 1 = 6
// Row 2 = 15
// Row 3 = 24
// Row-wise Sum
const rowWiseSum = (arr) => {
    for (let i = 0; i < arr.length; i++) {
        let sum = 0;

        for (let j = 0; j < arr[i].length; j++) {
            sum += arr[i][j];
        }

        console.log("Row", i + 1, "=", sum);
    }
}

// rowWiseSum(arr);


// Column 1 = 12
// Column 2 = 15
// Column 3 = 18
// Column-wise Sum
const columsWiseSum = (arr) => {
    for (let i = 0; i < arr.length; i++) {
        let sum = 0;
        for (let j = 0; j < arr.length; j++) {
            sum += arr[j][i];
        }
        console.log("Column", i + 1, "=", sum);
    }
}
// columsWiseSum(arr);



// Sum Of All Elements :  45
// Sum of All Elements
const sumOfAllElements = (arr) => {
    let sum = 0;
    for (let i = 0; i < arr.length; i++) {
        for (let j = 0; j < arr[0].length; j++) {
            sum += arr[i][j];
        }
    }
    console.log("Sum Of All Elements : ", sum);
}

// sumOfAllElements(arr);




// Maximum Element :  9
// Find Maximum Element
const findMaximumElement = (arr) => {
    let maxElement = arr[0][0];

    for (let i = 0; i < arr.length; i++) {
        for (let j = 0; j < arr[0].length; j++) {
            if (arr[i][j] > maxElement) {
                maxElement = arr[i][j];
            }
        }
    }
    console.log("Maximum Element : ", maxElement);
}

// findMaximumElement(arr);





// Minimum Element :  1
// Find Minimum Element
const findMinimumElement = (arr) => {
    let minElement = arr[0][0];

    for (let i = 0; i < arr.length; i++) {
        for (let j = 0; j < arr[0].length; j++) {
            if (arr[i][j] < minElement) {
                minElement = arr[i][j];
            }
        }
    }
    console.log("Minimum Element : ", minElement);
}
// findMinimumElement(arr);







// Even =  4 
// Odd =  5
// Count Even and Odd Numbers
const countEvenAndOddNumber = (arr) => {
    let evenCount = 0, oddCount = 0;
    for (let i = 0; i < arr.length; i++) {
        for (let j = 0; j < arr[0].length; j++) {
            //even
            if (arr[i][j] % 2 === 0) {
                evenCount++;
            }

            //odd
            if (arr[i][j] % 2 !== 0) {
                oddCount++;
            }
        }
    }
    console.log("Even = ", evenCount, "\nOdd = ", oddCount);
}

// countEvenAndOddNumber(arr);




// 1
// 5
// 9
// Print Main Diagonal
const mainDiagonal = (arr) => {
    for (let i = 0; i < arr.length; i++) {
        for (let j = 0; j < arr[0].length; j++) {
            if (arr[i] === arr[j]) {
                console.log(arr[i][j]);
            }
        }
    }
}

// mainDiagonal(arr);




// 3
// 5
// 7
// Print Secondary Diagonal
const secondaryDiagonal = (arr) => {
    for (let i = 0; i < arr.length; i++) {
        console.log(arr[i][arr.length - i - 1]);
    }
}
// secondaryDiagonal(arr);





// Sum of Main Diagonal
const sumOfMainDiagonal = (arr) => {
    let sum = 0;
    for (let i = 0; i < arr.length; i++) {
        for (let j = 0; j < arr[0].length; j++) {
            if (i === j) {
                sum += arr[i][j];
            }
        }
    }
    console.log(sum);
}
// sumOfMainDiagonal(arr); //15




// Sum of Secondary Diagonal
const sumOfSecondaryDiagonal = (arr) => {
    let sum = 0;
    let n = arr.length;
    for (let i = 0; i < arr.length; i++) {
        sum += arr[i][(n - i) - 1];
    }
    console.log(sum);
}
// sumOfSecondaryDiagonal(arr); //15





//  1 2 3 
//    5 6 
//      9 
// Print Upper Triangle
const printUpperTriangle = (arr) => {
    for (let i = 0; i < arr.length; i++) {
        let result = " ";
        for (let j = 0; j < arr[0].length; j++) {
            if (j >= i) {
                result += arr[i][j] + " ";
            } else {
                result += " " + " ";
            }
        }
        console.log(result);
    }
}

// printUpperTriangle(arr);






//  1 
//  4 5 
//  7 8 9
// Print Lower Triangle
const printLowerTriangle = (arr) => {
    for (let i = 0; i < arr.length; i++) {
        let result = " ";
        for (let j = 0; j < arr[0].length; j++) {
            if (i >= j) {
                result += arr[i][j] + " ";
            }
        }
        console.log(result);
    }
}

// printLowerTriangle(arr);




//  1 4 7 
//  2 5 8 
//  3 6 9 
// Matrix Transpose
const matrixTranspose = (arr) => {
    for (let i = 0; i < arr.length; i++) {
        let result = " ";
        for (let j = 0; j < arr[0].length; j++) {
            result += arr[j][i] + " ";
        }
        console.log(result);
    }
}
// matrixTranspose(arr);




//  3 2 1 
//  6 5 4 
//  9 8 7 
// Reverse Every Row
const reverseEveryRow = (arr) => {
    for (let i = 0; i < arr.length; i++) {
        let result = " ";
        for (let j = 0; j < arr[0].length; j++) {
            result += arr[i][arr.length - j - 1] + " ";
        }
        console.log(result);
    }
}
// reverseEveryRow(arr);






// 7 8 9 
// 4 5 6 
// 1 2 3 
// Reverse Every Column
const reverseEveryColumn = (arr) => {
    for (let i = 0; i < arr.length; i++) {
        let result = "";
        for (let j = 0; j < arr[0].length; j++) {
            result += arr[arr.length - i - 1][j] + " ";
        }
        console.log(result);
    }
}
// reverseEveryColumn(arr);






// 1 2 3 
// 4   6 
// 7 8 9 
// Print Boundary Elements
const printBoundaryElements = (arr) => {
    let n = arr.length - 1;
    for (let i = 0; i < arr.length; i++) {
        let result = " ";
        for (let j = 0; j < arr[0].length; j++) {
            if (i == 0 || j == 0 || i == n || j == n) {
                result += arr[i][j] + " ";
            } else {
                result += " " + " ";
            }
        }
        console.log(result);
    }
}

// printBoundaryElements(arr);





// Found at row 2 column 2
// Search an Element
const searchElement = (arr, target) => {
    let found = false;
    for (let i = 0; i < arr.length; i++) {
        for (let j = 0; j < arr[0].length; j++) {
            if (target == arr[i][j]) {
                console.log(`Found at row ${i} column ${j}`);
                found = true;
                return;
            }
        }
    }

    if (!found) {
        console.log("Not Found");
    }
}
// searchElement(arr,9);







let posNegZerMatrix = [
    [1, -2, 0],
    [5, 0, -1],
    [2, -3, 7]
]

// Count Positive, Negative and Zero
const posiNegaZero = (arr) => {
    let positive = 0;
    let negative = 0;
    let zero = 0;

    for (let i = 0; i < arr.length; i++) {
        for (let j = 0; j < arr[0].length; j++) {
            if (arr[i][j] > 0) {
                positive++;
            } else if (arr[i][j] < 0) {
                negative++;
            } else {
                zero++;
            }
        }
    }
    console.log(`Positive = ${positive}\n Negative = ${negative}\n Zero = ${zero}`);
}
// posiNegaZero(posNegZerMatrix);




// 1 2 3 
// 6 5 4 
// 7 8 9 
//snake matrix
const snakeMatrix = (arr) => {
    for (let i = 0; i < arr.length; i++) {
        let result = " ";
        if (i % 2 == 0) {
            for (let j = 0; j < arr[0].length; j++) {
                result += arr[i][j] + " ";
            }
        } else {
            for (let j = arr[0].length - 1; j >= 0; j--) {
                result += arr[i][j] + " ";
            }
        }
        console.log(result);
    }
}

// snakeMatrix(arr);




let oand1Matrix = [
    [1, 0, 0, 0],
    [0, 0, 0, 0],
    [0, 1, 0, 0],
    [0, 0, 0, 0],
    [0, 0, 0, 1]
]
const oAnd1 = (arr) => {
    for (let i = 0; i < arr.length; i++) {
        let hasOne = false;
        for (let j = 0; j < arr[0].length; j++) {
            if (arr[i][j] === 1) {
                hasOne = true;
                break;
            }
        }

        if (hasOne) {
            for (let j = 0; j < arr[0].length; j++) {
                arr[i][j] = 1
            }
        }
    }
    console.log(arr);
}
// oAnd1(oand1Matrix);





let special = [
    [1, 0, 2],
    [0, 2, 0],
    [3, 0, 1],
]

const specialMetrix = (arr, n) => {
    let isSpecial = true;

    for (let i = 0; i < n; i++) {
        for (let j = 0; j < n; j++) {
            if (i === j || i + j === n - 1) {
                if (arr[i][j] === 0) {
                    isSpecial = false;
                }
            } else {
                if (arr[i][j] !== 0) {
                    isSpecial = false;
                }
            }
        }
    }
    console.log(isSpecial);
}
// specialMetrix(special,3);





// Spiral Matrix 2

const spiralMatrixAntiClockWise = (arr) => {

    let left = 0;
    let right = arr[0].length - 1;
    let top = 0;
    let bottom = arr.length - 1;

    let result = [];

    while (left <= right && top <= bottom) {

        // Top -> Bottom
        for (let i = top; i <= bottom; i++) {
            result.push(arr[i][left]);
        }
        left++;

        // Left -> Right
        for (let j = left; j <= right; j++) {
            result.push(arr[bottom][j]);
        }
        bottom--;

        // Bottom -> Top
        if (left <= right) {
            for (let i = bottom; i >= top; i--) {
                result.push(arr[i][right]);
            }
            right--;
        }

        // Right -> Left
        if (top <= bottom) {
            for (let j = right; j >= left; j--) {
                result.push(arr[top][j]);
            }
            top++;
        }
    }

    console.log(result.join(" "));
};

// spiralMatrixAntiClockWise(arr);






// Print Boundary Elements
const boundaryTraversalElements = (arr) => {
    let top = 0;
    let right = arr[0].length - 1;
    let bottom = arr.length - 1;
    let left = 0;
    let result = [];

    //left -> right top
    for (let j = top; j <= right; j++) {
        result.push(arr[top][j]);
    }

    //top -> bottom right
    for (let i = top + 1; i <= bottom; i++) {
        result.push(arr[i][right]);
    }

    //right -> left bottom
    if (top !== bottom) {
        for (let j = right - 1; j >= left; j--) {
            result.push(arr[bottom][j]);
        }
    }

    //bottom -> top left
    if (left !== right) {
        for (let i = bottom - 1; i > top; i--) {
            result.push(arr[i][left]);
        }
    }

    console.log(result);
}
// boundaryTraversalElements(arr);




// Print Matrix in Wave Form (Column-wise)
const waveFormColumnWise = (arr) => {
    let result = [];
    let rows = arr.length;
    let cols = arr[0].length;

    for (let col = 0; col < cols; col++) {
        if (col % 2 === 0) {
            for (let row = 0; row < rows; row++) {
                result.push(arr[row][col]);
            }
        } else {
            for (let row = rows - 1; row >= 0; row--) {
                result.push(arr[row][col]);
            }
        }
    }
    console.log(result);
}

// waveForm(arr);






const spiralMetrix = (arr) => {
    let top = 0, right = arr[0].length - 1, bottom = arr.length - 1, left = 0;
    let result = [];

    while (left <= right && top <= bottom) {
        //left -> right top
        for (let j = top; j <= right; j++) {
            result.push(arr[top][j]);
        }
        top++;

        //top -> bottom right
        for (let i = top; i <= bottom; i++) {
            result.push(arr[i][right]);
        }
        right--;

        //right -> left bottom
        if (left <= right) {
            for (let j = right; j >= left; j--) {
                result.push(arr[bottom][j]);
            }
            bottom--;
        }

        //bottom -> top left
        if (top <= bottom) {
            for (let i = bottom; i >= top; i--) {
                result.push(arr[i][left]);
            }
            left--;
        }
    }
    console.log(result.join(" "));
}

// spiralMetrix(arr);






// Wave Pattern (Row-wise)
const waveFormRowWise = (arr) => {
    let result = [];
    for (let i = 0; i < arr.length; i++) {
        if (i % 2 === 0) {
            for (let j = 0; j < arr[0].length; j++) {
                result.push(arr[i][j]);
            }
        }else{
            for(let j=arr[0].length-1;j>=0;j--){
                result.push(arr[i][j]);
            }
        }
    }
    console.log(result);
}

// waveFormRowWise(arr);



