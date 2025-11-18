/*

Meaning:
    Scope is the current context in which variables, functions, and objects are accessible (visible and usable).

Why Scope Exists:
    1. Prevent name conflicts — so two variables can have the same name in different parts of a program without interfering.
    2. Control access — so data isn’t accidentally modified from outside its intended area.
    3. Help memory management — once a scope ends, its variables can be removed from memory.

Types:
    1. Global Scope:
          Anything declared outside of all functions, classes, or blocks.
          Accessible anywhere in your JavaScript program.
          Exists as long as the program runs.
        Limit:
            Global scope has no limit inside the same script — any function or block can read or modify it (unless it’s shadowed).

    2. Function Scope (Local Scope):
          Variables declared inside a function are accessible only within that function.
          Created when the function runs and destroyed when it finishes.

        Limit:
            The variable cannot be accessed outside the function where it was declared.

    3. Block Scope
          Introduced with let and const keyword in ES6.
          A block means anything between { }, such as in:
          3.1 if statements
          3.2 for loops
          3.3 while loops
          
          *** Variables declared inside a block can only be accessed inside that block.

        Limit:
            Once the code exits that { } block, those variables disappear — they can’t be used outside.

    4. Lexical Scope (Static Scope)
          Determined by where a variable or function is written in the source code.
          Inner functions can access variables from outer scopes (because of closures).
          The relationship between nested scopes is decided at code creation time, not during execution.

        Limit:
            Lexical scope allows downward access (inner function can reach outer variables),
            but not upward (outer functions can’t reach inner variables).

    5. Module Scope (in ES Modules)
          In modern JavaScript modules (files with import / export), variables declared are private to that module.
          Only exported items can be accessed by other files.

        Limit:
            Other modules cannot see variables inside unless explicitly exported.
            This prevents pollution of the global scope.


Structure:
    1. Global Scope ( Can be accesed from anywhere):
        ( Variable1 )           <-- This is global scope variable

    2. Local scope ( Function scope, can be accesed only inside the function ):
        function myFun() {

            ( Variable2 )       <-- This is local scope variable

        }
    
    3. Block scope ( Can be accesed only inside the block ):
        {
            ( Variable3 )           <-- This is block scope variable
        }

    4. Lexical scope ( Nested function scope, inner function can access outer function variables ):
        function outerFun() {
        
            ( OuterVariable )       <-- This is outer function variable

            function innerFun() {

                ( InnerVariable )   <-- This is inner function variable

            }
        }

    5. Module scope ( Can be accesed only inside the module/file, unless exported ):

        ( Variable4 )           <-- This is module scope variable

        export { Variable4 };

    
*/