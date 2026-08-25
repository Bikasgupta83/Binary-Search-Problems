const partition = (arr, st, ed) => {
    let i = st;
    let pivotIdx = Math.floor((st + ed) / 2);
    let pivot = arr[pivotIdx];

    for (let j = st; j <= ed; j++) {
        if (arr[j] < pivot) {
            [arr[i], arr[j]] = [arr[j], arr[i]];
            i++;
        }
    }
    [arr[i], arr[pivotIdx]] = [arr[pivotIdx], arr[i]];
    return i;
}

const quickSort = (arr, st, ed) => {
    if (st >= ed) {
        return;
    }

    let pivot = partition(arr, st, ed);
    quickSort(arr, st, pivot - 1);
    quickSort(arr, pivot + 1, ed);
}

let arr = [11, 4, 15, 2, 9, 6, 13, 1, 8, 3, 7];
quickSort(arr, 0, arr.length - 1);
console.log(arr);