/*

Applying:
    Variables use to store data to use it later.
        To make and use variables we need to do 2 steps:
            1.Declare we use (var, let, const).
            2.Assign we use = to set that variable.
    
Structure:

    To declare:
        declare_word ( VariableName1 );
        declare_word ( VariableName1 ) = value; 
    
    To assign:
        ( VariableName1 ) = value;
        ( VariableName2 ) = value;

    *** VariableName1 VariableName2 are the name of the value placeholder.
    *** value is the data that you want to store in that variable.
    *** declare_word is the word that use to create variable ( var, let, const ).

    ^^^ Variable names rules:
            1. Can contain letters, digits, underscores, and dollar signs.
            2. Must begin with a letter, underscore (_), or dollar sign ($).
            3. Are case sensitive (myVar and myvar are different variables).
            4. Cannot be a reserved keyword (like let, const, var, function, etc.).


*/


//Examples:
    //To declare:
        var MyVariable1;
        let MyVariable2;
        const MyVariable3 = 30;

        var MyVariable4 = 1000;
        let MyVariable5 = 2000;

    //To assign:
        MyVariable1 = 10;
        MyVariable2 = 20;