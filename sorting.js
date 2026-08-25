const selection = (arr) => {
    for (let i = 0; i < arr.length - 1; i++) {
        let min_Element_idx = i;
        for (let j = i + 1; j < arr.length; j++) {
            if (arr[j] < arr[min_Element_idx]) {
                min_Element_idx = j;
            }
        }

        let current_Element = arr[i];
        arr[i] = arr[min_Element_idx];
        arr[min_Element_idx] = current_Element;
    }
    return arr;

}
// let arr = [64,25,12,22,11];
// console.log(selection(  arr));




const bubble = (arr) => {
    for (let i = 0; i < arr.length - 1; i++) {
        let isSwapped = false;
        for (let j = 0; j < arr.length - 1 - i; j++) {
            if (arr[j] > arr[j + 1]) {
                let current_Element = arr[j];
                arr[j] = arr[j + 1];
                arr[j + 1] = current_Element;
                isSwapped = true;
            }
        }
        if (isSwapped === false) {
            break;
        }
    }
    return arr;
}
// let arr = [5,6,1,3];
// console.log(bubble(arr));


const insertion = (arr) => {
    for (let i = 0; i < arr.length; i++) {
        let key = arr[i];
        let j = i - 1;
        while (j >= 0 && arr[j] > key) {
            arr[j + 1] = arr[j];
            j--;
        }
        arr[j + 1] = key;
    }
    return arr;
}
// let arr = [5, 2, 8, 10, 1];
// console.log(insertion(arr));




function zero_one_two_sorting(arr) {
    let low = 0;
    let mid = 0;
    let high = arr.length - 1;

    while (mid <= high) {
        if (arr[mid] === 0) {
            let temp = arr[low];
            arr[low] = arr[mid];
            arr[mid] = temp;

            low++;
            mid++;
        } else if (arr[mid] === 1) {
            mid++;
        } else {
            let temp = arr[mid];
            arr[mid] = arr[high];
            arr[high] = temp;

            high--;
        }
    }

    return arr;
}
// let arr=[0,2,2,0,2,0,1,0,1];
// console.log(zero_one_two_sorting(arr));




function maximum_occurrence(arr, n) {
    let freq = {};
    for (let i = 0; i < n; i++) {
        if (freq[arr[i]]) {
            freq[arr[i]]++;
        } else {
            freq[arr[i]] = 1;
        }
    }

    let maxFreq = 0;
    let maxElement;
    for (let key in freq) {
        if (freq[key] > maxFreq) {
            maxFreq = freq[key];
            maxElement = key;
        }
    }

    return maxElement;
}

// let arr = [7,7,6,4,8,7,3,1];
// console.log(maximum_occurrence(arr, arr.length));




function indexAfterSort(arr, target) {
    let idx = 0;
    for (let i = 0; i < arr.length; i++) {
        let key = arr[i];
        let j = i - 1;
        while (j >= 0 && arr[j] > key) {
            arr[j + 1] = arr[j];
            j--;
        }
        arr[j + 1] = key;
    }

    for (let i = 0; i < arr.length; i++) {
        if (arr[i] == target) {
            idx = i;
        }
    }
    console.log(idx);
}
// let arr = [9, 7, 19, 20, 13, 1, 6];
// indexAfterSort(arr, 6);



const insertionSort = (arr) => {
    for (let i = 0; i < arr.length; i++) {
        let current = arr[i];
        let previous = i - 1;

        while (previous >= 0 && arr[previous] > current) {
            arr[previous + 1] = arr[previous];
            previous--;
        }
        arr[previous + 1] = current;
    }
    return arr;
}
// let arr = [4,1,5,2,3];
// console.log(insertionSort(arr));







const mergeTwoArr = (a,b) => {
    let first = 0, second = 0;
    let res = [];
    while (first < a.length && second < b.length) {
        if (a[first] < b[second]) {
            res.push(a[first]);
            first++;
        } else {
            res.push(b[second]);
            second++;
        }
    }

    while (first < a.length) {
        res.push(a[first]);
        first++;
    }

    while (second < b.length) {
        res.push(b[second]);
        second++;
    }
    return res;
}
// let a = [1,2,3,4];
// let b = [3,4,5];
// console.log(mergeTwoArr(a,b));







// Merge Sort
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
    if (st >= ed){
        return;
    } 

    let mid = Math.floor((st + ed) / 2);
    mergeSort(arr, st, mid);  //left
    mergeSort(arr, mid + 1, ed); //right

    merge(arr, st, mid, ed);
}

let arr = [5,7,2,8,1];
mergeSort(arr, 0, arr.length - 1);
console.log(arr);





function zero_one_sorting(arr) {
    let low = 0;
    let mid = 0;
    let high = arr.length - 1;
    let count = 0;

    while (mid <= high) {
        count++;
        if (arr[mid] === 1) {
            let temp = arr[low];
            arr[low] = arr[mid];
            arr[mid] = temp;

            low++;
            mid++;
        } else {
            mid++;
        }
    }

    return count;
}
// let arr=[1, 1, 1, 1, 0, 1, 0, 1];
// console.log(zero_one_sorting(arr));










// Quick Sort
// const partition = (arr,st,ed) =>{
//     let idx = st-1;
//     let pivot = arr[ed];

//     for(let j=st;j<=ed-1;j++){
//         if(arr[j]<=pivot){
//             idx++;
//             let temp = arr[j];
//             arr[j] = arr[idx];
//             arr[idx] = temp;
//         }
//     }
//     idx++;
//     let temp = arr[idx];
//     arr[idx] = arr[ed];
//     arr[ed] = temp;

//     return idx;
// }

const partition = (arr,st,ed)=>{
    let temp = st;
    let pivot = arr[ed];

    for(let j=st;j<ed;j++){
        if(pivot>=arr[j]){
            [arr[j],arr[temp]] = [arr[temp],arr[j]];
            temp++;
        }
    }

    [arr[ed],arr[temp]] = [arr[temp],arr[ed]];
    return temp;
}
const quickSort = (arr,st,ed) =>{
    // if(st < ed){
    //     let pivIdx = partition(arr,st,ed);
    //     quickSort(arr,st,pivIdx-1);
    //     quickSort(arr,pivIdx+1,ed);
    // }

    if(st>=ed) return;
    let pivIdx = partition(arr,st,ed);
    quickSort(arr,st,pivIdx-1);
    quickSort(arr,pivIdx+1,ed);
}

// let arr = [1,2,4,8,7,0,3];
// quickSort(arr,0,arr.length-1);
// console.log(arr);







// let mat = [
//     [1,2,3],
//     [4,5,6]
// ]

// let mat2 = [
//     [1,2],
//     [3,4],
//     [5,6]
// ]



// for(let i=0;i<mat.length;i++){
//     let ans = [];
//     let sum = 0;
//     for(let j=0;j<mat2[0].length;j++){
//         sum += mat[i][j] * mat2[j][i];
//         ans.push(sum);
//     }

//     console.log(ans);
// }

