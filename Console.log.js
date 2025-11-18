/*

Using:
    Use console.log() to send our message to the terminal.

Structure:
    console.log(data);
    *** data is the value that you want to send to the terminal.

*/


//Examples:
    console.log(123);        //It number
    console.log("Hello World");   //It string
    console.log(true);       //It boolean
    console.log(BigInt(12345678910111213141516171819202122232425262728293031323343536373839)); //It is bigints
    console.log(12345678910111213141516171819202122232425262728293031323343536373839n); //It is bigints
    console.log(undefined);  //It is undefined
    console.log(null);
    console.log({name: "John", age: 30, city: "New York"}); //It is object
    console.log([1, 2, 3, 4, 5]); //It is arrays
    console.log(function myFunction(){ return "Hello World" }); //It is function
    console.log(Symbol("id")); //It is symbol
    console.log(10n + 20n); //It is bigints operation
    console.log(/VS CODE/); //It is regular expression
    console.log(new Date()); //It is date object
    console.log(new Error("This is an error message")); //It is error object
    console.log(Math.PI);