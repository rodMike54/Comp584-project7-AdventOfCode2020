// COMP 584 - Project 7 Day 6 - Custom Customs
// Michael Rodriguez

// References:

// readFileSync() reads the input file.
// https://nodejs.org/api/fs.html#fsreadfilesyncpath-options

// trim() removes extra whitespace.
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/trim

// split() separates the groups and people.
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/split

// includes() checks if a value already exists in an array.
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/includes

// includes() checks if a string contains a character.
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/includes

// push() adds a value to an array.
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/push

// Import the file system module.
const fs = require("fs");

// Separate the input into groups.
const groups = fs.readFileSync("day6.txt", "utf8")
    .trim()
    .split(/\r?\n\r?\n/);

// The idea is to store each unique answer in an array.
// If an answer already exists, do not add it again.
// This prevents counting the same question twice.
function partOne()
{
    let total = 0;

    // Loop through each group.
    for (let i = 0; i < groups.length; i++)
    {
        let people = groups[i].split(/\r?\n/);
        let answers = [];

        // Loop through each person.
        for (let j = 0; j < people.length; j++)
        {
            // Loop through each person's answers.
            for (let k = 0; k < people[j].length; k++)
            {
                let letter = people[j][k];

                // Only add answers that are not in the array.
                if (!answers.includes(letter))
                {
                    answers.push(letter);
                }
            }
        }

        // Add the number of unique answers.
        total += answers.length;
    }

    return total;
}

// Part 2 only counts answers shared by everyone.
// Start with the first person's answers and compare
// them with the remaining people in the group.
function partTwo()
{
    let total = 0;

    // Loop through each group.
    for (let i = 0; i < groups.length; i++)
    {
        let people = groups[i].split(/\r?\n/);

        // Loop through the first person's answers.
        for (let j = 0; j < people[0].length; j++)
        {
            let letter = people[0][j];
            let everyone = true;

            // Check if the remaining people have the answer.
            for (let k = 1; k < people.length; k++)
            {
                if (!people[k].includes(letter))
                {
                    everyone = false;
                    break;
                }
            }

            // Count the answer if everyone has it.
            if (everyone)
            {
                total++;
            }
        }
    }

    return total;
}

// Display the results.
console.log("Part 1:", partOne());
console.log("Part 2:", partTwo());
