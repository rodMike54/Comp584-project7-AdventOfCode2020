// COMP 584 - Project 7 Day 4 - Passport Processing
// Michael Rodriguez

// References:

// readFileSync() reads the input file.
// https://nodejs.org/api/fs.html#fsreadfilesyncpath-options

// trim() removes extra whitespace.
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/trim

// split() separates passports and their fields.
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/split

// Number() converts strings into numbers.
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number

// endsWith() checks the height unit.
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/endsWith

// slice() removes the height unit.
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/slice

// includes() checks if an array contains a value.
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/includes

// test() checks if a string matches a pattern.
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/RegExp/test

// imports file module to read files 
const fs = require("fs");

// Separate each passport by its blank line.
const passports = fs.readFileSync("day4.txt", "utf8")
    .trim()
    .split(/\r?\n\r?\n/);

// Store the required fields. Country ID is optional.
const required = ["byr", "iyr", "eyr", "hgt",
                  "hcl", "ecl", "pid"];

// The idea is to store each passport as an object.
// This makes it easier to check each field by its name.
function getFields(passport)
{
    let fields = {};
    let parts = passport.split(/\s+/);

    // Separate each field name from its value.
    for (let i = 0; i < parts.length; i++)
    {
        let pair = parts[i].split(":");
        fields[pair[0]] = pair[1];
    }

    return fields;
}

// Check if all required fields exist.
function hasRequiredFields(fields)
{
    for (let i = 0; i < required.length; i++)
    {
        if (fields[required[i]] === undefined)
        {
            return false;
        }
    }

    return true;
}

// Part 1 only checks if the required fields exist.
// Loop through each passport and count the valid ones.
function partOne()
{
    let valid = 0;

    for (let i = 0; i < passports.length; i++)
    {
        let fields = getFields(passports[i]);

        if (hasRequiredFields(fields))
        {
            valid++;
        }
    }

    return valid;
}

// Check the height based on its unit.
function validHeight(height)
{
    // Remove the unit and convert the height to a number.
    let value = Number(height.slice(0, -2));

    if (height.endsWith("cm"))
    {
        return value >= 150 && value <= 193;
    }

    if (height.endsWith("in"))
    {
        return value >= 59 && value <= 76;
    }

    return false;
}

// Part 2 checks both the fields and their values.
// Check each requirement separately to make the
// conditions easier to understand.
function validPassport(fields)
{
    if (!hasRequiredFields(fields))
    {
        return false;
    }

    // Check the birth year.
    if (!/^\d{4}$/.test(fields.byr) ||
        Number(fields.byr) < 1920 ||
        Number(fields.byr) > 2002)
    {
        return false;
    }

    // Check the issue year.
    if (!/^\d{4}$/.test(fields.iyr) ||
        Number(fields.iyr) < 2010 ||
        Number(fields.iyr) > 2020)
    {
        return false;
    }

    // Check the expiration year.
    if (!/^\d{4}$/.test(fields.eyr) ||
        Number(fields.eyr) < 2020 ||
        Number(fields.eyr) > 2030)
    {
        return false;
    }

    // Check the height.
    if (!validHeight(fields.hgt))
    {
        return false;
    }

    // Hair color must start with # and have six valid characters.
    if (!/^#[0-9a-f]{6}$/.test(fields.hcl))
    {
        return false;
    }

    // Store the accepted eye colors.
    let colors = ["amb", "blu", "brn", "gry",
                  "grn", "hzl", "oth"];

    if (!colors.includes(fields.ecl))
    {
        return false;
    }

    // Passport ID must contain exactly nine digits.
    if (!/^\d{9}$/.test(fields.pid))
    {
        return false;
    }

    // All requirements were met.
    return true;
}

// Count passports that meet all Part 2 requirements.
function partTwo()
{
    let valid = 0;

    for (let i = 0; i < passports.length; i++)
    {
        let fields = getFields(passports[i]);

        if (validPassport(fields))
        {
            valid++;
        }
    }

    return valid;
}

// Display the results.
console.log("Part 1:", partOne());
console.log("Part 2:", partTwo());
