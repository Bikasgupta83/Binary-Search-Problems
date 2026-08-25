// q1 given two target t1 and t2 find it's index
const twoTarget = (arr, target) => {
}
// console.log(twoTarget([1, 2, 3, 4, 5, 6, 7],3));
// console.log(twoTarget([1, 2, 3, 4, 5, 6, 7],6));



// q2 first and last index of an item

const firstLastIndex = (arr, target) => {
    let first = -1;
    let last = -1;

    for (let i = 0; i < arr.length; i++) {

        if (arr[i] === target) {

            // Store first occurrence only
            if (first === -1) {
                first = i;
            }

            // Keep updating last occurrence
            last = i;
        }
    }

    return [first, last];
}

// console.log(firstLastIndex([1, 2, 2, 2, 3, 3, 3, 4, 5],3));





const countSubarrays = (arr, sum) => {
    let count = 0;
    for (let i = 0; i < arr.length - 1; i++) {
        let add = 0;
        for (let j = i; j < arr.length; j++) {
            add += arr[j];

            if (add === sum) {
                count++;
            }
        }
    }
    console.log(count);
}
// countSubarrays([10,2,-2,-20,10],-10);
// countSubarrays([1,4,20,3,10,5],33);







let mat1 = [
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9]
]
let mat2 = [
    [9, 10, 3],
    [4, 11, 6],
    [7, 8, 9]
]
const additionTwoMatric = (A, B) => {
    for(let i=0;i<A.length;i++){
        let result = [];
        for(let j=0;j<A.length;j++){
            result.push(A[i][j]+B[i][j]);
        }
        console.log(result);
    }
}
// additionTwoMatric(mat1, mat2);



const prifixSum = (arr) =>{
    let preSum = [];
    for(let i=0;i<arr.length;i++){
        if(i==0){
            preSum[i] = arr[i];
        }else{
            preSum[i] = preSum[i-1]+arr[i];
        }
    }
    console.log(preSum);
}
// prifixSum([1,2,3,4,5]);