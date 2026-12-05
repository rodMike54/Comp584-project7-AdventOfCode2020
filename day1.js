//Comp 584 Project 7 - Day 1: Report Repair
//Michael Rodriguez



//import the file system module
const fs = require("fs");

//read the input file and convert each line into a number
const numbers = fs.readFileSync("day1.txt", "utf8")
    .trim().split(/\r?\n/).map(Number);

//seperate the parts to understand which function is for what

//part 1
//a function to find two numbers that add up to 2020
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