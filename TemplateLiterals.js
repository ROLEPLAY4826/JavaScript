/*

Meaning:
    Template literals are string literals allowing embedded expressions, multi-line strings, and string interpolation.

Why Template Literals Exist:
    1. Easier string interpolation — allows embedding variables and expressions directly within strings.
    2. Multi-line strings — enables creating strings that span multiple lines without special characters.
    3. Improved readability — makes complex string constructions clearer and more maintainable.

Structure:
    1. Basic Syntax:
        Use backticks (` `) to define a template literal.
            Example:
                `This is a template literal`

    2. Embedding Expressions:
        Use ${expression} to embed variables or expressions.
            Example:
                let name = "John";
                `Hello, ${name}!`

*/


//Examples:
    let user = "Alice";
    let age = 30;

    console.log(`User ${user} is ${age} years old.`);