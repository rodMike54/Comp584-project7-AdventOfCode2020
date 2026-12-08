// COMP 584 - Project 7 Day 7 - Handy Haversacks
//Michael Rodriguez

// References:

// readFileSync() reads the input file.
// https://nodejs.org/api/fs.html#fsreadfilesyncpath-options

// trim() removes extra whitespace.
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/trim

// split() separates the rules and bag information.
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/split

// Number() converts the bag quantity into a number.
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number

// push() adds a bag to an array.
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/push

// Object.keys() returns the names of the bags.
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/keys

// Recursion allows a function to call itself.
// https://developer.mozilla.org/en-US/docs/Glossary/Recursion

//require to import file module
const fs = require("fs");

// Read the input and separate each rule.
const lines = fs.readFileSync("day7.txt", "utf8")
    .trim()
    .split(/\r?\n/);

// Store the bag rules in an object.
let rules = {};

// Separate each bag from the bags it contains.
for (let i = 0; i < lines.length; i++)
{
    let parts = lines[i].split(" bags contain ");
    let color = parts[0];

    rules[color] = [];

    // Skip bags that do not contain other bags.
    if (parts[1] === "no other bags.")
    {
        continue;
    }

    let bags = parts[1].split(", ");

    // Separate the quantity and color of each bag.
    for (let j = 0; j < bags.length; j++)
    {
        let words = bags[j].split(" ");
        let quantity = Number(words[0]);
        let bagColor = words[1] + " " + words[2];

        rules[color].push({
            color: bagColor,
            quantity: quantity
        });
    }
}

// The idea is to check the bags inside each bag.
// If a shiny gold bag is not directly inside,
// check the other bags using recursion.
function containsGold(color)
{
    let bags = rules[color];

    for (let i = 0; i < bags.length; i++)
    {
        if (bags[i].color === "shiny gold")
        {
            return true;
        }

        // Check the bags inside the current bag.
        if (containsGold(bags[i].color))
        {
            return true;
        }
    }

    return false;
}

// Part 1 checks every bag color to see if it
// can eventually contain a shiny gold bag.
function partOne()
{
    let total = 0;
    let colors = Object.keys(rules);

    for (let i = 0; i < colors.length; i++)
    {
        if (containsGold(colors[i]))
        {
            total++;
        }
    }

    return total;
}

// The idea is to count each bag and the bags inside it.
// Recursion allows us to continue until a bag is empty.
function countBags(color)
{
    let total = 0;
    let bags = rules[color];

    for (let i = 0; i < bags.length; i++)
    {
        let quantity = bags[i].quantity;

        // Count the bag itself and all bags inside it.
        total += quantity * (1 + countBags(bags[i].color));
    }

    return total;
}

// Part 2 starts with the shiny gold bag and
// counts all the bags stored inside it.
function partTwo()
{
    return countBags("shiny gold");
}

// Display the results.
console.log("Part 1:", partOne());
console.log("Part 2:", partTwo());
