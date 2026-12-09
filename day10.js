// COMP 584 - Project 7 Day 10 - Adapter Array
//Michael Rodriguez

// References:

// readFileSync() reads the input file.
// https://nodejs.org/api/fs.html#fsreadfilesyncpath-options

// trim() removes extra whitespace.
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/trim

// split() separates the input into individual lines.
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/split

// map() converts each element using Number().
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/map

// Number() converts strings into numbers.
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number

// sort() sorts the adapters from lowest to highest.
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/sort

// push() adds a value to the end of an array.
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/push

// unshift() adds a value to the beginning of an array.
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/unshift

//import file module
const fs = require("fs");

// Read the input and convert each line into a number.
const adapters = fs.readFileSync("day10.txt", "utf8")
    .trim()
    .split(/\r?\n/)
    .map(Number);

// Sort the adapters from lowest to highest.
adapters.sort((a, b) => a - b);

// Add the charging outlet.
adapters.unshift(0);

// Add the device, which is 3 jolts higher.
adapters.push(adapters[adapters.length - 1] + 3);

// The idea is to sort the adapters first so we can
// compare each adapter with the previous one.
// Count the differences of 1 and 3 and multiply them.
function partOne()
{
    let ones = 0;
    let threes = 0;

    // Compare each adapter with the previous adapter.
    for (let i = 1; i < adapters.length; i++)
    {
        let difference = adapters[i] - adapters[i - 1];

        if (difference === 1)
        {
            ones++;
        }
        else if (difference === 3)
        {
            threes++;
        }
    }

    return ones * threes;
}

// Part 2 counts the different ways to reach each adapter.
// Instead of checking every possible combination,
// store the number of ways in an array and reuse them.
// Only adapters within 3 jolts can be connected.
function partTwo()
{
    let ways = [];

    // There is one way to start at the outlet.
    ways[0] = 1;

    // Loop through each adapter.
    for (let i = 1; i < adapters.length; i++)
    {
        ways[i] = 0;

        // Check the previous adapters.
        for (let j = i - 1; j >= 0; j--)
        {
            let difference = adapters[i] - adapters[j];

            // Stop if the difference is greater than 3.
            if (difference > 3)
            {
                break;
            }

            // Add the number of ways to reach this adapter.
            ways[i] += ways[j];
        }
    }

    // Return the total ways to reach the device.
    return ways[ways.length - 1];
}

// Display the results.
console.log("Part 1:", partOne());
console.log("Part 2:", partTwo());
