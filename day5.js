// COMP 584 - Project 7 Day 5 - Binary Boarding
// Michael Rodriguez
// References:

// readFileSync() reads the input file.
// https://nodejs.org/api/fs.html#fsreadfilesyncpath-options

// trim() removes extra whitespace.
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/trim

// split() separates the boarding passes.
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/split

// Math.floor() rounds a number down.
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Math/floor

// push() adds a value to an array.
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/push

// sort() sorts the seat IDs.
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/sort

//import file module to read files
const fs = require("fs");

// Read the input and separate each boarding pass.
const passes = fs.readFileSync("day5.txt", "utf8")
    .trim()
    .split(/\r?\n/);

// The idea is to divide the row and column ranges in half.
// Each character tells us which half to keep.
// Continue until only one row and column remain.
function getSeatID(pass)
{
    let minRow = 0;
    let maxRow = 127;

    let minCol = 0;
    let maxCol = 7;

    // The first seven characters determine the row.
    for (let i = 0; i < 7; i++)
    {
        let middle = Math.floor((minRow + maxRow) / 2);

        if (pass[i] === "F")
        {
            maxRow = middle;
        }
        else if (pass[i] === "B")
        {
            minRow = middle + 1;
        }
    }

    // The last three characters determine the column.
    for (let i = 7; i < 10; i++)
    {
        let middle = Math.floor((minCol + maxCol) / 2);

        if (pass[i] === "L")
        {
            maxCol = middle;
        }
        else if (pass[i] === "R")
        {
            minCol = middle + 1;
        }
    }

    // Calculate the seat ID using the row and column.
    return minRow * 8 + minCol;
}

// Part 1 compares each seat ID with the highest ID found.
// If the current ID is higher, update the highest value.
function partOne()
{
    let highest = 0;

    for (let i = 0; i < passes.length; i++)
    {
        let seatID = getSeatID(passes[i]);

        if (seatID > highest)
        {
            highest = seatID;
        }
    }

    return highest;
}

// Part 2 stores all seat IDs in an array and sorts them.
// Since the seats should be consecutive, a difference
// of two between neighboring IDs reveals the missing seat.
function partTwo()
{
    let seats = [];

    // Store each seat ID in the array.
    for (let i = 0; i < passes.length; i++)
    {
        seats.push(getSeatID(passes[i]));
    }

    // Sort the seat IDs from lowest to highest.
    seats.sort((a, b) => a - b);

    // Look for the missing seat between two occupied seats.
    for (let i = 0; i < seats.length - 1; i++)
    {
        if (seats[i + 1] - seats[i] === 2)
        {
            return seats[i] + 1;
        }
    }

    return -1;
}

// Display the results.
console.log("Part 1:", partOne());
console.log("Part 2:", partTwo());
