/*

Applying:
    Use to organize our strings

Here is the code that we use:

    1.  \'  single quote
    2.  \"  double quote
    3.  \\  backslash
    4.  \n  newline
    5.  \r  carriage return
    6.  \t  tab
    7.  \b  backspace
    8.  \f form feed

*/

//Examples:
    //Adding only one character of single quote into the strings
        let myStr = "Firstline\'Secondline";
        console.log(myStr);

    //Adding only one character of double quote into the strings
        myStr = "Firstline\"Secondline";
        console.log(myStr);
    
    //Adding only one character of \ into the strings
        myStr = "Firstline\\Secondline";
        console.log(myStr);

    //Creting new line between line 1 and line 2
        myStr = "Firstline\r\nSecondline";
        console.log(myStr);
    
    //Make a tab between 2 strings
        myStr = "Firstline\tSecondline";
        console.log(myStr);

    //Move the selection to the left 1 character
        myStr = "Firstline\bSecondline";
        console.log(myStr);

    //Send the content of the page to the printer
        myStr = "Firstline\fSecondline";
        console.log(myStr);