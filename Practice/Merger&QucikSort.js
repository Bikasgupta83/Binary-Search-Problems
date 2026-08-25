const merge = (arr, st, mid, ed) => {
    let temp = [];
    let j = mid + 1, left = st;

    while (st <= mid && j <= ed) {
        if (arr[st] <= arr[j]) {
            temp.push(arr[st]);
            st++;
        } else {
            temp.push(arr[j]);
            j++;
        }
    }

    while (st <= mid) {
        temp.push(arr[st]);
        st++;
    }

    while (j <= ed) {
        temp.push(arr[j]);
        j++;
    }

    for (let k = 0; k < temp.length; k++) {
        arr[left + k] = temp[k];
    }
}


const mergeSort = (arr, st, ed) => {
    if (st == ed) return;

    let mid = Math.floor((st + ed) / 2);
    mergeSort(arr, st, mid);
    mergeSort(arr, mid + 1, ed);
    merge(arr, st, mid, ed);
}

// let arr = [5,2,7,1,3];
// mergeSort(arr,0,arr.length-1);
// console.log(arr);





// const pivotIdxFinder = (arr, st, ed) => {
//     let idx = st - 1;
//     let pivot = arr[ed];

//     for (let j = st; j <= ed - 1; j++) {
//         if (arr[j] <= pivot) {
//             idx++;
//             let temp = arr[j];
//             arr[j] = arr[idx];
//             arr[idx] = temp;
//         }
//     }
//     // idx++;
//     // let temp = arr[idx+1];
//     // arr[idx+1] = arr[ed];
//     // arr[ed] = temp;

//     [arr[idx+1],arr[ed]] = [arr[ed],arr[idx+1]];

//     return idx+1;
// }

// const quickSort = (arr, st, ed) => {
//     if (st < ed) {
//         let pivotIdx = pivotIdxFinder(arr, st, ed);

//         quickSort(arr, st, pivotIdx - 1);
//         quickSort(arr, pivotIdx + 1, ed);
//     }
// }

// let arr = [5, 2, 7, 1, 3];
// quickSort(arr, 0, arr.length - 1);
// console.log(arr);


//Approach - Midean Pivot - test case 1 - Failed
// const partition = (arr,st,ed) =>{
//     let pivot = Math.floor(st+ed/2);
//     let temp = st;

//     let i = pivot+1;

//     for(let j=st;j<pivot;j++){
//         if(arr[j]>arr[pivot]){ //true
//             if(arr[i]<arr[pivot]){
//                 // Swap(j,i)
//                 [arr[j],arr[i]] = [arr[i],arr[j]];
//                 i++;
//             }else{
//                 //swap(j,pivot)
//                 [arr[j],arr[pivot]] = [arr[pivot],arr[j]];
//             }
            
//         }
//     }


    
//     return pivot;
// }


const partition = (arr,st,ed) =>{
    let i = st;
    let pivotIdx = Math.floor((st+ed)/2);
    let pivot = arr[pivotIdx];
    console.log("Pivot: ",arr[pivot]);

    for(let j=st;j<=ed;j++){
        if(arr[j] < pivot){
            [arr[i],arr[j]] = [arr[j],arr[i]];
            i++;
        }
    }
    [arr[i],arr[pivotIdx]] = [arr[pivotIdx],arr[i]];
    return i;
}

const quickSort = (arr,st,ed) =>{
    if(st>=ed){
        return;
    }

    let pivot = partition(arr,st,ed);
    quickSort(arr,st,pivot-1);
    quickSort(arr,pivot+1,ed);
}
// let arr = [8,3,5,1,7];
// let arr = [9, 4, 7, 2, 8, 1, 6];
// let arr = [10, 3, 7, 6, 2, 9, 1];
// let arr = [12, 5, 8, 3, 15, 7, 2, 10, 6];
let arr = [11, 4, 15, 2, 9, 6, 13, 1, 8, 3, 7];
// let arr = [9, 13, 15, 8, 11,7];
quickSort(arr,0,arr.length-1);
console.log(arr);