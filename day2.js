//Comp 584 Project 7 - Day 2: Password Philosophy
//Michael Rodriguez

//imports the file read module
const fs = require("fs");

// Read the input file and separate each line.
const passwords = fs.readFileSync("day2.txt", "utf8")
    .trim()
    .split(/\r?\n/);

// Part 1
function partOne()
{
    let valid = 0;

    // Loop through each password.
    for (let i = 0; i < passwords.length; i++)
    {
        // Separate the range, letter, and password.
        let parts = passwords[i].split(" ");
        let range = parts[0].split("-");

        // Convert the range into numbers.
        // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number
        let min = Number(range[0]);
        let max = Number(range[1]);

        let letter = parts[1][0];
        let password = parts[2];
        let count = 0;

        // Count how many times the letter appears.
        for (let j = 0; j < password.length; j++)
        {
            if (password[j] === letter)
            {
                count++;
            }
        }

        // Check if the count is within the allowed range.
        if (count >= min && count <= max)
        {
            valid++;
        }
    }

    return valid;
}

// Part 2
function partTwo()
{
    let valid = 0;

    // Loop through each password.
    for (let i = 0; i < passwords.length; i++)
    {
        let parts = passwords[i].split(" ");
        let range = parts[0].split("-");

        // Subtract 1 because JavaScript indexes start at 0.
        let first = Number(range[0]) - 1;
        let second = Number(range[1]) - 1;

        let letter = parts[1][0];
        let password = parts[2];

        // Check if each position contains the required letter.
        let firstMatch = password[first] === letter;
        let secondMatch = password[second] === letter;

        // Only one position can contain the letter.
        if (firstMatch !== secondMatch)
        {
            valid++;
        }
    }

    return valid;
}

// Display the results for both parts.
console.log("Part 1:", partOne());
console.log("Part 2:", partTwo());
