let mat = [
    [1, 2, 3, 4],
    [4, 5, 6, 7],
    [8, 9, 10, 11]
]

const snake = (mat) => {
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

// snake(mat);






const maxElement = (arr) => {
    let max = arr[0][0];
    for (let i = 0; i < arr.length; i++) {
        for (let j = 0; j < arr[0].length; j++) {
            if (arr[i][j] > max) {
                max = arr[i][j];
            }
        }
    }
    console.log(max);
}
// maxElement(mat);




const findingElement = (arr, target) => {
    let found = false;
    for (let i = 0; i < arr.length; i++) {
        for (let j = 0; j < arr[0].length; j++) {
            if (arr[i][j] === target) {
                console.log(`Found at ${i} and ${j}`);
                found = true;
                break;
            }
        }
    }

    if (!found) {
        console.log("Not Found");
    }
}
// findingElement(mat,11);




const spiralMetrix = (arr) => {
    let top = 0;
    let right = arr[0].length - 1;
    let bottom = arr.length - 1;
    let left = 0;
    let result = [];
    let ans = " ";

    while (top <= bottom && left <= right) {
        //left -> Right
        for (let j = left; j <= right; j++) {
            result.push(arr[top][j]);
        }
        top++;

        //top -> Bottom
        for (let i = top; i <= bottom; i++) {
            result.push(arr[i][right]);
        }
        right--;

        //Right -> left
        if (top <= bottom) {
            for (let j = right; j >= left; j--) {
                result.push(arr[bottom][j]);
            }
            bottom--;
        }

        //bottom -> top
        if (left <= right) {
            for (let i = bottom; i >= top; i--) {
                result.push(arr[i][left]);
            }
            left++;
        }
    }
    console.log(result.join(" "));
}
// spiralMetrix(mat);






const transposeMetrix = (arr) => {
    let result = [];
    for (let i = 0; i < arr.length; i++) {
        for (let j = 0; j < arr[0].length; j++) {
            result.push(arr[j][i]);
        }
    }
    console.log(result);
}
// transposeMetrix(mat);






// find subarray of length 2

const subArrayByK = (arr, k) => {
    for (let i = 0; i < arr.length - k + 1; i++) {
        let result = [];
        for (let j = i; j < i + k; j++) {
            result.push(arr[j]);
        }
        console.log(result);
    }
}
// let arr = [1, 4, 5, 6, 7];
// let k = 2;

// subArrayByK(arr,k);





// m - row
// n - column
const boundaryTraversal = (m, n, arr) => {
    let top = 0;
    let right = arr[0].length - 1;
    let bottom = arr.length - 1;
    let left = 0;

    //left -> right top
    for (let j = top; j <= right; j++) {
        console.log(arr[top][j]);
    }

    //top -> bottom right
    for (let i = top + 1; i <= bottom; i++) {
        console.log(arr[i][right]);
    }

    //right -> left bottom
    if (top !== bottom) {
        for (let j = right - 1; j >= left; j--) {
            console.log(arr[bottom][j]);
        }
    }

    //bottom -> top left
    if (left !== right) {
        for (let i = bottom - 1; i > top; i--) {
            console.log(arr[i][left]);
        }
    }
}

// boundaryTraversal(3, 4, mat);






// Row with maximum 1's

let max = [
    [0, 1, 1, 1],
    [1, 1, 1, 1],
    [0, 0, 1, 1],
    [1, 1, 1, 1],
]
const maximumOnes = (arr) => {
    let maxCount = 0;
    let ans = -1;

    for (let i = 0; i < arr.length; i++) {
        let count = 0;

        for (let j = 0; j < arr[0].length; j++) {
            if (arr[i][j] === 1) {
                count++;
            }
        }

        if (count > maxCount) {
            maxCount = count;
            ans = i;
        }
    }

    return ans;
}
// console.log(maximumOnes(max));












// H.w 

//q1: transpose of a matrix
// Given a square matrix.find it's transpose
// let arr = [
//     [1, 2, 3],
//     [4, 5, 6],
//     [7, 8, 9],
// ]
const transpose = (arr) => {
    for (let i = 0; i < arr.length; i++) {
        let result = "";
        for (let j = 0; j < arr[0].length; j++) {
            result += arr[j][i] + " ";
        }
        console.log(result);
    }
}
// transpose(arr);




//q2: rotate matrix by 90 degree clockwise and anticlockwise 
const antiClockWise90 = (arr) => {
    for (let j = arr[0].length - 1; j >= 0; j--) {
        let result = "";
        for (let i = 0; i < arr.length; i++) {
            result += arr[i][j] + " ";
        }
        console.log(result);
    }
}
// console.log("Anti Clock Wise 90 Degree");
// antiClockWise90(arr);

const clockWise90 = (arr) => {
    for (let i = 0; i < arr.length; i++) {
        let result = "";
        for (let j = arr[0].length - 1; j >= 0; j--) {
            result += arr[j][i] + " ";
        }
        console.log(result);
    }
}

// console.log("Clock Wise 90 Degree");
// clockWise90(arr);




const clockWise180andAntiClockWise = (arr) => {
    for (let i = arr.length - 1; i >= 0; i--) {
        let result = "";
        for (let j = arr[0].length - 1; j >= 0; j--) {
            result += arr[i][j] + " ";
        }
        console.log(result);
    }
}
// console.log("Anti Clock Wise 180 Degree");
// clockWise180andAntiClockWise(arr);



const antiClockWise270 = (arr) => {
    for (let i = 0; i < arr.length; i++) {
        let result = "";
        for (let j = arr[0].length - 1; j >= 0; j--) {
            result += arr[j][i] + " ";
        }
        console.log(result);
    }
}
// console.log("Anti Clock Wise 270 Degree");
// antiClockWise270(arr);






const antiClockWise360 = (arr) => {
    for (let i = 0; i < arr.length; i++) {
        let result = "";
        for (let j = 0; j < arr[0].length; j++) {
            result += arr[i][j] + " ";
        }
        console.log(result);
    }
}
// console.log("Anti Clock Wise 360 Degree");
// antiClockWise360(arr);



//q3: given a string find the substring of a given length k=2
const subStringByk = (str, k) => {
    for (let i = 0; i <= str.length - k; i++) {
        let temp = "";
        for (let j = i; j < i + k; j++) {
            temp += str[j];
        }
        console.log(temp);
    }
}
// subStringByk("hello",2);

//q4: given an array print all it's subarray  


//q5: count all the substring of a given string 





let arr = [
    [1, 2, 3, 4],
    [5, 6, 7, 8],
    [9, 10, 11, 12]
]
function spirallyTraverse(arr) {
    let top = 0, left = 0, right = arr[0].length - 1; bottom = arr.length - 1;
    let result = [];

    while (left <= right && top <= bottom) {
        //left -> right top
        for (let j = left; j <= right; j++) {
            result.push(arr[top][j]);
        }
        top++;

        //Top -> bottom Right
        for (let i = top; i <= bottom; i++) {
            result.push(arr[i][right]);
        }
        right--;

        //Right --> left bottom
        if (top <= bottom) {
            for (let j = right; j >= left; j--) {
                result.push(arr[bottom][j]);
            }
            bottom--;
        }

        //Bottom -> top left
        if (left <= right) {
            for (let i = bottom; i >= top; i--) {
                result.push(arr[i][left]);
            }
            left++;
        }
    }
    console.log(result.join(" "));

}
// spirallyTraverse(arr);




const subArray = (arr) =>{
    for(let i=0;i<arr.length;i++){
        let result = [];
        for(let j=i;j<=arr.length-1;j++){
            result.push(arr[j]);
            console.log(result);
        }
    }
}
subArray([1,2,3,4,5]);