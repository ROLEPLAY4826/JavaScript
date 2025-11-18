/*

Meaning:
    Comparison operator is the operator that use to compare true and false for logical reason.

Using:
    Comparison operator use to compair boolean for specific condition.

More information:
    There are 7 steps for comparing data:
        1. get datatypes

        2. handle undefined and null:
             Special rules:
                  undefined == null → true
                  undefined === null → false
                  undefined > null → false
                  null < undefined → false
                  undefined >= null → false
                  null <= undefined → false
                  
        3. check for type equality:
              If both operands are the same type, compare them directly:
                  Numbers → numeric comparison
                  Strings → lexicographical comparison
                  Booleans → true > false
                  Objects → check reference equality

        4. Perform Type Conversion (Coercion)
              If types differ and using ==, JS converts one type to another:
                  String → Number
                  Boolean → Number
                  Object → Primitive (via/by valueOf or toString)

        5. Compare Numbers
              After conversion, compare numeric values:
              NaN → always false
              +0 and -0 → equal
              
        6. Compare Strings
              Lexicographical comparison (Unicode code point order)

        7. Finalize Result
              Return true or false depending on the comparison rules above.

        *** All operators perfrom with all the rules above respectively.

8 Operators:
    Loose equal to oparator:
        Check if the statement is the same but don't check the datatype:
            statement1 == statement2
            *** statement1 statement2 are the boolean or condition or data that you want to compair.
                After the conversion if statement1 is equal to statement2 return true otherwise return false.

    Loose not equal operator:
        Check if the value is not the same as the other value but don't check the datatype: 
            statement1 != statement2
            *** statement1 statement2 are the boolean or condition or data that you want to compair.
                After the conversion if statement1 is equal to statement2 return false otherwise return false.

    Strict equal sign:
        Check if the value is the same and check the datatype:
            statement1 === statement2
            *** statement1 statement2 are the boolean or condition or data that you want to compair.
                After the conversion if statement1 is equal to statement2 and the datatypes are the same return true otherwise return false.
    
    Strict not equal sign:
        Check if the value is not the same as the other value and check the datatype:
            statement1 !== statement2
            *** statement1 statement2 are the boolean or condition or data that you want to compair.
                After the conversion if statement1 is equal to statement2 and datatypes are the same return false otherwise return true.
    
    Greater than:
        Check if the statement1 is greater than statement2
            statement1 > statement2
            *** statement1 statement2 are the boolean or condition or data that you want to compair.
                After the conversion if statement1 is greater than statement2 return true otherwise return false.
    
    Less than:
        Check if the statement1 is less than statement2
            statement1 < statement2
            *** statement1 statement2 are the boolean or condition or data that you want to compair.
                After the conversion if statement1 is less than statement2 return true otherwise return false.
    
    Greater than or equal to:
        Check if statement1 is greater than statement2 or equal to statement2:
            statement1 >= statement2
            *** statement1 statement2 are the boolean or condition or data that you want to compair.
                After the conversion if statement1 is greater than statement2 or equal return true otherwise return false.

    Less than or equal to:
        Check if statement1 is less than statement2  or equal to statement2:
            statement1 <= statement2
            *** statement1 statement2 are the boolean or condition or data that you want to compair.
                After the conversion if statement1 is less than statement2 or equal return true otherwise return false.

*/  