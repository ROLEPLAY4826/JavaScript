/*

Meaning:
    Assignment Operator is the operator that use to change the specific value of literals or variables.

Using:
    To assign we use " = " ( Equal Sign )

Structure:
    To assign:
        Variables = value;
        *** Variables is the name of the variable that you wanna assign value to.
        *** value is the value that you wanna assign to the variable.

    To set specific value:
        literals[#] = value;
        *** literals is the name of the literal that you wanna assign value to.
        *** # is the index of the literal that you wanna assign value to. [ Indexed 0 ]
        *** value is the value that you wanna assign to the specific index of the literal.

*/

//Examples:
    //Declaring variable:
        let Var1;

    //Assigning value to it:
        Var1 = 100;     

    //Set the value to the terminal:
        console.log(Var1);

    //Declaring array:
        let myArr = [1,2,3,4,5];

    //Set the value of index 0 to 100:
        myArr[0] = 100;

    //Set the value of the array to the terminal:
        console.log(myArr);