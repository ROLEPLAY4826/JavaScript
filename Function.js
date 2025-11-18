/*

Meaning:
    Function is the format that we made my ourselve.

Applying:
    Used for repeated the code.


Structure:
    General:
        function ( Name1 )(..., ..., ....); {
            executed_code
        }

        Declare it as the variable:
            let ( FunctionName ) = function(parameter1, parameter2, ... ) { executed_code }

        Using arrow function:
            let ( FunctionName ) = (parameter1 , parameter2, ...) => ( executed_code ) )

    Generator function:
        function* ( Name1 )(..., ..., ....); {
            executed_code
        }

*/

//Example:
    //Genaral:
        function Cooked(V1, V2, V3) {
            console.log(V1 + V2 + V3);
        }

        Cooked("He ", "got ", "cooked.")

        function F1(V1, Symbol, V2) {
            let A = V1
            let B = V2
            if (Symbol == "+") {
                console.log(A + B)
            }

            if (Symbol == "-") {
                console.log(A - B)
            }

            if (Symbol == "*") {
                console.log(A * B)
            }

            if (Symbol == "/") {
                console.log(A / B)
            }

            if (Symbol == "%") {
                console.log(A % B)
            }
        }

F1(500, "%", 3)

        //Declare a function
            let myFun3 = function(a, b) {return a * b}
            console.log(myFun3(20, 50))

        //Using arrow function
            let myFun4 = (a, b) => (a * (b**2))
            console.log(myFun4(3, 9))

    //Generator function
        function* countUp() {
            let n = 1;
            while (true) {
                yield n++;
            }
        }

        const counter = countUp()

        console.log(counter.next().value); // 1
        console.log(counter.next().value); // 2
        console.log(counter.next().value); // 3