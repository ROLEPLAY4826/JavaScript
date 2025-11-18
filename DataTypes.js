/*

Using:
    Data is anything that is meaningful to computer.
    So, dataType is the type of the information or data that we want to assign it to be.
    
Information:
    DataTypes have different types, there are 8 datatypes and have 2 cartegories:
        1.Primitive Data Types
            1.String:
                Meaning:
                    The datatype used to represent textual data. Like a sequence of characters, such as letters, numbers, symbols, or spaces, enclosed within quotation marks.
                
                Using:
                    Used to represent and manipulate textual data.

                Examples:
                    "Hello world"
                    "Dollar $"
                    "Sharp #"
                    "!@$#*%&^_+)(/-*"
                    "     "

            2.Number:
                Meaning:
                    The datatype that represents numerical values.
                    All integer and decimal is number datatype.

                Using:
                    Used to represent numeric values use in numeric calculation.

                Examples:
                    1234            Integer
                    2+6             Integer
                    0.221313        Decimal
                    3.1515          Decimal
                    100020003000.6  Decimal
                    3/5             Decimal

            3.BigInt:
                Meaning:
                    The datatype that represent whole numbers larger than the Number type can safely handle.
                    Must end with n.

                Using:
                    Used to represent numeric values that exceed number datatype safe limit. 

                Examples:
                    546848654646854685468546854n
                    11n

            4.Boolean:
                Meaning:
                    The datatype that represents a logical entity and can have only one of two values: true or false.

                Using:
                    Often used in conditions and logic.
                
                Examples:
                    true
                    false
                    1 == 1
                    1 == 2
                    6 > 1.23

            5.Undefined:
                Meaning:
                    The datatype that represents the absence of a value. It's automatically assigned by JavaScript in several scenarios.

                Using:
                    Often used to check if something exists.

                Examples:
                    undefined
                    console.log(typeof(myUndefinedVar))

            6.Null:
                Meaning:
                    The datatype that represents the intentional absence of any object value.
                    (set by the programmer).

                Using:
                    Use null when you want to explicitly say “nothing here.”

                Examples:
                    null

            7.Symbol
                Meaning:
                    The datatype that represent a unique token or identity.
                    It doesn’t represent data like a string or number — it represents a distinct concept or key that no other value can duplicate.

                Using:
                    Mostly useful for adding hidden or special properties to objects.

                Examples:
                    Symbol("Id")
                    Symbol("Hello world")
                    Symbol("1235")

        2.Non-Primitive Data Types 
            8.Object:     ( The data types that have values and keys ) = { Name: "Brother", age: 50 }
                Meaning:
                    The datatypes that have collection of data stored as key–value pairs.

                Using:
                    To represent things with properties and values — like a user, a product, etc.
                    Use objects when you need to group related data or describe entities.

                Examples:
                    { password: 1234}
                    {
                        name: "Alice",
                        age: 25,
                        job: "Developer"
                    }
                    
            9.Array:
                Meaning:
                    the datatype that ordered store multiple data storage, list.

                Using:
                    The Array object is used to store multiple values in a single variable.
                    The [] constructor in declaration creates a new array.

                Examples:
                    [1, 5, 90, 15, 62, 30, 11]
                    ["Hello world", 100, 8.2, 89.2]

            10.Function:   ( A block of code that can be used many times ) = function myFunction() { ... }
                Meaning:
                    The datatype of reusable block of code designed to perform a task.

                Using:
                    Used to define behaviors, actions, or logic that you can call multiple times.

                Examples:
                    function myFun1() {}
                    x => x + 2

            11.Date:
                Meaning:
                    The datatype of built-in object that represents dates and times.

                Using:
                    Used Date when working with timestamps, logs, or scheduling.

                Examples:
                    new Date()
                    new Date("2025-10-05T10:30:00")
                    new Date(1000 * 60 * 60 * 24)

            12.RegExp:
                Meaning:
                    A special object for matching patterns in strings

                Using:
                    To search, validate, or replace text using patterns
                    Use RegExp when checking formats (like emails, phone numbers) or searching text.

                Examples:
                    /Hello world/
                    /hello/ig
                    /123/g
                    new Date(year, month, date, hours, minutes, seconds, milliseconds)
                    new Date(2025, 9, 5, 14, 30, 45)

            13.Map:
                Meaning:
                    The datatype which is the collection of key–value pairs, like an object.
                    But with more flexibility.

                Using:
                    Used when keys can be any type (not just strings).
                    Used to easy size tracking and ordering.
                    Use Map when you need key-value storage with any key type and predictable iteration order.

                Examples:
                    new Map()

            14.Set:
                Meaning:
                    The datatype which is the collection of unique values (no duplicates).

                Using:
                    To store a list of unique items or remove duplicates from arrays.
                    Use Set when you need uniqueness or quick “is this value present?” checks.

                Examples:
                    new Set()

            15.WeakMap:
                Meaning:
                    The datatype that is similar to Map, but keys must be objects and are weakly referenced.
                    They get automatically deleted when no longer used elsewhere.
                    Object-keyed map (auto-cleanup)

                Using:
                    To store private or temporary data tied to objects without preventing garbage collection.
                    Use WeakMap when you want to associate hidden data with objects safely.

                Examples:
                    new WeakMap()

            16.WeakSet:
                Meaning:
                    Similar to Set, but only stores objects, and they are weakly referenced
                    Object-only unique set (auto-cleanup)

                Using:
                    To track objects without preventing their cleanup from memory.
                    Use WeakSet when you need to track objects but don’t want to hold them in memory permanently.

                Examples:
                    new WeakSet()

    Every method of every types of data ( Most of the method do not change the original data):
        Primitive Data Types (stored directly in memory, immutable)
            1.String:
                To create:
                    declare_word name = " content "
                    *** declare_word is the word use to declare variables includes:
                        const, let, var
                    *** name is character that you want to name the variable as.

                    " content "

                    *** content is any data that in the qoutes
                        ( Qoutes include: '' "" `` )

                
                To get value from string:
                ( Character ):
                    .at() and more related code:
                        Return character of the string:
                            string.at(index)
                            string.charAt(index)
                            string[index]
                            string.charCodeAt(index)              
                            string.codePointAt(index)             
                            *** string is the string datatypes value.
                            *** index is the number that you want to get the data.
                                ( 0 indexed )

                Template literals:
                    To create a string that can add variable and expression inside and can have multiples line:
                    ( Use ` as the border ):
                        `characters ${Var_Name} characters characters`
                        *** characters are the character of alphabets character or symbol or emoji.
                            ( Optional )
                        *** Var_Name is the name of the variable that you want to include in template literal.
                            ( variables name must in the ${} )
                            ( Optional )

                Tagged template literals:
                    Meaning:
                        It’s a template string that’s passed to a function (called a “tag”) for custom processing:
                        ( In short using `` instead of () for calling the function ):
                        
                    Funtion_name`Parameter1, Parameter2, ...`

                    *** Funtion_name is the name of the defined function that you wan to call.
                    *** parameter1 parameter2 ... are all parameters that the function required.

                String.fromCharCode() and String.fromCodePoint():
                    String.fromCharCode()
                        Return the string/character that is the convertion of UTF-16 code units:
                            String.fromCharCode(Unicode_1, Unicode_2, ...)
                            *** Unicode_1 Unicode_2 ... are the 10 base or 16 base numbers 
                                if 16-base numbers must start with 0x then the code after.

                String.fromCodePoint():
                    Safer code that return the string/character that is the convertion of UTF-16 code units
                        ( Support emojis )
                        ( Surrogate pair handling ):
                            String.fromCodePoint(Unicode_1, Unicode_2, ...)
                            *** Unicode_1 Unicode_2 ... are the 10 base or 16 base numbers 
                                if 16-base numbers must start with 0x then the code after.

                String.matchAll():
                    Return array that get from all part of the strings that match with the Search_Value: 
                        string.matchAll(Search_RegExp_With_g)
                        *** string is the string datatype data that use to found the Search_Value.
                        *** Search_RegExp_With_g is the RegExp datatype data that end with g.
                            is the part of the string that you want to search.
                            ( Add i before g to make it not case sensitive )

                String.raw():
                    Return a string created from a raw template string
                        String.raw(Template_Str)
                        String.raw(CallSite, ...Substitutions)
                        *** (Template_Str) A template literal with optional substitutions.
                        *** CallSite is the object/array representing the template literal.
                        *** ...Substitutions is the values/array that used to add between each CallSite value

                .concat()
                    Return join strings together from left to right respectively:
                        string.concat(string2, string3, ... )
                        *** string is the string datatypes value.
                        *** string2 string3 ... are the string that you want to concat to the first string from left to right respectively.

                .endsWith():    
                    Check if the string end the Search_Str if yes return true otherwise return false:
                        string.endsWith(Search_Str, Start_Index)
                        *** string is the string datatypes value.
                        *** Search_Str is the string datatype.
                        *** Start_Index is the index that you want to start from right to left.
                            ( 0 indexed )
                            ( Optional )

                .includes():
                    Check if the string have the Search_Str if yes return true otherwise return false:
                        string.includes(Search_Str, Start_Index)
                        *** string is the string datatypes value.
                        *** Search_Str is the string datatype.
                        *** Start_Index is the index that you want to start 
                            ( 0 indexed )
                            ( Optional )

                .indexOf() and .lastIndexOf():
                    Return the index of the first character that met the Search_Str from left to right. 
                    ( Return -1 if value isn't found ):
                        string.indexOf(Search_Str, Start_Index)
                        *** string is the string datatypes value.
                        *** Search_Str is the string datatype that you want to find.
                        *** Start_Index is the number that you want to start serching for the Search_Str from left to right.
                            ( 0 indexed )
                            ( Optional )

                .isWellFormed():
                    Check if the string is well form lone surrogate string ( Only return boolean ):
                    lone surrogate is a Unicode surrogate code point that is not part of a valid surrogate pair used to represent characters in UTF-16 encoding.
                        string.isWellFormed()
                        *** string is the string datatypes value.

                .length:
                    Return length of the string:
                        string.length
                        *** string is the string datatypes value.
                            This method give 1 indexed number.

                .localeCompare():
                    Compare two string in the current locale ( Return number ):
                        referenceString.localeCompare(compareString);
                        referenceString.localeCompare(compareString, locales, options);
                        *** referenceString is the string datatypes data.
                        *** compareString is the string datatype that you want to compare against.
                        *** locales is a string or array of BCP 47 language tags.
                            (e.g., "en", "fr", "de").
                            ( Optional )
                        *** options is an object that configures comparison behavior. 
                            Common options include:
                            - sensitivity: "base", "accent", "case", or "variant"
                            - ignorePunctuation: true or false
                            - numeric: true (enables numeric sorting) (e.g., "2" before "10")
                            ( Optional )

                        ### Return -1 if String 1 is before String 2
                        ### Return 0 if both are equal
                        ### Return 1 if String 1 is after String 2

                .match():
                    If there is a strings that match the string parameter it will create an array
                    and add that value to that array otherwise return null
                    ( With string ):
                        string.match(Search_Str)
                        *** string is the string datatypes value.
                        *** Search_Str is the string datatype that you want to find.

                    If there is a strings that match the RegExp it will create an array
                    and add that value to that array otherwise return null
                    ( With RegExp ):
                        string.match(RegExp)
                        *** string is the string datatypes value.
                        *** RegExp is the RegExp datatype that you want to find.
                            ( Add g to RegExp to replace all the string that is met )
                            ( Add i to RegExp for not case sensitive )
                            ( Add ig to RegExp for not case sensitive and to replace all value that met )  

                    Return iterable of all match value from the part of the string:
                        string.matchAll(RegExp_With_g)
                        *** string is the string datatypes value.
                        *** RegExp_With_g is the RegExp datatype that use check for match part of the string.
                            ( Add i before g for not case sensitive )

                .normalize():
                    Returns a string containing the Unicode Normalization Form of the calling string's value.
                        string.normalize(Unicode_Form)
                        *** string is the string datatypes value that is Unicode escape notation represent ASCII characters.
                        *** Unicode_Form are the strings of unicode likes "NFC" "NFD" "NFKC" "NFKD"

                .padStart() and .padEnd():
                    Add the value to the front of the string until the entries length of string is met:
                        string.padStart(Entrie_String_length_After_Convert, value)
                        *** string is the string datatypes value.
                        *** Entrie_String_length_After_Convert is the number that tell
                            the program to add value until the length of the entries string have that value.
                        *** value is the value that you want to add to string.

                    Add the value to the last of the string until the entries length of string is met:
                        string.padEnd(Entrie_String_length_After_Convert, value)
                        *** string is the string datatypes value.
                        *** Entrie_String_length_After_Convert is the number that tell
                            the program to add value until the length of the entries string have that value.
                        *** value is the value that you want to add to string.

                .repeat():
                    Repeat the string for specific times.
                        string.repeat(times)
                        *** string is the string datatypes value.
                        *** times is the number datatype that you want the string
                            to repeat itself and set it to new value.
                            ( indexed 1 )

                .replace():
                    Replace the strings that match to the first Wanted_String by Replaced_String left to right
                    ( With string [ Case sensitive ] ):
                        string.replace(Search_String, Replaced_String)
                        *** string is the string datatypes value.
                        *** Search_String is the string datatype
                            that you want to replce with new string.
                        *** Replaced_String is the string datatype
                            that you want to replace the origianl string with.

                    Replace the string that match to the first Wanted_String by Replaced_String left to right
                    ( With RegExp [ varient options ]):
                        string.replace(RegExp, Replaced_String)
                        *** string is the string datatypes value.
                        *** RegExp is the regular expression datatype
                            that you want to replace with the new string.
                            ( Add g to RegExp to replace all the string that is met )
                            ( Add i to RegExp for not case sensitive )
                            ( Add ig to RegExp for not case sensitive and to replace all value that met )  
                        *** Replaced_String is the string datatype
                            that you want to replace the origianl string with.

                .replaceAll():
                    Return string that get from replace all strings that match to the Target_Str with Replaced_Str
                    ( With string )
                    ( Case sensitive ):
                        string.replaceAll(Target_Str, Replaced_Str)
                        *** Target_Str is the string datatype data that you want to replace.
                        *** Replaced_Str is the string datatype that you replace with.

                    Return string that get from replace all strings that match to the Target_Str with Replaced_Str
                    ( With RegExp )
                    ( varient options ):
                        string.replaceAll(RegExp_With_g, Replaced_Str)
                        *** RegExp_With_g is the RegExp datatype data that end with g.
                            ( Add i before g to make it not case sensitive )
                        *** Replaced_Str is the string datatype that you replace with.

                .search():
                    Return the index of the first character
                    ( With string ):
                        string.search(Search_Str)
                        *** string is the string datatypes value.
                        *** Search_Str is the string datatype that you want to find.

                    Return the index of the first character
                    ( With RegExp [ varient options  ]):
                        string.search(RegExp)
                        *** string is the string datatypes value.
                        *** RegExp is the RegExp datatype that you want to find in the string.
                            ( Add g to RegExp to replace all the string that is met )
                            ( Add i to RegExp for not case sensitive )
                            ( Add ig to RegExp for not case sensitive and to replace all value that met )  

                .slice() and more code:
                    Return part of the string in range:
                        string.slice(start_position, end_position)
                        *** string is the string datatypes value that you want to slice.
                        *** start_position is the start number that you want to get the slice value from [ 0 indexed ]
                        *** end_position is the end number that you want to get the slice value from [ 1 indexed ]

                        string.substring(start_position, end_position)
                        *** string is the string datatypes value that you want to get substring.
                        *** start_position is the start number that you want to get the slice value from [ 0 indexed ]
                            If start_position is less than 0 set it to 0.
                        *** end_position is the end number that you want to get the slice value from [        

                .split():
                    Make string into array that have the Separate_Str to 
                    separate the each part of the strings to each value:
                        string.split(Separate_Str)
                        *** string is the string datatypes value.
                        *** Separate_Str is the string datatype that use to separate
                            each value of the array from the original string.

                    Return the index of the last character that met the Search_Str from right to left. 
                        string.lastIndexOf(Search_Str, Start_Index)
                        *** string is the string datatypes value.
                        *** Search_Str is the string datatype that you want to find.
                        *** Start_Index is the number that you want to start serching for the Search_Str from right to left.
                            ( 0 indexed )
                            ( Optional )

                .startsWith():
                    Check if the string start the Search_Str if yes return true otherwise return false:
                        string.startsWith(Search_Str, Start_Index)
                        *** string is the string datatypes value.
                        *** Search_Str is the string datatype.
                        *** Start_Index is the index that you want to start from left to right.
                            ( 0 indexed )
                            ( Optional )

                .toLocaleLowerCase():
                    Converts all alphabetic characters in a string to uppercase letters, using locale-specific rules.
                        string.toLocaleLowerCase(locale1, locale2, ... )
                        *** string is the string datatype data.
                        *** locale1 locale2 ... are a string or array of BCP 47 language tags
                            ex. "en" "tr" "de" "fr" "ja"
                            ( All locales are optional )
                             
                .toLocaleUpperCase():
                    Converts all alphabetic characters in a string to uppercase letters, using locale-specific rules.
                        string.toLocaleUpperCase(locale1, locale2, ... )
                        *** string is the string datatype data.
                        *** locale1 locale2 ... are a string or array of BCP 47 language tags
                            ex. "en" "tr" "de" "fr" "ja"
                            ( All loacle are optional )

                .toString():
                    Convert datatypes to strings ( Return string ):
                        data.toString()
                        *** data is the value that you want to convert to string.
            
                .toUpperCase and .toLowerCase:
                    convert all alphabets character of the string to uppercase:
                        string.toUpperCase()
                        *** string is the string datatypes value.

                    convert all alphabets character of the string to lowercase:
                        string.toLowerCase()
                        *** string is the string datatypes value.

                .toWellFormed():
                    Returns a string with all lone surrogates replaced by U+FFFD:
                        string.toWellFormed():
                        *** string is the string datatype data that you want to well form it.

                .trim() and more code:
                    Remove all the space before the first character and after last character of the string:
                        string.trim()
                        *** string is the string datatypes value.

                    Remove just the space before the first character of the string:
                        string.trimStart()
                        *** string is the string datatypes value.

                    Remove just the space after the last character of the string:
                        string.trimEnd()
                        *** string is the string datatypes value.

                .valueOf():
                    Return the primitive value of the string object.
                    ( Return string datatypes ):
                        string.valueOf();
                        *** string is the string datatype.

            2.Number:
                To create a number:
                    declare_word name = number
                    *** declare_word is the word use to declare variables includes:
                        const, let, var
                    *** name is character that you want to name the variable as.

                    number

                    *** number is the number that you want it to be
                        but the value is limited if exceeded recommended use BigInt.
                        ( ex. 123 )


                isFinite()
                    Return true if the data can convert to number and it is finite
                    ( finite: Is not NaN and Has a definite, measurable value ):
                        isFinite(data)
                        *** data is teh data/value that you want to check if it finite.

                isNaN():
                    Return true if the value is NaN and the datatype also NaN:
                        isNaN(value)
                        *** value is the data/value that you want to check.

                parseFloat():
                    Return the number/decimal that get from extracts number from the beginning of a string otherwise return NaN
                    ( Global ):
                        parseFloat(string/number)
                        *** string/number is the string or number datatype
                            that you want to convert to float in number datatype.

                parseInt()
                    parseInt()
                        Return the number that get from extracts number from the beginning of a string:
                        ( Global ):
                            parseInt(string/number, radix)
                            *** string/number is the string or number datatype
                                that you want to convert to integer in string datatype.
                            *** radix is the number datatype data that tell the string/number base
                                ( Optional )

                toPrecision():
                    Round the significant number of that number from left to right by the Significant_Digits.
                        number.toPrecision(Significant_Digits)
                        *** number is the number datatype data that
                        *** Significant_Digits is the number datatype data that use to round 

                Intl.NumberFormat().format():
                    Provides advanced number formatting control (currency, percent, grouping, locale-aware formatting:
                    Intl.NumberFormat()
                        Intl.NumberFormat(locale, options).format(data)
                        *** locale are the string or array of BCP 47 language tag 
                            like  "en", "en-US", "de-DE", "ja-JP" etc.
                            ( Optional )
                        *** options are the object that customizes formatting. Common properties:
                            {style: "decimal", "currency", "percent", "unit"}
                            {currency: e.g., "USD", "EUR", "JPY"}
                            {minimumFractionDigits, maximumFractionDigits: control decimal places.}
                            ( Optional )
                        *** data is the data/value that you wan to format.

                Math.hypot():
                    Return the square root of all the sum for each squared number.
                        Math.hypot(number1, number2, ... )
                        *** number1 number2 ... are the number datatype data that you want to include.

                Math.imul():
                    Return The result of the 32-bit integer multiplication of the number1 and the number2.
                        Math.imul(number1, number2)
                        *** number1 is the number datatype data.
                        *** number2 is the number datatype data.

                Math.log():
                    Returns the value y in the logarithm formular, where
                    𝑒 ≈ 2.718281828459045
                    ( Structure: e^y = x )
                    ( Use to find exponent from result ):
                        Math.log(number)
                        *** number is the value x in the mathematical function.

                Math.log2():
                    Return The base-2 logarithm of the number.
                        Math.log2(number)
                        *** number is the number datatype data.

                Math.log10():
                    Return The base-10 logarithm of the number.
                        Math.log10(number)
                        *** number is the number datatype data.

                Math.sign():
                    Return 1, 0, -1 for positive, zero, negative ( sign of number ) respectively otherwise return NaN
                        Math.sign(number)
                        *** number is the number datatype data.

                Number():
                    Return the converted datatypes to numbers
                    ( Return number datatype ):
                        Number(data)
                        *** data is the data that you want convert to number datatype.

                    Find milisecond from specific date
                    ( Return number datatype ):
                        Number(new Date(New_Date_Name))
                        Number(Date_Name)
                        *** New_Date_Name is the string that represent date.
                        *** Date_Name is the Date datatype data.

                Number.isFinite()
                    Return true if the data is number datatype data and it is finite
                    ( finite: Is not NaN and Has a definite, measurable value ):
                        Number.isFinite(data)
                        *** data is teh data/value that you want to check if it finite.

                Number.isInteger():
                    Return true if it is integer else false
                        Number.isInteger(data)
                        *** data is the data/value that you want to test
                            if it is integer?
                            ( Return true if it is integer )
                            ( Return false if it isn't integer )

                Number.isNaN():
                    Return true if the value is NaN.
                        isNaN(value)
                        *** value is the data/value that you want to check.

                Number.isSafeInteger():
                    Return true if the value is a safe integer otherwise return false.
                        Number.isSafeInteger(value)
                        *** value is the data/value that you want to check.

                Number.parseFloat()
                    Return the number/decimal that get from extracts number from the beginning of a string otherwise return NaN
                    ( Reference ):
                        Number.parseFloat(string/number)
                        *** string/number is the string or number datatype
                            that you want to convert to float in number datatype.

                Number.parseInt()
                    Return the number that get from extracts number from the beginning of a string:
                    ( Part of number object ):
                        Number.parseInt(string/number)
                        *** string/number is the string or number datatype
                            that you want to convert to integer in number datatype.
                        *** radix is the number datatype data that tell the string/number base
                            ( Optional )
                             
                Number.EPSILON:
                    Return the difference between the smallest floating point number greater than 1 and 1.
                    Use to calculate/comparing decimal number:
                        Number.EPSILON

                Number.MAX_VALUE:
                    Return constant number representing the largest possible number in JavaScript.
                        Number.MAX_VALUE

                Number.MIN_VALUE:
                    Return constant number representing the lowest possible number in JavaScript.
                        Number.MIN_VALUE

                Number.NaN:
                    Return Not a Number or NaN
                        Number.NaN

                Number.NEGATIVE_INFINITY:
                    NEGATIVE_INFINITY is returned on overflow/-Infinity
                        Number.NEGATIVE_INFINITY

                Number.POSITIVE_INFINITY:
                    POSITIVE_INFINITY is returned on overflow/Infinity
                        Number.POSITIVE_INFINITY

                Number.SAFE_MAX_INTEGER:
                    Return constant number represents the maximum safe integer in JavaScript.
                    Number.MAX_SAFE_INTEGER is (2^53 - 1).
                        Number.SAFE_MAX_INTEGER

                Number.SAFE_MIN_INTEGER:
                    Number.MIN_SAFE_INTEGER represents the minimum safe integer in JavaScript.
                    Number.MIN_SAFE_INTEGER is -(2^53 - 1).
                        Number.SAFE_MIN_INTEGER

                .toExponential():
                    Return the strings that is the scientific notation of that number:
                        number.toExponential(Number_of_Decimal_Place)
                        *** number is the number datatype data that you want to convert to string.
                        *** Number_of_Decimal_Place is the number of dicimal place after the scientific notation.
                            ( Only 0 - 100 )
                            ( Optional )

                .toFixed():
                    Return strings that get from round number of the Result_Decimal_Place
                        number.toFixed(Result_Decimal_Place)
                        *** number is the number datatype data that you want to convert to string.
                        *** Result_Decimal_Place is the number datatype data 
                            Result_Decimal_Place decimal will get round
                            ( Only 0 - 100 )
                            ( Optional )

                .toLocaleString():
                    Converts a number into a locale-specific string
                    optionally using formatting options (like currency, percent, grouping:
                        number.toLocaleString():
                        number.toLocaleString(locale, options)
                        *** number is the number datatype data/value
                        *** locale are the string or array of BCP 47 language tag 
                            like  "en", "en-US", "de-DE", "ja-JP" etc.
                            ( Optional )
                        *** options are the object that customizes formatting. Common properties:
                            {style: "decimal", "currency", "percent", "unit"}
                            {currency: e.g., "USD", "EUR", "JPY"}
                            {minimumFractionDigits, maximumFractionDigits: control decimal places.}
                            ( Optional )

                .toString:
                    Return strings from number if availiable:
                        number.toString()
                        *** number is the number datatype data that you want to convert to string.

                .valeOf():
                    Return number that is the primitive value of the number object
                        numberObj.valueOf()
                        *** numberObj is the object that can convert to number datatype.
                            
            3.BigInts:
                To create a BigInts:
                    declare_word name = BigNum
                    *** declare_word is the word use to declare variables includes:
                        const, let, var
                    *** name is character that you want to name the variable as.

                    BigNum

                    *** BigNum is the number that you want it to be
                        ( Always need n after the number )
                        ( Only integers )

                BigInt.asIntN():
                    Returns the value of ( value modulo width ), as a signed integer
                    ( In this methods signed integer is the binary number that have the most left value determine the sign ):
                        BigInt.asIntN(width, value)
                        *** width holds the number of bits available for the integer size.
                            (0 ≤ width ≤ 2^53 − 1)
                            ( ex. 2, 4, 8, 10, 32, 64 )
                        *** value is the BigInt you want to fit into that width.

                BigInt.asUintN():
                    Returns the value of ( value modulo width ), as a unsigned integer
                    ( In this methods unsigned integer is the binary number that all digit is determine to be number ):
                        BigInt.asUintN(width, value)
                        *** width holds the number of bits available for the integer size.
                            (0 ≤ width ≤ 2^53 − 1)
                            ( ex. 2, 4, 8, 10, 32, 64 )
                        *** value is the BigInt you want to fit into that width.

                .toLocaleString():
                    Converts a number into a locale-specific string
                    optionally using formatting options (like currency, percent, grouping:
                        BigInt.toLocaleString():
                        BigInt.toLocaleString(locale, options)
                        *** BigInt is the BigInt datatype data/value
                        *** locale are the string or array of BCP 47 language tag 
                            like  "en", "en-US", "de-DE", "ja-JP" etc.
                            ( Optional )
                        *** options are the object that customizes formatting. Common properties:
                            {style: "decimal", "currency", "percent", "unit"}
                            {currency: e.g., "USD", "EUR", "JPY"}
                            {minimumFractionDigits, maximumFractionDigits: control decimal places.}
                            ( Optional )

                .toString()
                    Return string from converting bigint:
                        BigInt.toString()
                        *** BigInt is the BigInt datatype data that you want to convert to string.
                            
                .valueOf()
                    Returns the primitive BigInt value from a BigInt object:
                        BigInt_Obj.valueOf()
                        *** BigInt_Obj is the BigInt but it is object datatype.

            4.Boolean:
                To create a boolean:
                    declare_word name = boolean
                    *** declare_word is the word use to declare variables includes:
                        const, let, var
                    *** name is character that you want to name the variable as.

                    boolean

                    *** boolean is the data that is true or false.

                .toString():
                    Return string datatype of the boolean:
                        boolean.toString()
                        *** boolean is the boolean datatype data.

                .valueOf()
                    Returns the primitive Boolean value (true or false) from a Boolean object:
                        boolean_Obj.valueOf()
                        *** boolean_Obj is the object that have boolean as the value.          
            5.Undefined:
                To create a undefined:
                    declare_word name = undefined

                    undefined

                    *** declare_word is the word use to declare variables includes:
                        const, let, var
                    *** name is character that you want to name the variable as.

            6.Null:
                To create a null:
                    declare_word name = null

                    null

                    *** declare_word is the word use to declare variables includes:
                        const, let, var
                    *** name is character that you want to name the variable as.

            7.Symbol:
                To create a symbol:
                    declare_word name = Symbol(id)
                    *** declare_word is the word use to declare variables includes:
                        const, let, var
                    *** name is character that you want to name the variable as.
                    *** id is the string that you want your symbol to be.

                Symbol.for():
                    Takes a string key and returns a symbol value from the registry
                    Create or retrieve a Symbol from a global registry using a string key:
                        Symbol.for(token/keyString)
                        *** token/keyString is the string datatype data of the symbol key.

                Symbol.keyFor():
                    Takes a symbol value and returns the string key corresponding to it
                    Used to retrieve the string key associated with a global Symbol:
                        Symbol.keyFor(symbolValue)
                        *** symbolValue is the symbol value.
                            ( Ex. Symbol(MyKeyValue) )

                .description:
                    Returns the optional description string provided when a Symbol was created
                    This description is primarily for debugging purposes and does not affect the uniqueness of the Symbol:
                        symbolValue.description
                        *** symbolValue is the symbol value.

                .toString():
                    Convert the symbol to the string datatype for representation:
                        symbolValue.toString()
                        *** symbolValue is the symbol value.

                .valueOf():
                    Returns the primitive Symbol value from that object wrapper:
                        symbolValue.valueOf():
                        *** symbolValue is the symbol value.

        Primitive Data Types (stored directly in memory, immutable)
            8.Object ( General objects ):
                To create an object:
                    declare_word name = {key1 : value1, key2 : value2, ... }
                    declare_word name = new Object(key1 : value1, key2 : value2, ... )
                    declare_word name = new Object({key1 : value1, key2 : value2, ... })
                    *** declare_word is the word that use to declare variable includes:
                        let, const, var
                    *** name is the name of the varible that you want to assign.
                    *** key1 keye2 ... are the keys you want to include in object.
                    *** value1 value2 ... are the values you want to include in object.

                To get the value from the object using key:
                    Obj_name.key_name
                    Obj_name["keyname"]
                    *** Obj_name is the name of the object you wan tot get the key value from.
                    *** key_name is the key that you want to get the value from.

                call() and apply():
                    Allow you to explicitly set the value of this when calling a function
                    ( Usually used with function ):
                        fun_name.call(thisArg, arg1, arg2, ... )
                        *** fun_name is the name of the function that you want to call.
                        *** thisArg is the object that you want to used as this inside the function.
                        *** arg1 arg2 ... are the arguments that you want to pass to the function.

                bind():
                    Borrow the function/methods from a object to the target object:
                        ( Object1 ).( key/method ).bind( Object2 )
                        *** Object1 is the object that have the method you want to borrow from.
                        *** key/method is the key/method that you want ot borrow from the Object1.
                        *** Object2 is the object that you want to bind the key/method to.

                Object.assign():
                    Copy enumerable own properties from
                    one or more source objects to a target object
                    ( Simply add property to target object )
                    ( Instantly change the target object ):
                        Object.assign(target, source1, source2, ... )
                        *** target is the object that you want to get value from.
                        *** source1 source2 ... are the key-value pairs/object that you want to include.

                Object.create():
                    Return new object from existed one or copy the existed object:
                        declare_word name = Object.create(Old_Obj_Wanted_to_Copy, Property_Object)
                        *** declare_word is the word that use to declare variable 
                            ( includes: let, const, var )
                        *** name is the name of the variable that you want to assign.
                        *** Old_Obj_Wanted_to_Copy is the object that you want to copy properties from.
                        *** Property_Object is the properties descriptors to add.
                            ( Optional )

                Object.defineProperties():
                    Adding or changing object properties:
                        Object.defineProperties(obj, descriptors)
                        *** obj is the object to modify.
                        *** descriptors is the object mapping property names to descriptor objects.
                            ( ex. {key1 : value1, key2 : value2, ... } )

                Object.defineProperty():     
                    Adding or changing an object properties:
                        Object.defineProperty(obj, prop, descriptor)
                            *** obj is the object to modify.
                            *** prop is the property name/key
                            *** descriptor is the object that defines how the property behaves.
                                ( Descriptor fields: value, writable, enumerable, configurable, get, set)

                Object.entires()
                    Returns an array of a given object's own enumerable string-keyed property key-value pairs:
                    ( Result: [ [key1, value1], [key2, value2], ... ])
                        Object.entires(Obj_Name)
                        *** Obj_Name is the name of the object.

                Object.freeze();
                    Makes object completely immutable:
                        Object.freeze(obj)
                        *** obj is the target object.

                Object.fromEntries():
                    Creates an object from the iterable of keys/values:
                        Object.fromEntries(iterable)
                        *** iterable is any iterable object datatype:
                            ( For this case: [ [key1 : value1], [key2 : value2], ... ])

                Object.getOwnPropertyDescriptor():
                    Return descriptor object with fields like value, writable, etc:
                        Object.getOwnPropertyDescriptor(obj, prop)
                        *** obj is the object to inspect.
                        *** prop is the property name.

                Object.getOwnPropertyDescriptors():
                    Return all property descriptors:
                        Object.getOwnPropertyDescriptors(obj)
                        *** obj is the object you want to inspect.

                Object.getOwnPropertyNames():
                    Return array of all own (even non-enumerable) string property names:
                        Object.getOwnPropertyNames(obj)
                        *** obj is the object you want to inspect.

                Object.getOwnPropertySymbols():
                    Return array contain all of symbol properties.
                        Object.getOwnPropertySymbols(obj)
                        *** obj is the object you want to inspect.

                Object.groupBy():
                    Return grouped object elements according to a function:
                        Object.groupBy(iterable, callback)
                        *** iterable is the array or iterable.
                        *** callback is the function that returns the group key for each item.

                Object.getPrototypeOf():
                    Return the prototype of the object.
                        Object.getPrototypeOf(obj)

                Object.hasOwn():
                    Return boolean from checking if an object has a specific property as its own property,
                    meaning it's directly defined on the object and not inherited from its prototype chain:
                        Object.hasOwn(obj, prop)
                        *** obj is the target object.
                        *** prop is the property name (as a String or Symbol) to check for within the obj.

                Object.is();
                    Return boolean from comparing two values like ===,
                    but treats NaN and -0 correctly:
                        Object.is(value1, value2)
                        *** value1 value2 are the data that you want to compare to each other.

                Object.isExtensible():
                    Return boolean from checking if new properties can be added:
                        Object.isExtensible(obj)
                        *** obj is the target object.

                Object.isFrozen():
                    Retunr boolean from checking if freeze/frozen:
                        Object.isFrozen(obj)
                        *** obj is the target object.
                
                Object.isSealed():
                    Return boolean from checking if object is sealed:
                        Object.isSealed(obj)
                        *** obj is the target object.

                Object.keys():
                    Returns an array of the keys in an object:
                        Object.keys(object)
                        *** object is the object to inspect.

                Object.preventExtensions():
                    Set the target object to prevents adding new properties.
                        Object.preventExtensions(obj)
                        *** obj is the target object.

                Object.seal():
                    Prevents adding/removing properties (but allows value changes):
                        Object.seal(obj)
                        *** obj is the target object.

                Object.setPrototypeOf():
                    Sets the prototype (i.e., the internal [[Prototype]] property)
                    of a specified object to another object or null
                    ( Change the target obj ):
                        Object.setPrototypeOf(obj, prototype)
                        *** obj is the target object.
                        *** prototype is the new prototype object or null.

                Object.values():
                    Returns an array of the values in an object
                        Object.values(object)
                        *** object is the object to inspect.
                        
                .hasOwnProperty():
                    Return boolean from checking whether an object has a specific property as its own property,
                    meaning it's directly defined on the object itself and not inherited from its prototype chain:
                        obj.hasOwnProperty(prop)
                        *** prop is the property name (as a String or Symbol) to check for within the obj.

                .isPrototypeOf():
                    Return boolean from checking if the ObjProto exists in the obj prototype chain:
                        ObjProto.isPrototypeOf(obj)
                        *** ObjProto is the data that you want to search.
                        *** obj is the target object that you want to search.

                .propertyIsEnumerable():
                    Return boolean from checking if a property is enumerable:
                    ( Enumerable means: able to be counted by 1 from 1 to all positive integers.)
                        obj.propertyIsEnumerable(prop)
                        *** obj is the target object that you want to search.
                        *** prop is the string of property you want to check.

                .toLocaleString();
                    Localized version [object Type] Often overridden in custom objects.
                        obj.toLocaleString(locales, options)
                        *** locales is the string with a BCP 47 language tag, or an array of such strings.
                            ( Optional, it is used to specify the language whose formatting conventions should be used. )
                        *** options are the object that customizes formatting. Common properties:
                            {style: "decimal", "currency", "percent", "unit"}
                            {currency: e.g., "USD", "EUR", "JPY"}
                            {minimumFractionDigits, maximumFractionDigits: control decimal places.}
                            ( Optional )

                .toString():
                    Returns [object Type]. Useful for internal type checking:
                        obj.toString()
                        *** obj is the target object that you want to get the object type.

                .valueOf():
                    Returns the primitive value of an object (usually itself):
                        obj.valueOf()
                        *** obj is the target object that you want to get it primitive value.
            
                Destructuring:
                    Extract multiple properties of the object at once:
                        declare_word { key1, key2, ... } = Target_Obj;
                        ( The variable name will be the name of that key )
                        ( The value will be assign to new variable from Target_Obj )
                        *** declare_word is the word that use to make variable.
                        *** key1 key2 ... are the key properties that you want in target_Obj
                        *** Target_Obj is the object that you want to use keys from.

                    Renaming keys when destrucuring:
                        declare_word { propertyName1: newVariableName1,  } = target_Obj
                        *** declare_word is the word that use to make variable.
                            ( Include: const let var )
                        *** propertyName1 propertyName2 ... are the availiable keys inside the target_Obj.
                        *** newVariableName1 newVariableName2 ... are the new name that you want to assign. 
                        *** Target_Obj is the object that you want to use keys from.

                    Set a fallback if a property doesn’t exist
                    ( Does not change the roiginal object properties ):
                        declare_word { propertyName1 = defaultValue1, propertyName2 = defaultValue2, ... } = target_Obj
                        *** declare_word is the word that use to make variable.
                            ( Include: const let var )
                        *** propertyName1 propertyName2 ... are name of the keys that you want to select
                            ( If that object hasn't contain that key return new variable )
                        *** defaultValue1 defaultValue2 ... is the value that you want to assign it to be
                            if that object hasn't contain that propertyName.
                        *** Target_Obj is the object that you want to use keys from.

                    Renaming and create default Value Together:
                       declare_word { propertyName1: newVariableName1 = defaultValue1,  } = target_Obj 
                        *** declare_word is the word that use to make variable.
                            ( Include: const let var )
                        *** propertyName1 propertyName2 ... are name of the keys that you want to select
                            ( If that object hasn't contain that key return new variable )
                        *** newVariableName1 newVariableName2 ... are the new name that you want to assign. 
                        *** defaultValue1 defaultValue2 ... is the value that you want to assign it to be
                            if that object hasn't contain that propertyName.
                        *** Target_Obj is the object that you want to use keys from.

                    Nested Object Destructuring or Destructure properties inside other objects:
                            declare_word { Nested_Obj: { Nested_Obj_Key1, Nested_Obj_Key2 , ... } } = Target_Obj
                            *** declare_word is the word that use to make variable.
                                ( Include: const let var )
                            ***  Nested_Obj1, Nested_Obj2, ... are the name of the nested object that you want to get keys from.
                            *** Target_Obj is the object that you want to use keys from.

                    Grab “the rest” of the properties into another object:
                        declare_word { key1, key2, ..., ...rest_Name } = Target_Obj;
                        *** declare_word is the word that use to make variable.
                        *** key1 key2 ... are the key properties that you want in target_Obj
                        *** Target_Obj is the object that you want to use keys from.
                        *** rest_Name is the name of the variable 
                            from the rest of the key-value variable.
                            ( Return object )
                            ( New variable name: rest_Name ) 

                    Destructuring using Function Parameters:
                        Destructure value using keys directly in the function signature ( super clean ):
                            function name = ({ Wanted_Key1, Wanted_Key2, ... }) { Execuded_Code }
                            *** name is the name of the function.
                            *** Wanted_Key1 Wanted_Key2 ... is the name of that keys properties in teh object.
                                ( If that property isn't in the Target_Obj return undefined in teh function )
                            *** Execuded_Code is the code that you want to execute.

                    Destructuring and renaming using Function Parameters,
                    Destructure and renaming value using keys directly in the function signature 
                    ( super clean ):
                        function name = ({ Wanted_Key1 : newName1, Wanted_Key2 ; newName2, ... }) { Execuded_Code }
                        *** name is the name of the available function.
                        *** Wanted_Key1 Wanted_Key2 ... is the name of that keys properties in teh object.
                            ( If that property isn't in the Target_Obj return undefined in teh function )
                        *** newName is the word that you want to assign to new name of that key.
                        *** Execuded_Code is the code that you want to execute.

                    Nested object destructuring in Function Parameters:
                        function name = ({ Nested_Obj: { Nested_Key1, Nested_Key2 , ... } }) { Execuded_Code }
                        *** declare_word is the word that use to make variable.
                            ( Include: const let var )
                        *** name is the name of the available function.
                        *** Nested_Obj is the name of the nested object inside of the main object.
                        *** Nested_Key1 Nested_Key2 ... are the word represent the name of the keys inside of nested object.
                            ( If not found return undefined )
                        *** Execuded_Code is the code that you want to execute.
            
                    Destructuring with Dynamic Property Names (Computed Keys)
                    Use when the property name is stored in a variable:
                        declare_word { [variableKey1]: newVariableName1, [variableKey2]: newVariableName2, ... } = target_Obj
                        *** declare_word is the word that use to make variable.
                            ( Include: const let var )
                        *** variableKey1 variableKey2 ... are the string of the keys on the object
                            ( If not found return undefined )
                    
                    Destructuring with Existing Variables
                    Use when you already declared variables, wrap in parentheses:
                        ( {Already_Var1, Already_Var2, ... } = Target_Obj )
                        *** Already_Var1 Already_Var2 ..  are the variables that you already defined.
                            ( You need to have the same variable name as the key of the Target_Obj to match )
                            ( If cannot find in Target_Obj return undefined )
                        *** Target_Obj is the object that you want tpo get the value from.

                    Destructuring Function that returned Objects
                    Extract multiple values from a function using return easily:
                        declare_Word { Wanted_Key1, Wanted_Key2, ... } = Func
                        *** declare_Word is the name that use to declare variable
                            ( Include: const let var )
                        *** Wanted_Key1 Wanted_Key2 ... are the keys that you want from the object.
                            ( If not found return undefined )
                        *** Func is the function that return object.
                    
                    Destructuring with for...of Loops
                    Iterate through an array of objects and unpack
                    ( Using with array that all of it value contain object ):
                        for (const { key1, key2, ... } of Target_Array) {
                            Executed code
                        }
                        *** key1 key2 ... are the name of the keys that you want to get
                            from each object of the array.
                        *** Target_Array is the array that store object for each value.

                    Destructuring with Nullish Values (Optional Chaining Combo)
                    To avoid errors when objects are undefined or null:
                        declare_word { key1, key2, ... } = Target_Obj ?? {}
                        *** declare_Word is the name that use to declare variable
                            ( Include: const let var )
                        *** key1 key2 ... are the name of the keys that you want to get it's value from.
                        *** Target_Obj is the object that you want to get value from.

                    Deep Nested Destructuring with Rest:
                        declare_word { Nested_Obj1: { Nested_Obj2: { ... } } } = Main_Obj
                        *** declare_Word is the name that use to declare variable
                            ( Include: const let var )
                        *** Nested_Obj1 Nested_Obj2 ... are the name of the object inside of the previous object.
                            ( You can insert key name too to get the value )
                        *** main_Obj is the name of the object that you want to get the value from.

                    Destructuring + Default Object Parameter
                    Useful for creating APIs:
                        function name = ( { key1 = default_Value1, key2 = default_Value2, ... } = Target_Obj ) {
                            Executed_Code
                        }
                        *** name is the name of the function.
                        *** key1 key2 ... are the keys that you want to get from the object.
                        *** default_Value1 default_Value2 ... are the value that you want to assign 
                            to that key if it not in the object.
                        *** Target_Obj is the object that you want to get the value from.


            9.Array:    
                To declare an array:
                    Empty array:
                        []
                        new Array([])
                        declare_word name = []
                        declare_word name = new Array([])
                    
                    Initialized value array:
                        [ value1, value2, ... ]
                        new Array( [value1, value2, ...  ] )
                        new Array(value1, value2, ...  )
                        declare_word name = [value1, value2, ... ]
                        declare_word name = new Array( [value1, value2, ...  ] )
                        declare_word name = new Array(value1, value2, ...  )

                    *** name is the name of your array that you want it to be.
                    *** declare_word is let, var, const
                    *** value1 value2 ... are value what you want array to contains respectively from left to right.

                To get value:
                    array[#];
                    array.at(#);
                    *** array is the name of the array that you wanna read the data. 
                    *** # is the index of the array that you wanna read.
                        ( Indexed 0 )
                        ( -1 and less is counted from last index of the array and backward, also 1 indexed )

                To change/set or select information/data in the arrays:
                    array[#] = newValue;
                    *** array is the name of the array that you wanna get it's value.
                    *** # is the index numebr of the array that you wanna select. 
                        ( Indexed 0 )
                        ( -1 and less is counted from last index of the array and backward, also 1 indexed )
                    *** newValue is the value/data that we want to assign to that index value of the array.

                Array.from():
                    Return a new array instance from an array-like or iterable object:
                        Array.from(iterable, mapFn, thisArg)
                        *** iterable is the array-like or iterable object item that you want to convert to arrays
                        *** mapFn is the function that use to iterate all value in the array 
                            ( Optional )
                        *** thisArg is the argument that you wanna use as this when executing the function. 
                            ( Optional )
                            ( It use to get the path for this keyword in the function )
                
                Array.fromAsync():
                    Return the converted asynchronous data sources into array asynchronously
                    Returning a Promise which converts to array later:
                        Array.fromAsync(asyncIterable, mapFn, thisArg)
                        *** asyncIterable is the array-like or iterable object item that can be asynchronous to arrays
                        *** mapFn is the function that use to iterate all value in the array.
                            ( Optional )
                        *** thisArg is the argument that you wanna use as this when executing the function.
                            ( Optional )
                            ( It use to get the path for this keyword in the function )
                
                Array.isArray():
                    Return boolean from checking if that data is array:
                        Array.isArray(data);
                        *** data is the name of the value/data or value/data that you want to check.

                Array.of():
                    Return arrays from the arguments:
                        Array.of(argument1, argument2, ...)
                        *** argument1 argument2 ... are the value that you want to include in the new array from left to right respectively.

                .concat():
                    Return the joined two arrays or more:
                        array1.concat(array2, array3, ...)
                        *** array1 is the name of starting array that you wanna concat to the other array.
                        *** array2 array3 ... are the name of the array that you wanna concat to the first array respectively.

                .constructor:
                    Return the array constructor:
                        array.constructor
                        *** array is the name of the array that you wanna get it's constructor.

                .copyWithin()
                    Copies part of the array to another location in the same array
                    ( Directly change the array ):
                        array.copyWithin(target, start_index, end_index)
                        *** array is the name of the array that you wanna copy part of it to another location in the same array.
                        *** target is the index number that you want to start pasting the elements.
                            ( Indexed 0 )
                        *** start_index is the index that you wanna start copying from.
                            ( Indexed 0 )
                            ( default is 0 )
                            ( Optional )
                        *** end_index is the last index that you want to copy from. 
                            ( Indexed 1 ) 
                            ( default is the length of the array. ) 
                            ( Optional )

                .entries():
                    Returns a new Array Iterator object that contains the key/value pairs for each index of the array:
                        array.entries();
                        *** array is the name of the array that you wanna get it's key/value pairs.

                .every():
                    Return boolean from checking if return value in the callBackFn are all true:
                        array.every(callBackFn);
                        array.every(function(currentValue, index, arr){ executed_Code }, thisArg);
                        *** array is the name of the array that you wanna check.
                        *** callBackFn is the name of the function that you wanna pass each value of the array to.
                            ( callBackFn should return true or false )
                        *** currentValue is the name of the current value of the array that is passing to the function.
                            ( Automatically given when the function begin running )
                            ( Optional )
                        *** index is the name of the index of the current value that is passing to the function. 
                            ( automatically given when the function begin running )
                            ( Optional )
                        *** arr is the name of the array that is calling the filter function. 
                            ( automatically given when the function begin running )
                        *** executed_Code is the javascript syntax code that you want the program to run.
                            ( Optional )
                        *** thisArg is the argument that you wanna use as this when executing the function. 
                            ( It use to get the path for this keyword that calling in the function ) 
                            ( Optional )

                .fill():
                    Replace or fill specific index range of the array with specific value:
                    ( Directly change the array ):
                        array.fill(replacing_Value)
                        array.fill(replacing_Value, start_index, end_index )
                        *** array is the name of the array that you want to fill.
                        *** replacing_Value is the value that you want to replace or add to the array.
                        *** start_index is the index that you wanna start filling the value to the array.
                            ( Indexed 0 )
                            ( Optional )
                        *** end_index is the index that you wanna stop filling the value to the array.
                            ( Default is the length of the array ) 
                            ( Indexed 1 )
                            ( Optional )

                        ### If exclude start_index and end_index, replace all the value in the array with replacing_Value

                .filter():
                    Iterates over each element of the array and pass it to callBackFn:
                        array.filter(callBackFn)
                        array.filter(function(currentValue, index, arr){ Executed_Code }, thisValue)
                        *** array is the name of the array that you want to filter.
                        *** function is the name of the function that you wanna pass each value of the array to.
                            ( function should return true or false )
                        *** currentValue is the name of the current value of the array that is passing to the function.
                            ( Automatically given when the function begin running )
                            ( Optional )
                        *** index is the name of the index of the current value that is passing to the function. 
                            ( automatically given when the function begin running )
                            ( Optional )
                        *** arr is the name of the array that is calling the filter function.
                            ( automatically given when the function begin running )
                            ( Optional )
                        *** thisValue is the argument that you wanna use as this when executing the function. 
                            ( It use to get the path for this keyword that calling in the function ) 
                            ( Optional )

                .find() and .findLast():
                    Return the first or last value that it is true by the function otherwise it return undefined:
                        array.find(callBackFn)
                        array.findLast(callBackFn)
                        array.find(function(currentValue, index, arr){ executed_Code },thisValue)
                        array.findLast(function(currentValue, index, arr){ executed_Code },thisValue)
                        *** array is the name of the array that you wanna find specific value.
                        *** callBackFn is the name of the function that you wanna pass each value of the array to.
                            ( callBackFn should return true or false )
                        *** currentValue is the name of the current value of the array that is passing to the function.
                            ( Automatically given when the function begin running )
                            ( Optional )
                        *** index is the name of the index of the current value that is passing to the function.
                            ( Automatically given when the function begin running )
                            ( Optional )
                        *** arr is the name of the array that is calling the filter function.
                            ( Automatically given when the function begin running )
                            ( Optional )
                        *** executed_Code is the javascript syntax code that you want the program to run.
                            ( Optional )
                        *** thisValue is the value that you wanna use as this when executing the function.
                            ( It use to get the path for this keyword that calling in the function ) 
                            ( Optional )

                .findIndex() and .findlastIndex():
                    Return the first or last index that it is true by the function otherwise it return undefined:
                        array.findIndex(callBackFn)
                        array.findLastIndex(function)
                        array.findIndex(function(currentValue, index, arr){ executed_Code },thisValue)
                        array.findLastIndex(function(currentValue, index, arr){ executed_Code }, thisValue)
                        *** array is the name of the array that you wanna find specific value.
                        *** callBackFn is the name of the function that you wanna pass each value of the array to.
                            ( callBackFn should return true or false. )
                        *** currentValue is the name of the current value of the array that is passing to the function.
                            ( Automatically given when the function begin running )
                            ( Optional )
                        *** index is the name of the index of the current value that is passing to the function.
                            ( Automatically given when the function begin running )
                            ( Optional )
                        *** arr is the name of the array that is calling the filter function.
                            ( Automatically given when the function begin running )
                            ( Optional )
                        *** executed_Code is the javascript syntax code that you want the program to run.
                            ( Optional )
                        *** thisValue is the value that you wanna use as this when executing the function.
                            ( It use to get the path for this keyword that calling in the function ) 
                            ( Optional )

                .flat():
                    Return a new array with the sub-arrays cancat together respectively:
                        array.flat(concat_Layer);
                        *** array is the name of the array that you want to flat.
                        *** concat_Layer is the number of the deeper layer of the sub array that you wanna concat together. 
                            ( Default is 1. It will concat 1 layer of nested array )
                            ( Optional )

                .flatMap():
                    Return a new array from taking each value and pass them to the function and concat the return value from the function, otherwise return undefined:
                        array.flatMap(callBackFn);
                        array.flatMap(function(currentValue, index, arr){ executed_Code }, thisArg);
                        array.flatMap(parameters =>  executed_Code );
                        *** array is the name of the array that you wan to flatMap.
                        *** callBackFn is the name of the function that you wanna pass each value of the array to.
                            ( callBackFn should return an array )
                        *** currentValue is the name of the current value of the array that is passing to the function.
                            ( Automatically given when the function begin running )
                            ( Optional )
                        *** index is the name of the index of the current value that is passing to the function.
                            ( Automatically given when the function begin running )
                            ( Optional )
                        *** arr is the name of the array that is calling the filter function.
                            ( Automatically given when the function begin running )
                            ( Optional )
                        *** thisArg is the argument that you wanna use as this when executing the function.
                            ( Optional, it use to get the object that calling the function. )
                            ( Optional )
                        *** executed_Code is the javascript syntax code that you want the program to run.
                            ( Optional )
                        *** parameters is the name of the parameters.
                            ( Include: value index array_Name)
                            ( Automatically given when the function begin running )
                            ( Optional )

                .forEach():
                    Take each value and pass it to the function for side effects
                    or return an array from the function:
                        array.forEach(callBackFn)
                        array.forEach(function(currentValue, index, arr), thisArg)
                        *** array is the name of the array that you want to pass each value inside it.
                        *** callBackFn is the name of the function that you wanna pass each value of the array to.
                            ( callBackFn should return the value that you wanna add to the new array if needed )
                        *** currentValue is the name of the current value of the array that is passing to the function.
                            ( Automatically given when the function begin running )
                            ( Optional )
                        *** index is the name of the index of the current value that is passing to the function.
                            ( Automatically given when the function begin running )
                            ( Optional )
                        *** arr is the name of the array that is calling the filter function.
                            ( Automatically given when the function begin running )
                            ( Optional )
                        *** thisArg is the argument that you wanna use as this when executing the function.
                            ( It use to get the path for this keyword that calling in the function ) 
                            ( Optional )

                .includes():   
                    Return boolean from checkign if that value existed in the array.
                    ( Use to find that the value exist? ):
                        array.includes(value, startIndex);
                        *** array is the name of the array that you wanna check.
                        *** value is the value that you wanna check if it exist in the array.
                        *** startIndex is the index that you wanna start checking from.
                            ( Indexed 0 )
                            ( Default is 0. )
                            ( Optional )

                .indexOf() and .lastIndexOf():
                    Return the first index of that value in the array otherwise return -1 if it doesn't exist:
                        array.indexOf(value)
                        array.lastIndexOf(value)
                        array.indexOf(value, startIndex)
                        array.lastIndexOf(value, startIndex)
                        *** array is the name if the array that you want to check.
                        *** value is the value that you want to check if it exist in the array.
                        *** startIndex is the index that you wanna start checking from.
                        ( Indexed 0 )
                        ( Default is 0. For lastIndexOf() the default is from the last index of the array. )
                        ( Optional )

                
                .join():
                    Return the new string that is the result of joining each value in the array with the separateValue:
                        array.join(separateValue);
                        *** array is the name of the array that you wanna join each value in it.
                        *** separateValue is the value that you want to add between each value of the array. 
                            ( Optional, default is ',' )

                .keys():
                    Return an Array Iterator object that contains the keys for each index in the array:
                        array.keys()
                        *** array is the name of the array that you wanna get it's keys.

                .length():
                    Return the length of the array or set the length of the array
                    ( Return 1 indexed number )
                    ( Directly change the array ):
                        array.length
                        array.length = number;
                        *** array is the name of the array that you wanna get or set it's length.
                        *** number is the number that you wanna set the length of the array to. 
                        ( If you don't set it will return the length of the array. )
                        ( Optional )

                .map():
                    Take each value and pass it to the function:
                        array.map(callBackFn); 
                        array.map(function(currentValue, index, arr){ executed_Code }, thisArg);
                        *** array is the name of the array that you wanna map.
                        *** callBackFn is the name of the function that you wanna pass each value of the array to.
                            ( function should return the value that you wanna add to the new array )
                        *** currentValue is the name of the current value of the array that is passing to the function. 
                            ( Automatically given when the function begin running )
                            ( Optional )
                        *** index is the name of the index of the current value that is passing to the function. 
                            ( Automatically given when the function begin running )
                            ( Optional )
                        *** arr is the name of the array that is calling the filter function. 
                            ( Automatically given when the function begin running )
                            ( Optional )
                        *** executed_Code is the javascript syntax code that you want to le teh program run.
                        *** thisArg is the argument that you wanna use as this when executing the function. 
                            ( Optional )

                .pop():
                    Remove the last data of the arrays
                    ( Directly change the array ):
                        array.pop();
                        *** array is the name of the array that you wanna remove the data.

                .push():
                    Add data to the back of the arrays
                    ( Directly change the array ):
                        array.push(value1, value2, ...)
                        *** array is the name of the array that you wanna add the data to.
                        *** value1 value2 ... are the data that you wanna add to the back of the arrays respectively.

                .reduce() and .reduceRight():
                    Reduce value from passing each value in the array to the function:
                        array.reduce(callBackFn)
                        array.reduce(function(accumulator, currentValue, index, arr), initialValue)
                        array.reduceRight(callBackFn)
                        array.reduceRight(function(accumulator, currentValue, index, arr), initialValue)
                        *** array is the name of the array that you want to reduce.
                        *** function is the name of the function that you wanna pass each value of the array to.
                            ( function should return the value that you want to use as the accumulator for the next iteration )
                        *** accumulator is the name of the accumulated value (the value that increase over time by the function) that is passed to the function.
                            ( Automatically given when the function begin running )
                            ( Optional )
                        *** currentValue is the name of the current value of the array that is passing to the function.
                            ( Automatically given when the function begin running )
                            ( Optional )
                        *** index is the name of the index of the current value that is passing to the function.
                            ( Automatically given when the function begin running )
                            ( Optional )
                        *** arr is the name of the array that is calling the filter function.
                            ( Automatically given when the function begin running )
                            ( Optional )
                        *** initialValue is the value that you want to use as the first accumulator then literal as the same as no initialValue.
                            ( initaialValue is the starting value that you want to set the accumulator as, default is 1)
                            ( Optional ) 

                .reverse():
                    Returns new array reversed
                    ( Directly change the array ):
                        array.reverse();
                        *** array is the name of the array that you want to reverse.

                .shift():
                    Remove the first data of the arrays
                    ( Directly chnage the array ):
                        array.shift()
                        *** array is the name of the array that you wanna remove the data.

                .slice():
                    Returns a shallow copy of array from start_index to the end_index of the array:
                        array.slice()
                        array.slice(start_index, end_index)
                        *** array is the name of the array that you wanna copy.
                        *** start_index is the index that you wanna start copying from.
                        ( Indexed 0 )
                        ( Default is 0. )
                        ( Optional  )
                        *** end_index is the index that you wanna stop copying from.
                        ( Indexed 1 )
                        ( Default is the length of the array. )
                        ( Optional )
                        
                .splice():
                    Removing/replacing/adding elements. Returns removed elements in an array:
                    ( Directly change the array ):
                        array.splice(start_index)
                        array.splice(start_index, delete_count, item1, item2, ... )
                        *** array is the name of the array that you wanna change.
                        *** start_index is the index that you wanna start changing from. 
                            ( Indexed 0 )
                        *** delete_count is the number of elements that you wanna remove from the array. 
                            ( default is to remove all elements from start_index to the end of the array. )
                            ( Optional )
                        *** item1 item2 ... are the elements that you want to add to the array from start_index respectively. 
                            ( If not set no element will be added to the array. )
                            ( Optional )
                
                .some():
                    Return true if at least one of the value in the array is true by the function else return false use to check atleast one value in tehre is true by the function?:
                        array.some(callBackFn);
                        array.some(function(currentValue, index, arr){ executed_Code }, thisArg);
                        *** array is the name of the array that you wanna check.
                        *** callBackFn is the name of the function that you wanna pass each value of the array to.
                            ( callBackFn should return true or false. )
                        *** currentValue is the name of the current value of the array that is passing to the function. 
                            ( Automatically given when the function begin running )
                            ( Optional ) 
                        *** index is the name of the index of the current value that is passing to the function. 
                            ( Automatically given when the function begin running )
                            ( Optional ) 
                        *** arr is the name of the array that is calling the filter function. 
                            ( Automatically given when the function begin running )
                            ( Optional ) 
                        *** thisArg is the argument/data that you wanna use as this when executing the function. 
                            ( Optional ) 

                .sort():
                    Returns a new array sorted:
                    ( Directly change the array ):
                        array.sort();
                        array.sort(function(value1_Name, value2_Name){ return executed_Code })
                        array.sort( (value1_Name, value2_Name) =>  executed_Code )
                        *** array is the name of the array that you wanna sort.
                        *** function is the name of the function that you wanna use to sort the array.
                            ( if not set the array will be sorted in ascending order by default. )
                            ( Optional )
                        *** value1_Name is the name of the current value that you want to compare. 
                            ( Automatically given when the function begin running )
                        *** value2_Name is the name of the next current value that you want to compare.
                            ( Automatically given when the function begin running )
                        *** executed_Code is the javascript syntax code that you want the peogram to run.

                        ### If the function return negative value a will be sorted before b.
                        ### If the function return positive value b will be sorted before a.
                        ### If the function return 0 the order of a and b will be unchanged.
                        ### If there is no parameter in .sort() it will convert the value in array to string and order alphabetically.
                
                .toLocaleString():
                    Returns string representation of array values with locale-specific formatting:
                        array.toLocaleString();
                        array.toLocaleString(locales, options);
                        *** array is the name of the array that you wanna convert to locale string.
                        *** locales is the string with a BCP 47 language tag, or an array of such strings.
                            ( It is used to specify the language whose formatting conventions should be used. )
                            ( Optional )
                        *** options is an object datatype that contains some or all of the properties that are described in the Intl.NumberFormat and Intl.DateTimeFormat objects. 
                            ( It is used to customize the behavior of the function. )
                            ( Optional )
                
                .toReversed():
                    Returns new array reversed:
                        array.toReversed()
                        *** array is the name of the array that you wanna reverse.

                .toSorted():
                    Returns a new array sorted:
                        array.toSorted()
                        array.toSort(function(value1_Name, value2_Name){ return executed_Code })
                        array.toSort( (value1_Name, value2_Name) =>  executed_Code )
                        *** array is the name of the array that you wanna sort.
                        *** function is the name of the function that you wanna use to sort the array.
                            ( if not set the array will be sorted in ascending order by default. )
                            ( Optional )
                        *** value1_Name is the name of the current value that you want to compare. 
                            ( Automatically given when the function begin running )
                        *** value2_Name is the name of the next current value that you want to compare.
                            ( Automatically given when the function begin running )
                        *** executed_Code is the javascript syntax code that you want the peogram to run.

                        ### If the function return negative value a will be sorted before b.
                        ### If the function return positive value b will be sorted before a.
                        ### If the function return 0 the order of a and b will be unchanged.
                        ### If there is no parameter in .sort() it will convert the value in array to string and order alphabetically.

                .toSplice():
                    Returns the removing/replacing/adding elements in an array:
                        array.toSpliced(start_index)
                        array.toSplice(start_index, delete_count, item1, item2, ... )
                        *** array is the name of the array that you wanna change.
                        *** start_index is the index that you wanna start changing from. 
                            ( Indexed 0 )
                        *** delete_count is the number of elements that you wanna remove from the array. 
                            ( default is to remove all elements from start_index to the end of the array. )
                            ( Optional )
                        *** item1 item2 ... are the elements that you want to add to the array from start_index respectively. 
                            ( If not set no element will be added to the array. )
                            ( Optional )
                        
                .toString():    
                    Returns a string that consists of all array value and comma between each value no spaces:
                        array.toString();
                        *** array is the name of the array that you wanna convert to string.

                .unshift():
                    Add data to the start of the arrays:
                        array.unshift(value1, value2, ...);
                        *** array is the name of the array that you wanna add the data to.
                        *** value1 value2 ... are the data that you wanna add to the front of the arrays respectively.
                    
                .values()
                    Return an array iterator object with the values of the array:
                        array.values();
                        *** array is the name of the array that you wanna get it's values.

                .with():
                    Returns a new array with element replaced:
                        array.with(index, value);
                        *** array is the name of the array that you wanna replace specific index with specific value.
                        *** index is the index that you wanna replace with value.
                            ( Indexed 0 )
                        *** value is the value that you want to replace the index in the array.

            10.Function:
                To declare:
                    function name = ( parameter1, parameter2, ... ) {
                        Executed_Code
                    }
                *** name is the name of the function that you want to declare as.
                *** parameter1 parameter2 ... are the name of the parameters.
                    ( Optional )
                *** Executed_Code is the code.

                Callback function:
                func_Name( wanted_Parameter1, wanted_Parameter2, ... )
                *** func_Name is the name of the function that you already declare.
                *** wanted_Parameter1 wanted_Parameter2 ... is the value that yuo want to assign
                    to each fo the parameter in the function.
                    ( Always include if have if not error )

                .apply():
                    Calls a function with a specified this value but arguments passed as an array.
                    Use .apply() when you already have your arguments in an array:
                        func_Name.apply(thisArg, arrayArgs)
                        *** func_Name is the name of the function 
                            ( Do not include parenthesis )
                        *** thisArg is the value of this inside the function.
                        *** arrayArgs is the array that contains all the parameter.
        
                .bind():
                    Return a new function with a fixed this value and optionally preset arguments.
                    Doesn't call the function immediately.
                    Use .bind() when passing functions as callbacks and you want to preserve this:
                        func_inside_Obj.bind(thisArg, arg1, arg2, ...)
                        *** func_inside_Obj is the name of the function insdie that object.
                            ( Do not include parenthesis )
                        *** thisArg is the name of the data/iterable/variable that you want to set for this in the function.
                        *** arg1 arg2 ... are the data that you want to set as the arguments in the function.

                .call():
                    Calls a function with a specified this value and arguments passed individually.
                    Use .call() when you want to set a custom this and pass arguments one by one:
                        func_Name.call(thisArg, arg1, arg2, ... )
                        *** func_Name is the name of the function 
                            ( Do not include parenthesis )
                        *** thisArg is the value of this inside the function.
                        *** arg1 arg2 ... are the parameters that you want to past to the function.

                .toString():
                    Returns the source code of the function as a string.
                    Use .toString() for debugging or serializing a function’s body:
                        func_Name.toString()
                        *** func_Name is the name of the function that you already declare.

            11.Date:
                To create a date:
                    To get current date and time:
                        Return the date and time of the present language:
                            new Date()

                    To get date using milisecond:
                        Return the date and time since January 1, 1970, at 00:00:00 + milisecond:
                            new Date(milliseconds)

                    To get the date from the string:
                        Return date of the availiable string:
                        ( Some of it can be partial mean that the missing will be 1 by default )
                            ISO 8601 Format ( Most Reliable ):
                                By default, "YYYY-MM-DD" is interpreted as UTC, but displayed in local time.
                                    new Date("YYYY-MM-DD")
                                    *** YYYY is the 4 digits number.
                                    *** MM is the 1 or 2 digits number.
                                    *** DD is the 1 or 2 digits number.
                                        ( Optional )

                            Full ISO Date & Time:
                                "YYYY-MM-DDTHH:mm:ss" → interpreted as local time (if no timezone given):
                                    new Date("YYYY-MM-DDTHOUR:MIN:SEC")
                                    *** YYYY is the 4 digits number represent year.
                                    *** MM is the 1 or 2 digits number represent month.
                                    *** DD is the 1 or 2 digits number represent day.
                                    *** HOUR is the 1 or 2 digits number represent hour.
                                    *** MIN is the 1 or 2 digits number represent minute.
                                    *** SEC is the 1 or 2 digits number represent second.

                            ISO String with UTC “Z” Suffix:
                                The Z means UTC time (no timezone offset):
                                    new Date("YYYY-MM-DDTHOUR:MIN:SECZ")
                                    *** YYYY is the 4 digits number represent year.
                                    *** MM is the 1 or 2 digits number represent month.
                                    *** DD is the 1 or 2 digits number represent day.
                                    *** HOUR is the 1 or 2 digits number represent hour.
                                    *** MIN is the 1 or 2 digits number represent minute.
                                    *** SEC is the 1 or 2 digits number represent second.

                            ISO String with Timezone Offset:
                                The +02:00 shifts time two hours ahead of UTC:
                                    new Date("YYYY-MM-DDTHOUR:MIN:SEC+UTC_HOUR:UTC_MIN")
                                    *** YYYY is the 4 digits number represent year.
                                    *** MM is the 1 or 2 digits number represent month.
                                    *** DD is the 1 or 2 digits number represent day.
                                    *** HOUR is the 1 or 2 digits number represent hour.
                                    *** MIN is the 1 or 2 digits number represent minute.
                                    *** SEC is the 1 or 2 digits number represent second.
                                    *** UTC_HOUR is the 1 or 2 digits number represent locale hour from UTC.
                                    *** UTC_MIN is the 1 or 2 digits number represent locale minute from UTC.

                            Short Date Format (local):
                                "MM/DD/YYYY" → local time, U.S. format:
                                    new Date("MM/DD/YYYY")
                                    *** MM is the 1 or 2 digits number represent month.
                                    *** DD is the 1 or 2 digits number represent day.
                                    *** YYYY is the 4 digits number represent year.
                                  
                            Long Date Format:
                                "Month DD, YYYY HH:MM:SS" is also valid and local:
                                    new Date("Month DD, YYYY HOUR:MIN:SEC")
                                    *** Month is word that represent month.
                                    *** DD is the 1 or 2 digits number represent day.
                                    *** YYYY is the 4 digits number represent year.
                                    *** HOUR is the 1 or 2 digits represent hour.
                                    *** MIN is the 1 or 2 digits represent minute.
                                    *** SEC is the 1 or 2 digits represent second.

                            UTC Date String:
                                RFC 2822-style date (used in HTTP headers, emails):
                                    new Date(DAY_of_WEEK, DAY MONTH YYYY HOUR:MIN:SEC GMT)
                                    *** DAY_of_WEEK is the 3 start character word represent the day of that week.
                                        ( Ex. Mon, Tue, Wed )
                                    *** DAY is the 1 or 2 digits number represent day.
                                    *** MONTH is the 3 character word represent month.
                                        ( Ex. Jan, Feb, Oct )
                                    *** YYYY is the 4 digits number represent year.
                                    *** HOUR is the 1 or 2 digits numbers represent hour.
                                    *** MIN is the 1 or 2 digits numbers represent minute.
                                    *** SEC is the 1 or 2 digits numbers represent second.

                    To get the date using numerics parameters:
                        new Date(year, month, day, hours, minutes, seconds, milisecond)
                        *** year is the 0-9999 number represent year.
                        *** month is the 0-11 number represent month.
                            ( 0 indexed )
                        *** day is the 1-31 number represent day of that month.
                            ( Optional )
                        *** hours is the 0-23 numebr represent hours.
                            ( 0 indexed )
                            ( Optional )
                        *** minutes is the 0-59 number represent minutes.
                            ( 0 indexed )
                            ( Optional )
                        *** seconds is the 0-59 number represent seconds.
                            ( 0 indexed )
                            ( Optional )
                        *** milisecond is the 0-999 number represent seconds.
                            ( 0 indexed )
                            ( Optional )
                
                Date.parse():
                    Return the converted timestamp through date string:
                        Date.parse(dateString)
                        *** dateString is the date string.

                Date.now():
                    Returns current timestamp in milliseconds since 1970-01-01:
                        Date.now()

                Date.UTC():
                    Returns timestamp in milliseconds for a UTC date:
                        Date.UTC(years, months, days, hours, minutes, seconds, millisconds)
                        *** year is the number you want to set the date to that year.
                        *** month is the number you want to set to month.
                            ( 0-11 | 0 = January )
                            ( Optional )
                        *** day is the number you want to set to day.
                            ( 0-31 )
                            ( Optional )
                        *** hours is the number datatype represent new year.
                            ( Optional )
                        *** minutes is the number represent new minute.
                            ( Optional )
                        *** seconds is the number represent new second.
                            ( Optional )
                        *** milliseconds is the number represent new millisecond.
                            ( Optional )

                .getFullYear():
                    Return the number represent year of that date.
                        date.getFullyear()
                        *** date is the date datatype data that you want to get year.

                .getMonth():
                    Return the number represent month of that date ( 0-11 ):
                        date.getMonth()
                        *** date is the date datatype data that you want to get month.

                .getDate()
                    Return the number day of the month ( 1–31 ):
                        date.getDate()
                        *** date is the date datatype data that you want to get day.

                .getDay()
                    Return the number of the day of the week (0–6, Sunday = 0):
                        date.getDay()
                        *** date is the date datatype data that you want to get day of the week.

                .getHours()
                    Return the hour from the date (0–23):
                        date.getHours()
                        *** date is the date datatype data that you want to hours.

                .getMinutes():
                    Return the minutes from the date (0–59):
                        date.getMinutes()
                        *** date is the date datatype data that you want to minutes.

                .getSeconds():
                    Return the seconds from the date (0–59):
                        date.getSeconds()
                        *** date is the date datatype data that you want to seconds.

                .getMilliseconds():
                    Return the milliseconds from the date (0–999):
                        date.getMilliseconds()
                        *** date is the date datatype data that you want to miliseconds.

                .getTime():
                    Return the timestamp of that date (milliseconds since Jan 1, 1970):
                        date.getTime()
                        *** date is the date datatype data that you want to miliseconds since Jan 1, 1970.

                .getTimezoneOffset()
                    Return the difference (in minutes) between local time and UTC.
                        date.getTimezoneOffset()
                        *** date is the date datatype data that you want to get time zone difference from UTC 0.

                .getUTCFullYear():
                    Return the UTC time number represent year of that date.
                        date.getUTCFullyear()
                        *** date is the date datatype data that you want to get year.

                .getUTCMonth():
                    Return the UTC time number represent month of that date ( 0-11 ):
                        date.getUTCMonth()
                        *** date is the date datatype data that you want to get month.

                .getUTCDate()
                    Return the UTC time number day of the month ( 1–31 ):
                        date.getUTCDate()
                        *** date is the date datatype data that you want to get day.

                .getUTCDay()
                    Return the UTC time number of the day of the week (0–6, Sunday = 0):
                        date.getUTCDay()
                        *** date is the date datatype data that you want to get day of the week.

                .getUTCHours()
                    Return the UTC time hour from the date (0–23):
                        date.getUTCHours()
                        *** date is the date datatype data that you want to hours.

                .getUTCMinutes():
                    Return the UTC time minutes from the date (0–59):
                        date.getUTCMinutes()
                        *** date is the date datatype data that you want to minutes.

                .getUTCSeconds():
                    Return the UTC time seconds from the date (0–59):
                        date.getUTCSeconds()
                        *** date is the date datatype data that you want to seconds.

                .getUTCMilliseconds():
                    Return the UTC time milliseconds from the date (0–999):
                        date.getUTCMilliseconds()
                        *** date is the date datatype data that you want to miliseconds.

                .setFullYear():
                    Return the setted year and other of the date:
                        original_Date.setFullYear(year, month, day)
                        *** original_Date is the date that you want to change year.
                        *** year is the number datatype represent new year.
                        *** month is the number represent new month.
                            ( 0 indexed )
                            ( Optional )
                        *** day is the number represent new day.
                            ( 0 indexed )
                            ( Optional )

                .setMonth():
                    Return the setted month and other of the date:
                        original_Date.setMonth(month, day)
                        *** original_Date is the date that you want to change month.
                        *** month is the number represent new month.
                            ( 0 indexed )
                        *** day is the number represent new day.
                            ( 0 indexed )
                            ( Optional )

                .setDate():
                    Return the setted day of the date:
                        original_Date.setDate(day):
                        *** original_Date is the date that you want to change day.
                        *** day is the number datatype data of day that you want to change the date.

                .setHours():
                    Return the setted hour and other of the date:
                        original_Date.setHours(hours, minutes, seconds, milliseconds)
                        *** original_Date is the date that you want to change hour.
                        *** hours is the number datatype represent new year.
                        *** minutes is the number represent new minute.
                            ( Optional )
                        *** seconds is the number represent new second.
                            ( Optional )
                        *** milliseconds is the number represent new millisecond.
                            ( Optional )

                .setMinutes():
                    Return the setted minutes and other of the date:
                        original_Date.setHours(minutes, seconds, milliseconds)
                        *** original_Date is the date that you want to change minute.
                        *** minutes is the number represent new minute.
                        *** seconds is the number represent new second.)
                            ( Optional )
                        *** milliseconds is the number represent new millisecond.
                            ( Optional )

                .setSeconds():
                    Return the setted seconds and other of the date:
                        original_Date.setHours(seconds, milliseconds)
                        *** original_Date is the date that you want to change seconds.
                        *** seconds is the number represent new second.
                        *** milliseconds is the number represent new millisecond.
                            ( Optional )

                .setMilliseconds()
                    Return the setted milliseconds of the date:
                        original_Date.setMilliseconds(milliseconds)
                        *** original_Date is the date that you want to change milliseconds.
                        *** milliseconds is the number represent new millisecond.

                .setTime():
                    Return the date since 1970-01-01 + milliseconds:
                        original_Date.setTime(milliseconds)
                        *** original_Date is the date that you want to change time.
                        *** milliseconds is the number datatype data represent milisecond after 1970-01-01.

                .setUTCFullyear():
                    Return the setted year and other of the date but it is UTC version: 
                        date.setUTCFullyear(year, month, day)
                        *** date is the date datatype data that you want to change year.
                        *** year is the number you want to set the date to that year.
                        *** month is the number you want to set to month.
                            ( 0-11 | 0 = January )
                            ( Optional )
                        *** day is the number you want to set to day.
                            ( 0-31 )
                            ( Optional )

                .setUTCMonth():
                    Return the setted month and other of the date but it is UTC version: 
                        date.setUTCMonth(month, day)
                        *** date is the date datatype data that you want to set month.
                        *** month is the number you want to set to month.
                            ( 0-11 | 0 = January )
                        *** day is the number you want to set to day.
                            ( 0-31 )
                            ( Optional )

                .setUTCDate()
                    Return the setted day of the date but it is UTC version:
                        date.setUTCDate(day)
                        *** date is the date datatype data that you want to set day.
                        *** day is the number that you want to change day to.
                            ( 0 - 31 )

                .setUTCHours()
                    Return the setted hours and other of the date but it is UTC version: 
                        date.setUTCHours(hours, minutes, seconds, milliseconds)
                        *** date is the date datatype data that you want to hours.
                        *** hours is the number you want to set the date to that hours.
                        *** minutes is the number you want to set to minutes.
                            ( 0-59 )
                            ( Optional )
                        *** seconds is the number you want to set to seconds.
                            ( 0-59 )
                            ( Optional )
                        *** milliseconds is the numebr you want to set to milliseconds.
                            ( 0-999 )
                            ( Optional )

                .setUTCMinutes():
                    Return the setted minutes and other of the date but it is UTC version: 
                        date.setUTCMinutes(minutes, seconds, milliseconds)
                        *** date is the date datatype data that you want to change minutes.
                        *** minutes is the number you want to set to minutes.
                            ( 0-59 )
                        *** seconds is the number you want to set to seconds.
                            ( 0-59 )
                            ( Optional )
                        *** milliseconds is the numebr you want to set to milliseconds.
                            ( 0-999 )
                            ( Optional )

                .setUTCSeconds():
                    Return the setted seconds and other of the date but it is UTC version: 
                        date.setUTCSeconds(seconds, milliseconds)
                        *** date is the date datatype data that you want to seconds.
                        *** seconds is the number you want to set to seconds.
                            ( 0-59 )
                        *** milliseconds is the numebr you want to set to milliseconds.
                            ( 0-999 )
                            ( Optional )

                .setUTCMilliseconds(milliseconds):
                    Return the setted year and other of the date but it is UTC version: 
                        date.setUTCMilliseconds()
                        *** date is the date datatype data that you want to miliseconds.
                        *** milliseconds is the numebr you want to set to milliseconds.
                            ( 0-999 )

                .toString():
                    Return converted date that is readable string (with local time):
                        date.toString():
                        *** date is the date datatype data that you want to convert to string.

                .toDateString():
                    Return date only (no time):
                        date.toDateString():
                        *** date is the date datatype data that you want to convert to date only string.

                .toTimeString()
                    Return time only (no date):
                        date.toDateString():
                        *** date is the date datatype data that you want to convert to time only string.

                .toISOString():
                    Return the simplified format based on ISO 8601 of date and time:
                        date.toISOString():
                        *** date is the date datatype data that you want to convert to ISO 8601 system string.

                .toUTCString():
                    Return human-readable UTC date and time as a string:
                        date.toUTCString()
                        *** date is the date datatype data that you want to convert to UTC string.   

                .toLocaleString():
                    Return locale-aware date & time:
                        date.toLocaleString(locales, options):
                        *** date is the date datatype data that you want to convert to locale time string.  
                        *** locales is the string represent BCP 47 language tag.
                            ( Ex. "en-US" "en-FR" )
                            ( If leave blank using that local time zone )
                            ( Optional )
                        *** options is the object represet options.
                
                .toLocaleDateString():
                    Return locale-aware date only:
                        date.toLocaleDateString(locales, options)
                        *** date is the date datatype data that you want to convert to locale date string only.
                        *** locales is the string represent BCP 47 language tag.
                            ( Ex. "en-US" "en-FR" )
                            ( If leave blank using that local time zone )
                            ( Optional )
                        *** options is the object represet options.
                            ( Optional )

                .toLocaleTimeString():
                    Return locale-aware time only:
                        date.toLocaleDateString(locales, options)
                        *** date is the date datatype data that you want to convert to locale time string only.
                        *** locales is the string represent BCP 47 language tag.
                            ( Ex. "en-US" "en-FR" )
                            ( If leave blank using that local time zone )
                            ( Optional )
                        *** options is the object represet options.
                            ( Optional )

                .valueOf():
                    Returns miliseconds of that date since 1970-01-01 or timestamp :
                        date.valueof()
                        *** date is the date datatype data.

            12.Regular expression:
                To create a RegExp:
                    /pattern/flags
                    *** pattern is the words you want to be pattern.
                    *** flags is the character represent flags.
                        ( i = case insensitive g = include all words that match )
                        ( Optional )

                    new RegExp(pattern, flags)
                    *** pattern is the string represent the pattern.
                    *** flags is the string represent flags
                        ( i = case insensitive g = include all words that match )
                        ( Optional )

                Common Regex Patterns:
                    Includes:
                        \d ( A digit ( 0–9 ) )

                        \w ( Word character ( a-z, A-Z, 0-9, _ ) )

                        \s ( Whitespace or space, tabs and newlines )

                        ^word ( Starts with the word ):
                        *** word is any character you want to check if it  start with.

                        word$ ( End with the word ):
                        *** word is the character you want to check if it end with.

                        [A-Z] ( Any uppercase letter )

                        [^0-9] ( Anything not a digit )

                    Escape Special Characters:
                        Includes:
                            . * ? + | ( )
                            
                        Escape by using:
                            \

                Flags:
                    Includes:
                        g ( Global ):
                            Makes the expression search for all occurrences.

                        i ( Ignore case ):
                            Makes the expression search case-insensitively.
                        
                        m ( Multiline ):
                            Makes the boundary characters ^ and $ match the beginning and
                            ending respectively of every single line instead of the beginning and ending of the whole string.

                        s ( Dot all ):
                            Makes the wild character . match newlines as well.

                        y ( Sticky ):
                            Makes the expression start its searching from the index indicated in its lastIndex property.
                            ( Inshort: only match the last words )

                        u ( Unicode ):
                            Makes the expression assume individual characters as code points, not code units,
                            and thus match 32-bit characters as well.

                .exec():
                    Finds a match and returns an array with info (or null if not found).
                        RegExp.exec(test_String)
                        *** RegExp is the pattern that you want to test string.
                        *** test_String is the string that you want to test.

                .flags:
                    Returns the string of flags:
                        RegExp.flags
                        *** RegExp is any RegExp datatype data.

                .global:
                    Return boolean whether the g flag is used:
                        RegExp.global
                        *** RegExp is any RegExp datatype data.

                .ignoreCase:
                    Return boolean whether i flag is used:
                        RegExp.ignoreCase
                        *** RegExp is any RegExp datatype data.

                .lastIndex:
                    Return index where next match starts recommended used with g or y
                    ( Used after the test methods ):
                        RegExp.lastIndex
                        *** RegExp is any RegExp datatype data.

                .multiline:
                    Return boolean whether m flag is used:
                        RegExp.multiline
                        *** RegExp is any RegExp datatype data.

                .source:
                    Returns the string of the pattern:
                        RegExp.source
                        *** RegExp is any RegExp datatype data.

                .test():
                    Return boolean from checking if that pattern exists in the string.
                        RegExp.test(test_String)
                        *** RegExp is the pattern that you want to test string.
                        *** test_String is the string that you want to test.
  
            13.Map:
                To create a map:
                    declare_word name = new Map()

                    declare_word name = new Map([
                        [key1, value1],
                        [key2, value2],
                        ...
                    ])

                    *** declare_word is the words that are use to declare variables.
                        ( Includes: const let var )

                .clear():
                    Clear the entries keys-pairs value in the map
                    ( Chnage the map directly ):
                        map.clear()
                        *** map is any map datatype data.

                .delete():
                    Removing a key–value pair in the map by key
                    ( Change the map directly ):
                        map.delete(key)
                        *** map is any map datatype data.
                        *** key is the string word represent the key of that map.

                .entries():
                    Returns an iterator of [key, value] pairs:
                        map.entries()
                        *** map is any map datatype data.

                .forEach():
                    Instantly runs a function for each [value, key] in the Map:
                        map.forEach(function (value_Name, key_Name, map_Name) { executed_Code })
                        map.forEach((value_Name, key_Name, map_Name) => executed_Code )
                        *** map is any map datatype data.
                        *** value_Name is the words that you want to design as each value in the map.
                            ( Optional )
                        *** key_Name is the words that you want to design as each key in the map.
                            ( Optional )
                        *** map_Name is the words that you want to design as the map name.
                            ( Optional )
                        *** executed_Code is the code of JavaScript syntax that you want to run.
                            ( Optional )

                .get():
                    Return the value associated with a given key
                    ( Return undefined if the map doesn't contain that key):
                        map.get(key)
                        *** map is any map datatype data.
                        *** key is the string word represent the key of that map.

                .has():
                    Return boolean from checking if a key exists in the Map:
                        map.has(key)
                        *** map is any map datatype data.
                        *** key is the string word represent the key of that map.

                .keys():
                    Returns an iterator of all keys inside the map:
                        map.keys()
                        *** map is any map datatype data.

                .set():
                    Adds or updates a key–value pair in the Map
                    ( Change that map directly ):
                        map.set(key, value)
                        *** map is any map datatype data.
                        *** key is the string word represent the key.
                        *** value is anything you want to set tot value.
                
                .size:
                    Returns the number of key–value pairs in the Map:
                        map.size
                        *** map is any map datatype data.           

                .values():
                    Returns an iterator of all values inside the map:
                        map.values()
                        *** map is any map datatype data.

            14.Set:
                To create a set:
                    Creating empty set:
                        new Set()
                        declare_word name = new Set() 
                        *** declare_word is the word that use to create variables.
                            ( Includes: const let var )  
                        *** name is the word that you want to named that variable.

                    Creating from an Array or Iterable:
                        new Set(iterable)
                        declare_word name = new Set(iterable) 
                        *** declare_word is the word that use to create variables.
                            ( Includes: const let var )  
                        *** name is the word that you want to named that variable.
                        *** iterable is the iterable object.

                        ### All duplicates are altomatically removed.

                Change set to array:
                    declare_word name = Array.from(new Set(iterable))
                    declare_word name = [...new Set(iterable)]
                    *** declare_word is the words that are use to declare variable.
                        ( Includes: const let var )
                    *** iterable is an object that is iterable.

                .add():
                    Adds a new value to the Set
                    ( Directly change the target set ):
                        set.add(value)
                        *** set is the set datatype data.
                        *** value is the strings words that you want to add.

                .clear():
                    Removes all elements from the Set
                    ( Directly change the target set ):
                        set.clear()
                        *** set is the seet datatype data.

                .delete():
                    Removes a value from the Set
                    ( Directly change the target set ):
                        set.delete()
                        *** set is the set datatype data.

                .entries();
                    Returns an iterator of [value, value] pairs
                    for compatibility with Map:
                        set.entries()
                        *** set is the set datatype data.

                .forEach():
                    Runs a callback for every value in the Set;
                        set.forEach(function (value_Name, key_Name, set_Name) { Executed_Code }, thisArg )
                        set.forEach((value_Name, key_Name, set_Name) => ( Executed_Code ), thisArg )
                        *** set is the set datatype data.
                        *** value_Name is the name for each of the value variable that you want to be.
                            ( Optional )
                        *** key_Name is the name for each of the value/key variable that you want to be.
                            ( Optional )
                        *** set_Name is the name of the set bring iterated.
                            ( Optional )
                        *** thisArg is the value you want to set to this in the call back function.
                            ( Optional )

                .has():
                    Return boolean from checking whether a value exists in the Set:
                        set.has()
                        *** set is the set datatype data.

                .keys():
                    Returns an iterator of all the keys (same as values()):
                        set.keys()
                        *** set is the set datatype data.

                .size:
                    Returns the number of elements in the Set:
                        set.size
                        *** set is the set datatype data.

                .values():
                    Returns an iterator of all the values (same as keys()):
                        set.values()
                        *** set is the set datatype data.

            15.WeakMap:
                To create a weakMap:
                    Empty weakMap:
                        new Weakmap()
                        declare_word name = new Weakmap()
                        *** declare_word is the word that use to create variables.
                            ( Includes: const let var )
                        *** name is the word you want to asign as that weakmap.

                    With keys-pairs value:
                        new Weakmap([ Obj1, value1 ], [ Obj2, value2 ], ... )
                        declare_word name = ([
                            [ Obj1, value1 ],
                            [ Obj2, value2 ],
                             ...
                            ])
                        *** declare_word is the word that use to create variables.
                            ( Includes: const let var )
                        *** name is the word you want to asign as that weakmap.
                        *** Obj1 Obj2 ... are the object datatype data.
                        *** value1 value2 ... are any datatype data that you want to assign as the key.

                .delete():
                    Removes that key-value from teh weakmap
                    ( Directly change the weakmap ):
                        weakmap.delete(key)
                        *** weakmap is the weakmap datatype data.
                        *** key is the object datatype data.
                            ( Recommended using variable that have that object as the value )

                .get();
                    Returns the value of that key:
                        weakmap.get(key)
                        *** weakmap is the weakmap datatype data.
                        *** key is the object datatype data.
                            ( Recommended using variable that have that object as the value )

                .has():
                    Return boolean from checking if that key exists:
                        weakmap.has(key)
                        *** weakmap is the weakmap datatype data.
                        *** key is the object datatype data.
                            ( Recommended using variable that have that object as the value )

                .set():
                    Add or update entry in that weakmap
                    ( Directly change the weakmap ):
                        weakmap.set(Obj_Key, value)
                        *** weakmap is the weakmap datatype data.
                        *** Obj_Key is the object datatype data that you want to set or create in the weakmap.
                        *** value is any datatype data that you want to assign the value to be.
                    
            16.WeakSet:
                To creat a weakSet:
                    Empty weakSet():
                        new WeakSet()
                        declare_word name = new WeakSet()
                        *** declare_word is the words that are use to declare variables.
                            ( Includes: const let var )
                        *** name is the words that you want to assign that as the weakset name.

                    Initialize with objects:
                        new WeakSet([Obj1, Obj2, ... ])
                        declare_word name = new WeakSet([Obj1, Obj2, ... ])
                        *** declare_word is the words that are use to declare variables.
                            ( Includes: const let var )
                        *** name is the words that you want to assign that as the weakset name.
                        *** Obj1 Obj2 ... are the object datatype data that you want to initialize into the weakSet.
                        
                .add():
                    Add an object to that weakSet
                    ( Directly change the weakSet )
                        weakSet.add(Obj)
                        *** weakSet is the weakSet datatype data.
                        *** Obj is the objact datatype data that you want to add to the weakSet.
                            ( Recommended using variables contain that object )

                .delete():
                    Remove the object inside weakSet
                    ( Directly change the weakSet )
                        weakSet.delete(Obj)
                        *** weakSet is the weakSet datatype data.
                        *** Obj is the objact datatype data that you want to add to the weakSet.
                            ( Recommended using variables contain that object )

                .has():
                    Return boolean from checking if that object exists in the weakSet:
                        weakSet.has(Obj)
                        *** *** weakSet is the weakSet datatype data.
                        *** Obj is the objact datatype data that you want to add to the weakSet.
                            ( Recommended using variables contain that object )              
                              
*/              