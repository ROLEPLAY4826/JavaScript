/*
Meaning:
    Index operator is used to find the index of a data in an iterable structure data like strings, arrays, etc.

Applying:
    Used to access elements/value within data structures such as strings and arrays by specifying their position.

Structure:
    ( Data/Iterable )[#];

    *** Data/Iterable is the data structure you want to access its element.
    *** # is the index number of the element you want to access.

    ^^^ If value that you want to access is undefined index it will return undefined value.

*/

//Examples:
    //Get the character from the assigning index
        console.log("--------")
        "TestText"[0];
        console.log("TestText"[0]);
        console.log("TestText"[1]);
        console.log("TestText"[2]);
        console.log("TestText"[3]);
        console.log("TestText"[4]);

    //Find last letter of the strings
        console.log("--------")
        console.log("TestText"["TestText".length - 1]);