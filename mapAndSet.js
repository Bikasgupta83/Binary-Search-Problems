// Set -> A Set is used to store unique values.
// If you add same value multiple times, it will be store only 
// once and remove repeated

// Example 1
let num = new Set([1,2,3,4,1,5,6,2]);
console.log(num);



// Example 2
let arr = [1,2,3,4,5,2,4,6,6,7];
let newArr = new Set(arr);
console.log(newArr);

//add()
newArr.add(10);
console.log(newArr);

//delete()
newArr.delete(10);
console.log(newArr);

//has() -> return true or false
console.log(newArr.has(7));

//size - return the size
console.log(newArr.size);

//clear() the set values
newArr.clear();
console.log(newArr);










// Map -> A map store data in key-value pairs.
// It is similar to Object, but map has additional features 
// and allow any types of value as a key


// Example 1
let student = new Map();

//set(ket,value) -> use to add key value
student.set("name","Bikas");
student.set("age",23);
student.set("course","Javascript");

console.log(student);

//get() -> Retreive the values
console.log(student.get("name"));

//has() -> return the boolean value
console.log(student.has("age"));

//delete()
student.delete("age");
console.log(student);

//entries -> return key value pair
console.log(student.entries());

//keys() -> return the Keys
console.log(student.keys());

//values() -> return the values
console.log(student.values());

//clear()
student.clear();
console.log(student);

//size
console.log(student.size);