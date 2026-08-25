// 1. Remove Duplicates
const removeDuplicatesUsingSet = (arr) => {
    let newArr = new Set(arr);
    console.log(newArr);
}
// removeDuplicatesUsingSet([1, 2, 2, 3, 4, 4, 5]);




// 2. Count Unique Elements
const countUniqueElements = (arr) => {
    let newArr = new Set(arr);
    console.log(newArr.size);
}
// countUniqueElements([10, 20, 10, 30, 20, 50, 40]);




// 3. Check Duplicate
const checkDuplicate = (arr) => {
    let newArr = new Set(arr);
    if (newArr.size !== arr.length) {
        console.log(true);
    } else {
        console.log(false);
    }
}
// checkDuplicate([1, 2, 3, 4]);




// 4. Check if Element Exists
const ElementExist = (arr, target) => {
    let newArr = new Set(arr);
    console.log(newArr.has(target));
}
// ElementExist([10, 20, 30, 40],70);




// 5. Find Unique Characters
const findUniqueCharacters = (str) => {
    let newStr = new Set(str);
    console.log(newStr.size);
}
// findUniqueCharacters("programming");




// 6. Find Common Elements
const commonElements = (arr1, arr2) => {
    let set1 = new Set(arr1);
    let common = [];

    for (let num of arr2) {
        if (set1.has(num)) {
            common.push(num);
        }
    }

    console.log(common);
}
// commonElements([1, 2, 3, 4, 5],[3, 4, 5, 6, 7])




// 7. Find Union
const findUnion = (arr1, arr2) => {
    let arr = [...arr1, ...arr2];
    let union = new Set(arr);
    console.log(union);
}
// findUnion([1, 2, 3],[3, 4, 5]);




// 8. Find Difference - Find elements that exist in arr1 but not in arr2.
const findDifference = (arr1, arr2) => {
    let set2 = new Set(arr2);
    let diff = [];

    for (let num of arr1) {
        if (!set2.has(num)) {
            diff.push(num);
        }
    }
    console.log(diff);
}
// findDifference([1, 2, 3, 4],[3, 4, 5, 6]);




// 9. Check Subset - Check whether all elements of one array exist in another array.
const checkSubset = (arr1, arr2) => {
    let set1 = new Set(arr1);

    return arr2.every((num) => {
        return set1.has(num)
    })
}
// console.log(checkSubset([1, 2, 3, 4, 5], [2, 3, 4]));






// 10. First Repeated Element
const firstRepeated = (arr) => {
    let seen = new Set();

    for (let num of arr) {
        if (seen.has(num)) {
            return num;
        }

        seen.add(num);
    }
    return -1;
}

// console.log(firstRepeated([5, 3, 1, 4, 3, 5])); //3




// ###################### Problems using Map() Data Structure #############




// 11. Create a Map
const mapPrintName = (parameter) => {
    let student = new Map();

    student.set("name", "Bikas");
    student.set("age", 22);
    student.set("city", "Mumbai");

    console.log(student.get(parameter));
}
// mapPrintName("age");




// 12. Count Frequency
const countFrequencyUsingMap = (arr) => {
    let frequency = new Map();

    for (let num of arr) {
        if (frequency.has(num)) {
            frequency.set(num, frequency.get(num) + 1);
        } else {
            frequency.set(num, 1);
        }
    }
    console.log(frequency);
}
// countFrequencyUsingMap([1, 2, 2, 3, 3, 3, 4, 4]);





// 13. Character Frequency
const characterFrequency = (string) => {
    let frequency = new Map();

    for (let str of string) {
        if (frequency.has(str)) {
            frequency.set(str, frequency.get(str) + 1);
        } else {
            frequency.set(str, 1);
        }
    }
    console.log(frequency);
}
// characterFrequency("banana");






// 14. Find Most Frequent Element
const mostFrequenctElement = (arr) => {
    let frequency = new Map();
    let max = 0;
    let result;

    for (let num of arr) {
        if (frequency.has(num)) {
            frequency.set(num, frequency.get(num) + 1);
        } else {
            frequency.set(num, 1);
        }
    }
    for (let [num, count] of frequency) {
        if (count > max) {
            max = count;
            result = num;
        }
    }

    console.log(`${result} -> ${max}`);
}
// mostFrequenctElement([1, 1, 1, 1, 2, 2, 3, 3, 4]);






