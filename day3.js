// COMP 584 - Project 7 Day 3 - Toboggan Trajectory
// Michael Rodriguez 

// References:

// readFileSync() reads the input file.
// https://nodejs.org/api/fs.html#fsreadfilesyncpath-options

// trim() removes extra whitespace.
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/trim

// split() separates the input into rows.
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/split

// The remainder operator allows the map to repeat.
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Remainder

//import file module to read files
const fs = require("fs");

// Read the input and separate each row.
const map = fs.readFileSync("day3.txt", "utf8")
    .trim()
    .split(/\r?\n/);

// The idea is to move through each row and count the trees.
// Since the map repeats, use the remainder operator to
// return to the beginning when passing the edge.
// Using parameters allows different slopes to use the same function.
function countTrees(right, down)
{
    let trees = 0;
    let position = 0;
    let width = map[0].length;

    // Move through the map based on the slope.
    for (let i = down; i < map.length; i += down)
    {
        // Move right and wrap around the map.
        position = (position + right) % width;

        // Check if the current position contains a tree.
        if (map[i][position] === "#")
        {
            trees++;
        }
    }

    return trees;
}

// Part 1 only requires one slope.
// Move three spaces right and one space down.
function partOne()
{
    return countTrees(3, 1);
}

// Part 2 uses the same logic with different slopes.
// Count the trees for each slope and multiply the results.
function partTwo()
{
    let slope1 = countTrees(1, 1);
    let slope2 = countTrees(3, 1);
    let slope3 = countTrees(5, 1);
    let slope4 = countTrees(7, 1);
    let slope5 = countTrees(1, 2);

    return slope1 * slope2 * slope3 * slope4 * slope5;
}

// Display the results.
console.log("Part 1:", partOne());
console.log("Part 2:", partTwo());
