const binarySearch = (arr, target) => {
    let left = 0;
    let right = arr.length - 1;
    while (left <= right) {
        let mid = Math.floor((left + right) / 2);
        if (arr[mid] > target) {
            right = mid - 1;
        } else if (arr[mid] < target) {
            left = mid + 1;
        } else {
            return mid;
        }
    }
}

// console.log(binarySearch([1,2,3,4,5],4));





const lowerBound = (arr, target) => {
    let ans = -1;
    let l = 0, r = arr.length - 1;

    while (l <= r) {
        let mid = Math.floor((l + r) / 2);
        if (arr[mid] >= target) {
            ans = mid;
            r = mid - 1;
        } else {
            l = mid + 1;
        }
    }
    console.log(ans);
}
// lowerBound([2,3,7,10,11,11,25],9);



// 1. Find an Element
const element = (arr, target) => {
    let left = 0;
    let right = arr.length - 1;

    while (left <= right) {
        let mid = Math.floor((left + right) / 2);

        if (arr[mid] == target) {
            return mid;
        } else if (arr[mid] > target) {
            right = mid - 1;
        } else {
            left = mid + 1;
        }
    }
}
// console.log(element([1, 3, 5, 7, 9, 11],7));





// 2. Check if Element Exists - Return true if the target exists, otherwise false.
const elementExist = (arr, target) => {

    let left = 0;
    let right = arr.length - 1;
    while (left <= right) {
        let mid = Math.floor((left + right) / 2);

        if (arr[mid] == target) {
            return true;
        } else if (arr[mid] < target) {
            left = mid + 1;
        } else {
            right = mid - 1;
        }
    }

    return false;
}

// console.log(elementExist([2, 4, 6, 8, 10],5));





// 3.Find First Occurrence - Given a sorted array with duplicates, find the first index of the target.
const firstOccurrence = (arr, target) => {
    let left = 0;
    let right = arr.length - 1;
    let ans = -1;
    while (left <= right) {
        let mid = Math.floor((left + right) / 2);

        if (arr[mid] == target) {
            ans = mid;
            right = mid - 1;
        } else if (arr[mid] >= target) {
            right = mid - 1;
        } else {
            left = mid + 1;
        }
    }
    return ans;
}

// console.log(firstOccurrence([1, 2, 2, 2, 3, 4],2));





// 4. Find Last Occurrence - Find the last index of the target.

const lastOccurrence = (arr, target) => {

    let left = 0;
    let right = arr.length - 1;
    let ans = -1;

    while (left <= right) {
        let mid = Math.floor((left + right) / 2);

        if (arr[mid] == target) {
            ans = mid;
            left = mid + 1;
        } else if (arr[mid] >= target) {
            right = mid - 1;
        } else {
            left = mid + 1;
        }
    }

    return ans;
}
// console.log(lastOccurrence([1, 2, 2, 2, 3, 4],2));







// 5. Count Occurrences - Find how many times a target appears in a sorted array.
// arr = [1, 2, 2, 2, 3, 4]
// target = 2

const countOccurences = (arr, target) => {
    return lastOccurrence(arr, target) - firstOccurrence(arr, target) + 1;
}

// console.log(countOccurences([1, 2, 2, 2, 3, 4],2));





// 6. Find Lower Bound - Find the first index where arr[i] >= target.
// arr = [1, 3, 5, 7, 9]
// target = 6

const findLowerBound = (arr, target) => {
    let left = 0;
    let right = arr.length - 1;
    let ans = -1;

    while (left <= right) {
        let mid = Math.floor((left + right) / 2);

        if (arr[mid] >= target) {
            ans = mid;
            right = mid - 1;
        } else {
            left = mid + 1;

        }
    }
    return ans;
}
// console.log(findLowerBound([1, 3, 5, 7, 9],3));





// 7. Find Upper Bound - Find the first index where arr[i] > target.
// arr = [1, 3, 5, 5, 5, 7, 9]
// target = 5

const upperBound = (arr, target) => {
    let left = 0;
    let right = arr.length - 1;
    let ans = arr.length;

    while (left <= right) {
        let mid = Math.floor((left + right) / 2);

        if (arr[mid] > target) {
            ans = mid;
            right = mid - 1;
        } else {
            left = mid + 1;
        }
    }
    return ans;
}
// console.log(upperBound([1, 3, 5, 5, 5, 7, 9],9));




// 8. Search Insert Position - Find the index where the target should be inserted to maintain sorted order.
// arr = [1, 3, 5, 6]
// target = 2
const insertPosition = (arr, target) => {
    let left = 0;
    let right = arr.length - 1;
    let ans = arr.length;

    while (left <= right) {
        let mid = Math.floor((left + right) / 2);

        if (arr[mid] > target) {
            ans = mid;
            right = mid - 1;
        } else {
            left = mid + 1;
        }
    }

    return ans;
}

// console.log(insertPosition([1, 3, 5, 6],7));





// 9. Find Floor - Find the largest element that is less than or equal to the target.
// arr = [1, 3, 5, 7, 9]  // 5
// target = 6
const floor = (arr, target) => {
    let left = 0;
    let right = arr.length - 1;
    let ans = -1;

    while (left <= right) {
        let mid = Math.floor((left + right) / 2);

        if (arr[mid] <= target) {
            ans = arr[mid];
            left = mid + 1
        } else {
            right = mid - 1;
        }
    }
    return ans;
}

// console.log(floor([1, 3, 5, 7, 9],7));




// 10. Find Ceiling - Find the smallest element that is greater than or equal to the target.
// arr = [1, 3, 5, 7, 9]  //7
// target = 6

const ceiling = (arr, target) => {
    let left = 0;
    let right = arr.length - 1;
    let ans = -1;

    while (left <= right) {
        let mid = Math.floor((left + right) / 2);

        if (arr[mid] >= target) {
            ans = arr[mid];
            right = mid - 1;
        } else {
            left = mid + 1;
        }
    }
    return ans;
}
// console.log(ceiling([1, 3, 5, 7, 9],0));





// 11. Find Peak Element - Find an element that is greater than its neighboring elements.
// arr = [1, 3, 5, 7, 6, 4, 2]  // idx 3 = 7

const PeakElement = (arr) => {
    let left = 0;
    let right = arr.length - 1;

    while (left < right) {
        let mid = Math.floor((left + right) / 2);

        if (arr[mid] < arr[mid + 1]) {
            left = mid + 1;
        } else {
            right = mid;
        }
    }
    return arr[left];
}

// console.log(PeakElement([1, 3, 5, 7, 6, 4, 2]));




// 13. Search in Rotated Sorted Array
// arr = [4, 5, 6, 7, 0, 1, 2]
// target = 0

const searchRotated = (arr, target) => {
    let left = 0;
    let right = arr.length - 1;

    while (left <= right) {
        let mid = Math.floor((left + right) / 2);

        // Target found
        if (arr[mid] === target) {
            return mid;
        }

        // Left half is sorted
        if (arr[left] <= arr[mid]) {

            // Target is inside left sorted half
            if (arr[left] <= target && target < arr[mid]) {
                right = mid - 1;
            } else {
                left = mid + 1;
            }

        } 
        // Right half is sorted
        else {

            // Target is inside right sorted half
            if (arr[mid] < target && target <= arr[right]) {
                left = mid + 1;
            } else {
                right = mid - 1;
            }
        }
    }

    return -1;
};

// console.log(searchRotated([4, 5, 6, 7, 0, 1, 2], 0));