// 15. Student Marks - >Create a Map where student names are keys and marks are values.
// Find the student who scored the highest marks.

const highestMarks = () => {
    let student = new Map();
    let maxMarks = 0;
    let result;

    student.set("Bikas", 80);
    student.set("Rahul", 70);
    student.set("Amit", 90);

    for (let [key, value] of student) {
        if (value > maxMarks) {
            maxMarks = value;
            result = key;
        }
    }

    console.log(`${result} -> ${maxMarks}`);
}

// highestMarks();





// 16. First Non-Repeating Character
const firstNonRepeating = (string) => {
    let frequency = new Map();
    let result = "";

    for (let str of string) {
        if (frequency.has(str)) {
            frequency.set(str, frequency.get(str) + 1);
        } else {
            frequency.set(str, 1);
        }
    }

    for (let [key, value] of frequency) {
        if (value === 1) {
            result += key;
            break;
        }
    }

    console.log(result);
}
// firstconsoleNonRepeating("aabbcdde"); //c








// Group by name there city name

let data = [
    { name: "Brijesh", city: "Pune" },
    { name: "Brijesh", city: "Delhi" },
    { name: "Abhishek", city: "Chandigarh" },
    { name: "Mahesh", city: "Mumbai" }
]
const groupByName = (data) => {
    let groupByName = new Map();

    for (let obj of data) {

        if (groupByName.has(obj.name)) {
            groupByName.get(obj.name).push(obj.city);
        } else {
            groupByName.set(obj.name, [obj.city]);
        }
    }

    console.log(groupByName);
}
// groupByName(data);












// 17. Group Words by First Character
// let words = ["apple", "ant", "ball", "bat", "cat"];
const groupByWordsFirstCharacter = (words) => {
    let group = new Map();

    for (let word of words) {
        let ch = word.charAt(0);

        if (group.has(ch)) {
            group.get(ch).push(word);
        } else {
            group.set(ch, [word]);
        }
    }

    console.log(group);
}
// groupByWordsFirstCharacter(["apple", "ant", "ball", "bat", "cat"]);




// 18. Two Sum using Map()
const twoSum = (arr, k) => {
    let freq = new Map();
    let count = 0;

    for (let num of arr) {
        let sub = k - num;

        if (freq.has(sub)) {
            count += freq.get(sub);
        }

        freq.set(num, (freq.get(num) || 0) + 1);
    }
    console.log(count);
}
// twoSum([1, 2, 2, 3, 4, 5], 4);














// 19. Group Anagrams - Group words that are anagrams
// let words = ["eat", "tea", "tan", "ate", "nat", "bat"];

const groupAnagrams = (words) => {
    let group = new Map();

    for (let word of words) {
        let key = word.split("").sort().join("");

        if (group.has(key)) {
            group.get(key).push(word);
        } else {
            group.set(key, [word]);
        }
    }

    console.log(group.values());
}

// groupAnagrams(["eat", "tea", "tan", "ate", "nat", "bat"]);




// Group of Numbers - AccioJob Portal
function sortByFrequency(arr) {
    let freq = new Map();

    for (let num of arr) {
        freq.set(num, (freq.get(num) || 0) + 1);
    }

    let result = [...freq];

    result.sort((a, b) => {
        if (a[1] !== b[1]) {
            return b[1] - a[1];
        }

        return b[0] - a[0];
    })

    return result.map(item => item[0]).join(" ");
}
// console.log(sortByFrequency([4,4,2,2,2,3,3,1]));







const AnagramStrings = (N, StringArray, Q, Arr) => {
    let map = new Map();

    for (let str of StringArray) {
        let StringArraySort = str.split("").sort().join("");

        if (!map.has(StringArraySort)) {
            map.set(StringArraySort, []);
        }

        map.get(StringArraySort).push(str);
    }

    for (let query of Arr) {
        let ArrSort = query.split("").sort().join("");

        if (map.has(ArrSort)) {
            let result = map.get(ArrSort);
            result.sort();
            console.log(result.join(" "));
        } else {
            console.log(-1);
        }
    }
}

