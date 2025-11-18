/*

Meaning:
    Conditions is the statement that use to check if the condition is true or false.
    
Using:
    Use for checking or changing flow of the program.

Structure:
    If Statement:
        Runs a block of code if a condition is true:
            if ( Condition ) {

                Executed_Code

            }

            *** Condition is the parameter that should return boolean.
            *** Executed_Code are the codes that you want to run inside the if statement block.

    If ... else Statement:
        Runs a block of code if a condition is true otherwise run the code in the else:
            if ( Condition ) {

                Executed_Code

            } else {

                Executed_Code

            }

            *** Condition is the parameter that should return boolean.
            *** Executed_Code are the codes that you want to run inside the if statement block.

    If ... else if ... else Statement:
        Runs a block of code if a condition is true otherwise check the condition of the else if statement until the last one:
            if ( Condition ) {

                Executed_Code

            } else if ( Condition ) {

                Executed_Code

            } else {

                Executed_Code

            }

            *** Condition is the parameter that should return boolean.
            *** Executed_Code are the codes that you want to run inside the if statement block.

    Switch:
        Used when you need to compare one value to many possible matches (cleaner than many else ifs)
        ( If not any case is matched executed the default )
        ( We should use break after each case's code block ):
            switch ( Compaired_Data ) {

                case Wanted_Data1:

                    Executed_Code
                    break;

                case Wanted_Data2:

                    Executed_Code
                    break;

                default:

                    Executed_Code

            }

            *** Compaired_Data is te data that you want to get the value from to check in each case.
            *** Wanted_Data1 Wanted_Data2 ... are the data that you want to check if it is.
            *** Executed_Code are the codes that you want to run inside the switch statement block.

    Ternary Operator (? :):
        Simply a shorthand for if...else:
            Condition ? Executed_Code_True : Executed_Code_False
            
            *** Condition is the parameter that should return boolean.
            *** Executed_Code_True is the code that you want to run or data that you want to return if the Condition is true.
            *** Executed_Code_False is the code that you want to run or data that you want to return if the Condition is false.

*/


//Examples:
    //1. If statement:
        console.log("--------")
        let age = 18
        if (age >= 18) {
            console.log("You are an adult.")
        }

    //2. If ... else statement:
        console.log("--------")
        let time = 120
        if (time > 60) {
            console.log("It has been more than an hour.")
        } else {
            console.log("It has been less than an hour.")
        }

    //3. If ... else if ... else statement:
        console.log("--------")
        let score = 85
        if (score >= 90) {
            console.log("Grade A")
        } else if (score >= 80) {
            console.log("Grade B")
        } else {
            console.log("Grade C or below")
        }

    //4. Switch statement:
        console.log("--------")
        let fruit = "yellow";
        switch ( fruit ) {
            case "red":
                console.log("Apple");
                break;
            case "yellow":
                console.log("Banana");
                break;
            case "green":
                console.log("Kiwi");
                break;
            default:
                console.log("Invalid fruit");
        }
        
    //5. Ternary Operator:
        console.log("--------")
        let isMember = true
        let discount = isMember ? 0.1 : 0
        console.log("Discount: " + (discount * 100) + "%")
    