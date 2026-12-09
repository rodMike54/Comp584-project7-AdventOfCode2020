// COMP 584 - Project 7 Day 9 - Encoding Error
// Michael Rodriguez

// References:

// readFileSync() reads the input file.
// https://nodejs.org/api/fs.html#fsreadfilesyncpath-options

// trim() removes extra whitespace.
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/trim

// split() separates the numbers.
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/split

// map() converts each element using Number().
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/map

// Number() converts strings into numbers.
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number

//import the file module
const fs = require("fs");

// Read the input and convert each line into a number.
const numbers = fs.readFileSync("day9.txt", "utf8")
    .trim()
    .split(/\r?\n/)
    .map(Number);

const preamble = 25;

// The idea is similar to Day 1 where two numbers
// must add up to a specific value.
// Only check the previous 25 numbers instead of
// checking the entire array.
function validNumber(position)
{
    let target = numbers[position];

    // Loop through the previous 25 numbers.
    for (let i = position - preamble; i < position; i++)
    {
        for (let j = i + 1; j < position; j++)
        {
            // Check if two numbers equal the target.
            if (numbers[i] + numbers[j] === target)
            {
                return true;
            }
        }
    }

    return false;
}

// Part 1 checks each number after the preamble.
// Return the first number that does not have a valid pair.
function partOne()
{
    for (let i = preamble; i < numbers.length; i++)
    {
        if (!validNumber(i))
        {
            return numbers[i];
        }
    }

    return -1;
}

// Part 2 uses the invalid number from Part 1.
// Start at each position and keep adding consecutive
// numbers until the sum equals the target.
// Keep track of the smallest and largest numbers.
function partTwo()
{
    let target = partOne();

    // Select the starting number.
    for (let i = 0; i < numbers.length; i++)
    {
        let sum = numbers[i];
        let smallest = numbers[i];
        let largest = numbers[i];

        // Add the numbers after the starting position.
        for (let j = i + 1; j < numbers.length; j++)
        {
            sum += numbers[j];

            // Update the smallest number.
            if (numbers[j] < smallest)
            {
                smallest = numbers[j];
            }

            // Update the largest number.
            if (numbers[j] > largest)
            {
                largest = numbers[j];
            }

            // Return the sum of the smallest and largest.
            if (sum === target)
            {
                return smallest + largest;
            }

            // Stop if the sum is greater than the target.
            if (sum > target)
            {
                break;
            }
        }
    }

    return -1;
}

// Display the results.
console.log("Part 1:", partOne());
console.log("Part 2:", partTwo());