// AnagramStrings(6, ["cat", "tea", "pet", "tac", "act", "eat"], 4, ["cat", "tca", "eee", "tea"]);





function minDeletions(str1, str2) {
    let map = new Map();
    let deletion = 0;

    for (let str of str1) {
        map.set(str, (map.get(str) || 0) + 1);
    }

    for (let str of str2) {
        map.set(str, (map.get(str) || 0) - 1);
    }

    for (let [key, value] of map) {
        if (value === 0) {
            map.delete(key);
        } else {
            deletion += Math.abs(value);
        }
    }

    console.log(map);
    console.log(deletion);
}

// minDeletions("tars","star");



function convertKeyboardLayout(layout1, layout2, text) {
    let map = new Map();
    let result = "";

    for (let i = 0; i < layout1.length; i++) {
        map.set(layout1[i], layout2[i]);
    }

    for (let char of text) {
        let lowerChar = char.toLowerCase();
        if (map.has(lowerChar)) {
            let convert = map.get(lowerChar);

            if (char === char.toUpperCase()) {
                result += convert.toUpperCase();
            } else {
                result += convert;
            }
        } else {
            result += char;
        }
    }

    console.log(result);
}
// convertKeyboardLayout("qwertyuiopasdfghjklzxcvbnm", "veamhjsgqocnrbfxdtwkylupzi", "FpcpEbb2019");





const pangram = (text) => {
    let str = text.toUpperCase().replaceAll(" ", "").split("").sort().join("");
    let code = [];
    for (let i = 0; i < str.length; i++) {
        code.push(str[i].charCodeAt(0));
    }

    // Remove AllDuplicates Character
    for (let i = 0; i < code.length; i++) {

        if (code[i] < 65 || code[i] > 90) {
            code.splice(i, 1)
            i--;
            continue;
        }


        for (let j = i + 1; j < code.length; j++) {
            if (code[i] == code[j]) {
                code.splice(j, 1);
                j--;
            }
        }
    }

    let flag = false;
    for (let i = 0; i < code.length; i++) {
        if ((code[i] >= 65 && code[i] <= 90) && code.length == 26) {
            flag = true;
        }
    }

    if (!(flag)) {
        console.log("Not Pangram");
    } else {
        console.log("Pangram");
    }
}
// pangram("Pack my box with five dozen liquor jugs 12345.");

const alphabetCoverageCheck = (str) => {
    let set = new Set();
    let words = str.replaceAll(" ", "");

    for (let i = 0; i < words.length; i++) {
        set.add(words[i]);
    }

    if (set.size === 26) {
        console.log("pangram");
    } else {
        console.log("not pangram");
    }
}

// alphabetCoverageCheck("We promptly judged antique ivory buckles for the prize");







// Find pairs - AccioJob
function findPairs(arr1, arr2, target) {
    let map = new Map();
    let result = [];

    for (let num of arr2) {
        map.set(num,true);
    }

    for(let num of arr1){
        let complement = target - num;

        if(map.has(complement)){
            result.push(`${num},${complement}`);
        }
    }


    return result.length>0?result.join(","):-1;

}
// console.log(findPairs([1, 2, 4, 5, 7], [5, 6, 3, 4, 8], 9));




// Distinct alphabets - Accio Job
const distinctAlphabets = (str) =>{
    let map = new Map();
    
    for(let i=0;i<26;i++){
        map.set(String.fromCharCode(97+i),0);
    }
    
    for(let i=0;i<str.length;i++){
        if(map.has(str[i])){
            map.set(str[i],map.get(str[i])+1);
        }
    }

    return [...map.values()].join(" ");
}
// console.log(distinctAlphabets("stole now noch"));




// EVM Machine - AccioJob

function countVotes(votes) {
    
}
countVotes([
  [ '12678345', 'BJP' ],
  [ '57891082', 'Congress' ],
  [ '12678345', 'AAP' ],
  [ '65489', 'TMC' ]
])