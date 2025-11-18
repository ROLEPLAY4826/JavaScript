/*
            
Applying:
    Used for controlling the flow of loops and functions.

Structure:
    Break:
        Use to stop the code inside the code block then it jump out of the code block.
            break;
    
    Continue:
        Use to skip the current iteration of loop then continue to next literation.
            continue;

    Return:
        Use to exit from the function also can optionally return a value as the result of the function.
            return;
            return ( value );
            *** value is the thing tht you want to return from the function.
                ( Optional)


*/


//Examples:
    //Break:
        let c = 1;
        while (c <= 50) {
            if (c >= 10) { break }
        }

    //Continue:
        for (let i = 0; i <= 10; i++) {
            if (i === 5) { continue }
            console.log(i)
        }

    //Return:
        function fun1() {
            if (false) { return }
            console.log("Error")
        }