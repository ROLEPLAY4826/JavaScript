/*

Applying:
    Arithmetic operations are used to perform mathematical calculations between numbers.

Operations/Symbols:
    1. Addition                +
    2. Subtraction             -
    3. Multiplication          *
    4. Division                /
    5. Modulo ( Remainder )    %
    6. Exponentation           **
    7. Increment               ++
    8. Decrement               --
    9. Unary Plus              +
    10. Unary Minus            -



Structure:
    1. Addition:
        Adds two numbers together:
            a + b;
            *** a and b are numbers.

    2. Subtraction:
        Subtracts one number from another:
            a - b;
            *** a and b are numbers.

    3. Multiplication:
        Multiplies two numbers:
            a * b;
            *** a and b are numbers.
    
    4. Division:
        Divides one number by another:
            a / b;
            *** a and b are numbers.

    5. Modulo ( Remainder ):
        Returns the remainder of a division operation:
            a % b;
            *** a and b are numbers.

    6. Exponentation:
        Raises a number to the power of another number:
            a ** b;
            *** a and b are numbers.

    7. Increment:
        Increases the number by one:
            a++;    
            *** a is the number.

    8. Decrement:
        Decreases the number by one:
            a--;
            *** a is the number.

    9. Unary Plus:
        Converts its operand to a number:
            +a;
            *** a is the value to be converted.

    10. Unary Minus:
        Converts its operand to a number and negates it:
            -a;
            *** a is the value to be converted.

    ^^^ You can also use compound assignment operators for arithmetic operations:
        ( Includes: +=, -=, *=, /=, %=, **= )
        ( Excludes: Increment, Decrement, Unary Plus, Unary Minus )


*/


//Examples:
    //General Arithmetic Operations:
        console.log("---------")
        let x = 10;
        let y = 5;
        let sum = x + y;               // Addition
        console.log(`The sum of the number is ${sum}`)
        let difference = x - y;        // Subtraction
        console.log(`The difference of the number is ${difference}`)
        let product = x * y;           // Multiplication
        console.log(`The product of the number is ${product}`)
        let quotient = x / y;          // Division
        console.log(`The quotient of the number is ${quotient}`)
        let remainder = x % y;         // Modulo
        console.log(`The remainder of the number is ${remainder}`)
        let power = x ** y;            // Exponentation
        console.log(`The power of the number is ${power}`)

    //Increment and Decrement:
        console.log("---------")
        let a = 1;
        a++;                      // Increment
        console.log(`The value of the number is ${a}`)
        a--;                      // Decrement
        console.log(`The value of the number is ${a}`)

    //Unary Plus and Unary Minus:
        console.log("---------")
        let strNum = "42";
        let num1 = +strNum;
        console.log(`The value of the number is ${num1}`)
        let num2 = -strNum;
        console.log(`The value of the number is ${num2}`)

