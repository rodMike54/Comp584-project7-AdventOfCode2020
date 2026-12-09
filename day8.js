// COMP 584 - Project 7 Day 8 - Handheld Halting
//Michael Rodriguez

// References:

// readFileSync() reads the input file.
// https://nodejs.org/api/fs.html#fsreadfilesyncpath-options

// trim() removes extra whitespace.
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/trim

// split() separates the instructions and values.
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/split

// Number() converts the instruction value into a number.
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number

// includes() checks if an instruction was already visited.
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/includes

// push() adds a visited instruction to the array.
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/push

//import the file module 
const fs = require("fs");

// Read the input and separate each instruction.
const instructions = fs.readFileSync("day8.txt", "utf8")
    .trim()
    .split(/\r?\n/);

// The idea is to keep track of the instructions already
// visited to prevent the program from looping forever.
// The change parameter allows one instruction to be
// changed without modifying the original array.
function runProgram(change)
{
    let accumulator = 0;
    let position = 0;
    let visited = [];

    // Continue while the position is inside the program.
    while (position >= 0 && position < instructions.length)
    {
        // Stop if the instruction was already visited.
        if (visited.includes(position))
        {
            return {
                accumulator: accumulator,
                finished: false
            };
        }

        visited.push(position);

        // Separate the instruction from its value.
        let parts = instructions[position].split(" ");
        let operation = parts[0];
        let value = Number(parts[1]);

        // Change the selected instruction for Part 2.
        if (position === change)
        {
            if (operation === "jmp")
            {
                operation = "nop";
            }
            else if (operation === "nop")
            {
                operation = "jmp";
            }
        }

        // Add the value to the accumulator.
        if (operation === "acc")
        {
            accumulator += value;
            position++;
        }
        // Jump to another instruction.
        else if (operation === "jmp")
        {
            position += value;
        }
        // Move to the next instruction.
        else if (operation === "nop")
        {
            position++;
        }
    }

    // Check if the program reached the end.
    return {
        accumulator: accumulator,
        finished: position === instructions.length
    };
}

// Part 1 runs the original program without changing
// any instructions and returns the accumulator.
function partOne()
{
    let result = runProgram(-1);

    return result.accumulator;
}

// Part 2 uses trial and error to find the incorrect
// instruction. Change one instruction at a time
// until the program finishes without looping.
function partTwo()
{
    for (let i = 0; i < instructions.length; i++)
    {
        let parts = instructions[i].split(" ");
        let operation = parts[0];

        // Only jmp and nop instructions can be changed.
        if (operation === "jmp" || operation === "nop")
        {
            let result = runProgram(i);

            // Return the accumulator if the program finishes.
            if (result.finished)
            {
                return result.accumulator;
            }
        }
    }

    return -1;
}

// Display the results.
console.log("Part 1:", partOne());
console.log("Part 2:", partTwo());
