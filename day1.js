//Comp 584 Project 7 - Day 1: Report Repair
// Michael Rodriguez

// References:
// Node.js file system module for reading the input file.
// https://nodejs.org/api/fs.html#fsreadfilesyncpath-options

// trim() removes extra whitespace from the input.
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/trim

// split() separates the input into individual lines.
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/split

// map() converts each element using the Number function.
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/map

// Number() converts strings into numbers.
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number



//import the file system module
const fs = require("fs");

//read the input file and convert each line into a number
const numbers = fs.readFileSync("day1.txt", "utf8")
    .trim().split(/\r?\n/).map(Number);

//seperate the parts to understand which function is for what

//Part 1 Logic:
// My approach is to use two loops to compare each number
// with the remaining numbers until their sum equals 2020.
// Starting the second loop at i + 1 prevents checking
// the same number twice or repeating a combination.
// Once a pair is found, return the product.


// part 1
// a function to find two numbers that add up to 2020
function partOne()
{

    //loop through each number in the array
    for (let i = 0; i < numbers.length; i++)
    {

        //compare the first number with the remaining numbers
        for (let j = i + 1; j < numbers.length; j++)
        {

            //check if both numbers add up to 2020
            if (numbers[i] + numbers[j] === 2020)
            {

                //multiply the two numbers and return the result
                return numbers[i] * numbers[j];

            }

        }

    }

}

// Part 2 lodgic:
// Part 2 uses the same logic as Part 1 but adds a third
// loop because three numbers must add up to 2020.
// Once the three numbers are found, return their product.
//

//part 2
//a function to find three numbers that add up to 2020
function partTwo()
{

    //loop through the first number
    for (let i = 0; i < numbers.length; i++)
    {

        //loop through the second number
        for (let j = i + 1; j < numbers.length; j++)
        {

            //loop through the third number
            for (let k = j + 1; k < numbers.length; k++)
            {

                //check if all three numbers add up to 2020
                if (numbers[i] + numbers[j] + numbers[k] === 2020)
                {

                    //multiply all three numbers
                    return numbers[i] * numbers[j] * numbers[k];

                }

            }

        }

    }

}

//print the answers for both parts
console.log("Part 1:", partOne());
console.log("Part 2:", partTwo());