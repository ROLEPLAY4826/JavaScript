/*
Meaning:
    Loop is a code block that repeat the code inside the code block it until the condition is met.

Structure:
    1. For loop:
        Repeat the code inside the block in specific number of time:
            for (initialzation; executed_condition; increment) {

                Executed_Code

            }

            *** initialzation is the part that you declare and assign variable.
            *** executed_condition is the condition that tell the loop to repeat more or not.
                ( True: repeat )
                ( False: stop repeated )
            *** increment is the statement that use the variable from the initialzation.
            *** Executed_Code are the codes that you want to run inside the for loop block.

        Get indexs/keys of the iterators:
            for (declare_word Wanted_Variable in iterator) {
                
                Executed_Code

            }

            *** declare_word is the word that use to declare variable.
                ( Includes: const let var )
            *** Wanted_Variable is the name of the variable that you want to use in the for loop block.
            *** iterator is any data that can be iterable.
                ( Ex. arrays, object, set, map, ... )
            *** Executed_Code are the codes that you want to run inside the for loop block.
            
        Get value from the iterators:
            for (declare_word Wanted_Variable of iterator) {
                
                Executed_Code

            }

            *** declare_word is the word that use to declare variable.
                ( Includes: const let var )
            *** Wanted_Variable is the name of the variable that you want to use in the for loop block.
            *** iterator is any data that can be iterable.
                ( Ex. arrays, object, set, map, ... )
            *** Executed_Code are the codes that you want to run inside the for loop block.

        Destructuring value from the iterators:
            for (declare_word [Wanted_Variable1, Wanted_Variable2, ... ] of iterator) {

                Executed_Code

            }

            *** declare_word is the word that use to declare variable.
                ( Includes: const let var )
            *** Wanted_Variable1 Wanted_Variable2 ... are the name of the variable from destructuring iterators that you want to use in the for loop block.
            *** iterator is any data that can be iterable.
                ( Ex. arrays, object, set, map, ... )
            *** Executed_Code are the codes that you want to run inside the for loop block.

    2. While loops:
        Repeat the code inside the block untill the condiiton is met:
            while ( Condition ) {

                Executed_Code

            }

            *** Condition is the parameter that should return boolean.
            *** Executed_Code are the codes that you want to run inside the while loop block.

        Run the code first if the condition is met repeat otherwise if not stopped:
            do {

                Executed_Code

            } while ( Condition )

            *** Condition is the parameter that should return boolean.
            *** Executed_Code are the codes that you want to run inside the while loop block.

*/


//Examples:
    // 1. For loop:
        console.log("-----")
        for (let i = 1; i <= 5; i++) {
            console.log(i)
        }

    // 2. For ... in loop:
        console.log("-----")
        const myArr1 = [520, 120, 360]
        for (const i in myArr1) {
            console.log(i)
        }

    // 3. For ... of loop:
        console.log("-----")
        const myArr2 = [520, 120, 360]
        for (const i of myArr2) {
            console.log(i)
        }

    // 4. Destructuring in For ... of loop:
        console.log("-----")
        const myArr3 = [[1, 2], [3, 4], [5, 6]]
        for (const [a, b] of myArr3) {
            console.log("a: " + a + ", b: " + b)
        }

    //5. While loop:
        console.log("-----")
        let x = 1
        while ( x <= 5 ) {
            console.log(x)
            x++
        }

    //6. Do .. while loop:
        console.log("-----")
        let y = 1
        do {
            console.log(y)
            y++
        } while ( y <= 5 )