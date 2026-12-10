// Run programs with npx tsx main.ts
// Arrays & Strings
// HashMaps & HashSets
// Two pointers
// Sliding window
// Binary search
// Linked lists
// Stacks & Queues
// Trees & Graphs
// Recursion & Sorting


// A PROGRAM  TO REVERSE A STRING
function reverseString(str:string){
    if(!str || str.length < 2) {
        return 'Enter a valid string'
    }

    let backwards:string[] = [];

    for(let i = str.length-1; i >= 0; i--){ // Starts at the last item & loops to index 0
        backwards.push(str[i])
    }

    return backwards.toString();
}

console.log(reverseString("nsikan"))

// Arrays & Strings => Two pointer pattern (Below are questions using the 2-pointer pattern)
// QUESTION 1: A program to merge two sorted arrays

function sorted(arr1:number[], arr2:number[]):number[]{
    let result:number[] = [];

    // Pointers to the first and the second arrays
    let i = 0;
    let j = 0;

    while(i < arr1.length && j < arr2.length){
        // The if compares arr1[i] and arr2[j], pushes the smaller one, and advances that pointer. That way we still have a sorted output
        if(arr1[i] <= arr2[j]){
            result.push(arr1[i])
            i++;
        }else{
            result.push(arr2[j])
            j++;
        }
    }

    // These other while loops handle the cleanup, situations where one array was longer than the other, so the remaining elements of that arraay can still be pushed
    while (i < arr1.length) {
        result.push(arr1[i])
        i++;
    }

    while (j < arr2.length) {
        result.push(arr2[j])
        j++;
    }

    return result;
}

console.log(sorted([1, 4, 8], [9, 12, 13]))


// QUESTION 2: Given a sorted array, remove duplicates in place, such that each element
// appears exactly once. Return the number of unique elements.

// Solution => (Your function returns a number not a new array)
function removeDuplicates(arr:number[]):number{
    // Check to ensure the array is not empty
    if(arr.length == 0){
        return 0;
    }

    // Initial unique index (element)
    let uniqueIndex = 0

    // Start your checking from the second index (1), since the 1st (0) is 
    // already unique
    for(let i = 1; i < arr.length; i++){
        // since the array is already sorted, a different element means we've 
        // found a new unique element
        if(arr[i] !== arr[uniqueIndex]){
            // if the last index and the new one are not the same, then it's a
            // unique element, save it
            uniqueIndex ++;
            arr[uniqueIndex] = arr[i];
        }
    }

    // Since array index starts from 0, therefore index + 1 will give the total
    // elements in the array
    return uniqueIndex + 1
}

// Call
const duplicateNos = [1,1,2,2,3,4,4,5];
const k = removeDuplicates(duplicateNos)
// console.log(k);
// console.log(duplicateNos.slice(0,k));

// QUESTION 2: Given an integer array, move all zeros to the end while maintaining
// the relative order of non-zero elements. Do this in place => No new array

// SOLUTION:
function moveZeroes(arr:number[]):number[]{
    // if(arr.length == 0) return 0
    let slow = 0;
    // scan through the array
    for(let fast = 0; fast < arr.length; fast++){
        if(arr[fast] !== 0){
            if(arr[slow] !== arr[fast]){
                // Carry out your swaping
                // Take note of how the swapping is done
                const temp = arr[slow]; 
                arr[slow] = arr[fast];
                arr[fast] = temp;
            }
            slow++;
        } 
    }

    return arr;
}

const withZeroes = [0, 1, 0, 3, 12];
console.log(moveZeroes(withZeroes))

// Walk through
// [0, 1, 0, 3, 12]
// Ist Iteration => 0 (slow) and 0 (in the array) are the same, so we skip it
// 2nd Iteratn => 0 (slow) and 1 (in the array) are not the same, so we swap
// We want to move 1 into index 0, then move the previous value (0) into index 1
// We create a temp var to store the initial value (0 for 1st iter.), store 1 on 0
// move th

// Program to print the squares of a sorted array