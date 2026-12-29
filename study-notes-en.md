# JavaScript Study Notes

## Variables

- Variable is a named storage for data.
- We create variables using `let` keyword.
- Variables declared with `var`, are either function-scoped or global scoped.
  They are visible through blocks.
- Declaring variable with the same name twice trigger a SyntaxError.
- The first character of variable name can not be digit.
- Use camelCase for multiple words named variables.
- Hypens `-` are not allowed in variable name.
- Non latin letters are allowed, but not recomented.
- Reserved words can not be used as names for variables.
  Example: let, class, return.
- Using variable before its initialization will cause an RefferenceError.

### Constants

- Constants are `unchangable` variables defined with `const` keyword.
- Attempt to reassign the constant will cause TypeError.
- Widespread practice to use constant as aliases for difficult-to-remember values
  that are known before execution.
- Capital-named constants are only used as aliases for "hard-coded" values.
- Please spend time thinking about the right name for a variable.
- Declare a new variable instead of reusing existing one.

## Data Types

- There is 8 data types in JS
- JS is "Dynamically Typed" language. It meand that we allowed to sotre data of any type in any variabale.

### Number

- Number data type represents bouth integer and floating point numbers.
- There are also "Special numeric values" which are: "Infinity", "-Infinity" and "NaN".
- "Infinity" represents special value that greater than any number.
- "Nan" represents computational error like result of incorrect or undefined mathematical operation (example: "hello world" / 7).
- If there is "NaN" somevere in mathematical expression it will progress to the result. Only exception is `NaN ** 0` will return 1.
- Mathematical operations are safe in JS in worst case scenario you'll get "NaN" as a result but script will not "die".

### BigInt

- In JS "number" can not safely represent ineger values bigger than 2⁵³-1, or smaller than -(2⁵³-1).
- Outside the "safe range" ±(2⁵³-1) there'll be a precession error, because not all digits fit into fixed 64-bit storage. So an "approximate" value may be stored.
- For most purposes ±(2⁵³-1) rage is quite enougth, but sometimes wee need the entire range of realy big integers, e.g. for cryptography or microsecond-precession timestamps.
- BigInt was recently added to the language to represent integers of arbitary length.
- BigInt being created by appending "n" character to the end of an integer. Example:
  `const bigInt = 264912835612951205610235n;`

### String

- In JS string must be surrounded by quotes (single, double or backtick).
- Single and double quotes are "simple" and has no difference.
- Backticks are "extended functionality" quotes. They allow us to embed variables and expressions into a string by wrapping them in `${...}`
- There is no char type in JS. String may consist of 0, 1 or many characters.

### Boolean (logical type)

- Boolean type has only two values: "true" or "false".
- Boolean values also come as a result of comparison.

### Null

- null doesn't belong to any of the types described above.
- null forms a separate type of its own which contains only the "null" value.
- It's special value that representints "nothing", "empty" or "value unknown".'
- Example: `let age = null;` states that age is unknown.
- typeof null will return 'Object'. Its a legacy bug of JS =)

### Undefined

- Just like null it makes type if its own.
- The meaning of `undefined` is "value is not assigned".
- While `null` is recomended for "unknown" or "empty" value `undefined` is preffered as default value of unassigned variables.
- null == undefined is true due to lose equality but null === undefined is false.

### Objects & Symbols

- All types but `Object` are called "primitives" because they can contain only single value of particular type, but `Objects` are used to store collections of data as key value pairs.
- `Symbols` are primitive data type designed primarly to act as unique, non-string property keys for objects.
- The difference between objects and primmitives are next:
  - stored by refferenc vs stored by value
  - mutable vs immutable
  - complex data structure vs single/simple value

### The typeof operator

- Returns the type of the operand.
- typeof alert (or any another function) will return "function" even tough the functions belong to `Object` type. Technicaly this behavior is incorrect, but can be convinient in practice.

### Summary

- There are 8 types in JS:

1. Number (includes NaN, Infinity, -Infinity)
2. BigInt
3. String
4. Boolean
5. Null
6. Undefined
7. Symbol
8. Object

## Interaction: alert, promt, confirm

- Functions provided by browser for interraction with user.
- Call of one of those function shows modal window.
- Modal means that user cant interract with rest of the page until have a deal with the window.
- All this functions stops script execution until window has been dismissed.
- The location and look of the window fully controlled by browser.

### Alert function

- Shows the message and waits unti user press "ok" button.

### Prompt function

- prompt(message, [defaultInput])
- Shows the message along with input field.
- Returns input string or null on esc or empty input submit.

### Confirm function

- Shows the message and two buttons "cancel", "ok".
- Returns true or false accordinigly

## Type Conversions

Most of the time, operators and functions automatically converts the type given to them to the right type.
There is also cases when we need to explicitly convert the value to the expected type.

### String convertion

- Occours when output something.
- Can be done explicitly by `String(value)`
- Happens when we need string form of a value
- Converst objects using their toString() method.
- Array uses join in its toString so result will be appropriate
- in case with -0 result will be "0" (minus ignored)
- Primitives converts as they look.

### Numeric conversion

- Occours in mathematical operations.
- Can be done Explicitly by `Number(value)`
- If string is not valid number then Number() will return NaN.
- Numeric conversion rules:
  - undifined returns NaN
  - null return 0
  - true or false returns 1 or 0
  - string returns 0 if empty and number if read or NaN on fail. In case of string whitespaces, \t, \n etc are removed.

### Boolean conversion

- Occours in logical operations.
- Can be done (rarely needed) by Boolean(value)
- Even empty objects ([], {}) being treated as truthy.
- Returns false only on 8 args:
  0, -0, 0n, NaN, null, undefined, "", false.
- "0" and " " become true (unlike in php) because its not an empty string.

## Basic operators, maths

Here we will talk more about JS specific operators unlike
those we know from school.

### Terms "unary", "binary", "operand"

- An operand - is what operators are applied to.
- An operan is unary if it has a single operand like `-1` or `! value`.
- An operand is binary if it has two operands like `23 + 2`.

### Maths

- Math operators set is supplemented with "%" and `**`.
- "%" is remainder of devision A to B.
- `**` is expanentional operator and will raise A to the power of B.

### String concatination with `+`

- If applied to strings it will concatinate them
- If any one of operands is string then the other one will be converted to a string.
- The binary `+` operator is the only that supports the strings in such a way.
- Another math operators will convert string operand to a number.

### Numeric conversion, unary `+`

- The plus operator exists in two forms
  - the unary
  - the binary
- The binary form does all described abowe
- Unary form if applied to non numeric operand will convert it to a number.
- In fact it does same as Number() but is shorter.

### Operator precedence

If expression has more than one operator, the execution order is defined by their precedence, or, default priority order of operators.

- Parantheses override any precedence.
- You dont need to remember all precedence table.
- Unary operators has higher precedence than corresponding binary ones.
- Assignment operator has wery low precedence level 2.
- All operators return value and `=` too.
- `=` writes result of a right operand to a left then returns it.
- Assignments can be chained like `a=b=c=d=2+2;`.
- But write such a "ninja code" is bad practice because its hard to read.

### Modify-in-place

We often need to apply operator to variable and then store the result in that same variabe. Shorthand for basic math and bitwice operators. Example: `index += 1`, `n *= 3`.
Such operators have precedence as normal assignment, so they run after most other calculations.

### Increment/Decrement

- ++/-- accodingly
- ++a - prefix form applyes operator then returns variable
- a++ - postfix form returns variable then applies operator
- May only be applied to variables. 5++ will cause an error.
- Has greater precedence than arithmetical operators so can be used in expressions like `v = 3 - ++counter`.

### Bitwise operators

- Treat arguments as 32-bit integer numbers and work on the level of binary representation.
- Supported in most programming languages.
- Used very rearly in web development.
- Used in areas as cryptography.

### Comma

- One of the reares operators in JS.
- Evaluates each of its operands and returns the value of the last operand.
- The idiom is to use multiple statements in a location that requires a single expression.
- Most common usage is to supply multiple updaters in a for loop.
- Has lowest precedence of all operators so must be paranthesised in case of use with assignment.

## Comparisons

- result of comparison returned as boolean value

### String comparison

- "lexicographic" Unicode dictionary comparison
- strings compared letter-by-letter in "dictionary" order.
- "z" > "a" // true
- "zy" > "z" // true
- "a" > "A" // true
- if both are strings they will not be converted to numbers

### Comparison of a different types

- when comparing diff types JS converts values to numbers
- edge case: null == undefined // true
- undefined returns false in comparison with all values but itself and null
- null and undefined ONLY gives a true on equalitywith itself or eachother
- but null translated to 0 in rest of comparisons
- checking variable for null/undefined is a good idea
- problem: 0 == false // true
- === // if operands of diff types returns false

## Conditional branching

- The main purpose of ? operator is to return one value or another depending on its condition.

## Logical operators (||, &&, !, ??)

- Altough called logical they are can be applied to any type.
- Ther result can be of any type.
- "OR" in JS will convert operand to boolean for comparison then reurn first truthy value (original) or last one in case all are falsy.
- It evaluates its operands until first truthy then return it without even touching second one.
- Its used in so called "short-circuit" evaluations.
- "AND" evaluates its operands until find first falsy then return it value or last one's in case all are truthy.
- "AND" has bigger precedence than "OR" so `a && b || c && d` are equal to `(a && b) || (c && d)`.
- "NOT" operator converts its operand to boolean then returns inverted result.
- Double `!!` sometimes used for converting a value to booleantype.
- Nullish coalescing operator returns first argument if its not null/undefined, otherwise the second one.
- The common use case for ?? is to provide a default value.
- The ?? was added because || treats all falsy values the same way but somtimes we need to allow false, 0, "" as a result.
- The ?? has bit lower precedence with || which.
- In short the ?? provides short way to choose the first "defined" value from a list.
- Add paranthesis in case of combination of ?? and || or SyntaxError will be thrown.
- The ?? and || precedence level just a bit higher than = and ? , so consider adding parentheses when using it in expression.

## Loops: while and for

- Iteration - is a single execution of the loop body
- Curly braces are not required for a single-line body
- for loop uses so called "inline" variable declaration
- Head of the for loop consits of a init, test, update, parts
- Any part of for can be skipped ex: `for (;;i++) {...`
- `break` directive is used to exit a loop at any point
- `continue` starts a new iteration immediately
- The `continue` directive helps decrease nesting
- break/continue directives will give us SyntaxError if used with "?" ex: `index > 5 ? break : console.log(index);`
- Label is an identifier with a colon before a loop ex: `outterLoop: for(...`
- Label is the only way for break/continue to escape a nested loop to go to an outter one.
- `for..in` allows to walk over all object property names.
  - **shows** Inherited properties
  - **ignores** symbols and props with `enumerable: false`.

## Switch statement

- Can replace multiple if checks
- The value is checked for a strict equality to ensure predictabilty and avoid unexpected results due to value coercion.
- Code executes until nearest break or end of switch.
- If no case matched the default code is executed (if exists)
- If there is no break than the execution continues with the next case without any checks.
- Any expression can be a switch/case argument
- Several variants of case which share the same code can be grooped.

## Functions

- Functions are main "building blocks" of a program.
- Functions are declarated with function keyword
- Variable declared inside a functino is only visible inside that function.
- Function have full access to the outter variable and can modify it as well.
- Variables declared outside the function are called "global".
- To make the code clean and easy to understend, it's recommended to use mainly local variables and parameters inside the function
- Primitive parameters are copyed so changes not seen outside.
- Parameter is the vvariable listed inside the parenthesis in the function declaration.
- Argument is the value passed to function when its called.
- Functions declared with params and called with args.
- If function called and argument not provided it becomes undefined by default.
- Default value might be passed to parameter on functino declaration ex: `function foo(t = "Hey")`.
- Default value also jumps if parameter exists but, equal to undefined.
- Sometimes makes sence to assign default values for parameters at a later stage after function declaration. ex: `function say(message) {console.log(message ?? "Hello")}`.
- The return directive can be in any place of the function.
- When return reached then function execution stops, and the value is returned to the calling code.
- There can be many occourancies of return in the single function.
- Use return without value causes function to return undefined and exit immediately.
- New line can not be added between return and the value.
- For long return statements we can put opening parentheses on the same line and then rest of the code can be spread among multiple lines till closing parentheses.
- Functions are actions so theri names should be a verb.
- Its widespred practice to start function with a verbal prefix which vaguely describes the action ex: "calcSpeed", "showMessage".
- A function should do exactly what suggested by its name, no more.
- One function - one action.
- Two independent actions usually deserve two functions, even if they are usully called together. (In that case we make 3rd function that calls those two).
- A separate function is not only easier to test and debug - its very existence and great comment.
- Functions can be created even we're not intent to reuse them. They structure the code and make it readable.

## Function expressions

- In JS function is special kind of value.
- Function expression its a syntax that allows to create a function in the middle of any expression.
- Omitting the name is allowed for function expressions.
- A function can be created and immediately called or schaduled for a later execution, not stored anywhere, thus remaining anonimus.
- If we try to print that value we will see function code.
- In node environment the ssame will return `[Function fName]` and you got to call fName.toString() explicitly to get function's code.
- Functions are can be copied to another variables.
- As function expressions ar eused in a statements you should add ";" at the end of that statement.
- Callbacks are function passed as arguments to another function to be "called back" in that function later.
- Anonimus function is one that value wasn't be assigned to any variable.
- Function is a value representing the action.
- Function declaration means that function declared as separate statement
- Function expression is a function created inside an expression or another syntax construct.
- From engine point of view function expressions are created at runtime when the execution reaches it and is usable only from that moment. Function declarations can be called earlier than it is defined.
- At "initialization stage", JS prepares to run the script, it first looks for a global function declarations and creates that functions.
- In "strict mode" Function declaration has block scope visibility.
- Use functino expression to assign the function value to outter scope variable to make it available outside the block.
- Use functino expression when need a conditional declaration or pass the callback argument.

## Arrorw functions

- Dont have:
  - Own `this`.
  - Special `arguments` object.
- Can't be created with `new` keyword.
- If only one argument then parentheses myght be omitted.
- In one-line actions curly braces and return keyword can be omitted.
- So arrow function just took arguments from the left side of => and evaluate and returns righ side expression.
- For multiline expressions and statements curly braces and return have to be added.
- Arrow functions are handy for simple actions, especially for one-liners.

## Javascript specials (recap of learned material)

- Statements are delimited with semicolon even tough via ASI (automatic semicolon injection) line-break is also treated as delimiter.
- Most codestyle gides agree that you should put semicolon after each statement.
- Semicolons are not required after codeblocks {...}.
- "strict mode" should be enabled for modern JS features work.
- Some modern features as classes enable "strict mode" implicitly.
- Variables are dinamic typed, they can store a value of any type.
- The 8 data types: null, undefined, number, bigin, string, boolean, object, symbol.
- The 8 falsy values: 0, -0, 0n, null, undefined, "", NaN, false.
- We use a browser as working environment so basic ui functions are: alert, confirm, prompt.
- JS supports the next operators: arithmetical, assignment, bitwise, conditional, logical, nullish coalescing, comparisons, comma.
- Functions are covered in 3 ways to create a function: declaration, expression, arror.

## Debugginng in Chrome

- Under "sources" tab there is 3 views:
  - File navigator
  - Code editor
  - Debugging pane
- Console can be accessable by pressing esc while in "sources" tab or by clicking on "console" tab.
- All code breakpoints are can be managable in "debugging pane".
- Right click to line number in "code editor" allows to set "conditional breakpoint".
- "debugger pane" allows to:
  - Quickly jump to breakpoint in editor by click
  - Temporary unable breakpoint by unchecking it
  - Remove breakpoint by right click remove click
- We can pause the code by using `debugger` keyword. It will work only if development tools are open.
- Informational dropdowns on "debugging pane":
  - Watch - shows current values for eny expressions
  - Call Stack - shows the nested calls chain
  - Scope - current variables (Global, Local)
- "step into" - goes to async functions code.

## Codding style

- Good code style tends code to be clean and readable.
- Syntax rules:
  - `(a, b)` space between iparams/args.
  - `funcName(...` no space between function name and parentheses.
  - `(a...` no space between parentheses and argument.
  - `...) {...` open curly brace on same line after space.
  - tab = 2 spaces.
  - `for (...` tab space after for/if/while.
  - Semicolon at the end of statement.
  - Empty line between logical blocks.
  - Lines are not very long.
  - `...} else {...` else without line break.
  - `( pow(a, b) )` Spaces around a nested call.
- One-liner if without braces is ok but in very short blocks.
- Long lines of text should be split to multiple lines via backtics.
- Long if should be multilined ex:
  ```js
  if (
    a < 5 &&
    a > 3 &&
    ...
  ) {...
  ```
- Try to avoid deep nestiong. 3 levels max.
- Write code abowe helper functions declarations so you can see first what that code does.
- There is defined stylegides like google, airbnb, Ideomatic.JS, StandartJS.
- Linters like ESLint can check your codestyle and autoformat it.

## Comments

- Should comment this:
  - Overall architecture, high-level view.
  - Function usage.
  - Important solutions, especially when not obvious.
- Rule: "If code so unclear that it requiers a comment, then maybe it should be rewriten instead".
- Sometimes its beneficial to replace code with function.
- "self-descriptive" code is one that itself becomes the comment.
- "why" should leave in comments, "what" in code.
- Again, refactor long code blocks into multiple functions.
- JSDoc comments for functions makes us easy to understand what that function does without looking to its code. Example:
  ```js
  /**
   * Returns x raised to the n-th power.
   *
   * @param {number} x The number to raise.
   * @param {number} n The power, must be a natural number.
   * @return {number} x raised to the n-th power.
   */
  function pow(x, n) {
    ...
  }
  ```

## Testing-mocha

- Instal mocha with `node i -D mocha`.
- Create test suit in name.test.js file.
- Import node:assert by `import assert from "node:assert";`.
- Use `describe` function as top level function.
- Use `it` functions for each test case.
- Pass callbaks to before/after and beforeEach/afterEach in case of need init, or some cleanup routines.
- BDD - Behavior driven development
- BDD flow:
  1. Initial spec is written.
  2. Initial functionality is written.
  3. Testing.
  4. Make code to past test.
  5. Add usecases to spec.
  6. Go to step 3.
  7. Repeat 3-6 until functionality is ready.

## Polyfills and transpilers

- Polyfills and transpilers are tools that making our code to work on older engines that don't understand recent features yet?
- Transpiller like Babel processes source code and replace all modern code constructions using old syntax so it work on outdated engines.
- A polyfill is a script that implements a missing feature (e.g., a new method) so that older engines behave as if they had it — it adds what's absent, at runtime.
- Writing modern or even bloody-adge code is recomendet. Just use transpiler and polyfills to make it works on all engines.

## Objects

### The basics

- Objects are associative arrays with several special features.
- Object can be created with one of two syntaxes:
  - `let o = new Object();`
  - `let o = {};`
- The object consists from properties which are key/value pairs.
- Property value being accassable using the dot notation.
- The value can be of any type.
- To remove the property we can use delete operator:
  - `delete user.dateOfBirth`
- Props can be a multiworded but needs a quotes:
  - {"user name": "CheBurashka"}
- Trailing commas are allowed.
- Multiworded keys can not be accessed via dot notation.
- Square brackets are used to access multiword keys.
- Square brackets allow to obtain property name as result of and expression.
- Square brackets also allows to use so called computed props. Example:
  ```js
  let fruit = await rl.question("what fruit?");
  let user = {
    [fruit]: 5
  };
  ```
- Square brackets more powerfull but more cumbersome that the dot notation 
  so in most cases dots are in use and if you need something more complex, 
  use squarer brackets.
- Property value shorthand allows to use variable for both name and value 
  as: `{name}` to get `{name: nameValue}`.
- Props can be same as keywords unlike variable that can not. Example is ok:
  ```js
  let o = {
    for: 1,
    let: 2,
    return: 3
  };
  ```
- When using square brackets other types implicetly converts to strings so 
  next two are same: `o[2]` and o["2"].
- `__proto__` is a special property that can not be set to a non-object 
  value.
- `in` keyword allows to check if property exists by: `"key" in objName;`.
- `in` is pretty reare operator to find in code as undefined should not be 
  assigned to existent properties explicitly. We use `null` for empty value.
- `for..in` loop allows to wolk through all keys of an object:
  ```js
   for (let key in user) {
    console.log(key); // output key
    console.log(user[key]); // value
   }
  ```
- `Object.getOwnPropertyNames` returns an array of all property names 
  including those with `enumerable: false`.
- Keys are ordered but in the next way:
  - integer keys such as 1 or 2 or "3" are listed in asccending order.
  - non-integer keys are listed in creation order.
- Integer keys are strings that can be converted to-and-from an integer 
  without change.
- Even integer keys are stored as strings so we can use ints, strings, 
  symbols. But under the hood there is only strings and symbols.

### Object references and copying

- Two objects are equal even if they are the same object.
- const objects are mutable but you cann reassign reference to another 
  object to const variable.
- Object.assign(target, source) allows to copy properties from source 
  object to target.
- target = {...target, ...source} creates new object by merging target and 
  source and assignin it back to target variable.
- Only primitive properties are copied by value, object props a refferences 
  by the nature so property copied to another object will refer to the same 
  object as copied object's property.
- structuredClone() creates deep copy of an object. Its mean that copied 
  properties dont share the same references as thous of the source object 
  from which the copy was made.

### Garbage collection

- The main concept of memory management in JavaScript is a reachability.
- There is a base set of inherently reachable values, that can not be 
  deleted for obvious reasons.
  - Current executing function, its local variables and parameters.
  - Other functions on the current chain of the nested calls, their local 
    variables and parameters.
  - Global variables.
  - (some other internal ones as well)
- Thase values are called "roots".
- Any other value considered "reachable" if it reachable from a root by reference or by chain of references.
- "garbage collector" is an internal process in JS that monitors all 
  objects and removes those that become unreachable.
- If object has no incoming references it being garbage-collected.
- Outgoing references don't matter.
- The basic garbage-collector algorithm is called "mark-and-sweep".
- Its marks root and all linked object recoursively. Then all objects 
  except marked ones removed.
- JS engines apply many optimizations to make it run faster and not 
  introduce any delays into the code execution:
  - "Generational collection" - newly created objects often have a shorter 
    lifespan so they are examinated more often.
  - "Incremental collection" - trying to walk all object set at one time 
    will cause visible delays. So, engine splits the whole set of existing 
    objects into multiple parts, then clean that parts one after another.
  - "Idle-time collection" - the garbage collector tries to only while the 
    CPU is idle, to reduce the possible effect on the execution.
- There exist other optimizations and algorithms as different engines 
  implement different tweaks and techniques.

### Object methods, "this"

- Objects usualy are being created to represent an entities of the real 
  world, like user, order and so on.
- The function that is a property of an object is called it's method.
- OOP - is when we write our code using objects to represent entities.
- Method shorthand allows us to omit function keyword in method declaration.
- "this" keyword is used to access object properties by its methods.
- Unlike in other languages "this" keyword might be use in any funcition 
  even if it's not a method of an object.
- "this" inside function is expect to be called in an object context, and 
  will point to that object or undifined (in "strict" mode and window/
  global othervice) in case of calling without object.
- Arrow function have no "this".
- Arrow uses "this" from the "outter" method.

### Constructor functions, new operator

- Constructor function with "new" ooperator allows to create many simmilar 
  objects.
- Constructor functions technically are regular functions. But fullowing 
  two convention tough:
  - Capitalized name.
  - Should be executed only with "new" operator.
- When constructor executes:
  1. New object is being created and assigned to "this".
  2. Function modyfies this, add new properties to it.
  3. The value of this is returnd.
- The main reason of constructors is to implement reusable objects creation 
  code.
- Any function (except arrow as they dont have this) used with "new" will 
  execute algorithm above. The capital first letter is just an agreement.
- Inside the function we can use special property `new.target` to check 
  whatever it was called with or without "new". It's undefined on regular 
  call and refers to the function it was called upon when called as a 
  constructor.
- Cunstructor returns new object without need in "return" statement. But if 
  "return" is used then next rules are applied:
  - With object it retur the object instead of "this".
  - With primitive it ignored and "this" is returned.
- But usually constructors don't use return statement.
- Methods also can be added to a "this" inside a constructor. But for 
  complex objects there is more advanced "classes" syntax.

## Work on weak spots

### Temproral dead zones (TDZ)

- "let" and "const" are hoisted to the top of their scope but not initialized so accessing them before init will throw ReferenceError.
- If function have any let/const declaration for a name, the outer variable of the same name is ignored.
- "var" is hoisted and initialized with undefined so accessing it before declaration will not throw error.
- If placed in conditional statement block then "var" will hoisted as its a function scoped beast and no mater wether block will or will-not be ever entered, result is "var" shadows entire function. "let" is block scoped so it will live only inside that particular block and will not shadow whole outer function.

### Object coercion with "+"

- If "+" has an object operand it converts it to primitive using ToPrimitive(valueOf() -> toString()). For arrays and plain objects valueOf returns the object itself, so toString used producing a string. Then since string is present "+" does string concatination.
- `{}` at the start of the statement is parsed as block.
- `({})` parantheses gives it an object meaning if need at the start of the expression.

## Optional chaining "?."

- Modern feature so may need polyfills for old engines.
- Safe way to access nested object properties.
- If we try to access the property of undefined property we will get TypeError but in case where we dont know if property exists is better to us to get undefined.
- Using conditional operators for this purpose results in long lines of repeatative code and looks ineligant.
- Optional chaining stops the evaluation if value before `?.` is undefined or null and returns undefined.
- Don't overuse optional chaining, it's ok only when something is allowed to not exist aka optional property.
- Variable before ?. must be declared or ReferenceError will be throwen.
- The optional chaining is syntax construct rather that operator.
- Used to call a function that may not exist `o.f?.()`
- It can be used with square brackets to safely read property from an object that may not exist (null or undefined) but declared.
- Cant be used for the left-side assignment.

## Symbol type

- Only string and symbol are allowed to be used as object parameter key. And if its not, it will converted to a string so o[true] will be converted to o["true"].
- Symbol represents a unique identifier.
- `Symbol(description)` is used to create a symbol with symbol name provided in string description argument.
- Symbols are garanteed unique even if created with the same descrioption.
- Symbol can not be implicitly converted to a string.
- Symbol toString should be used for explicit conversion.
- As symbols are unique it allows to use them as "hidden" properties say in a case when you need to add a property to an object that belongs to a third-party code. Example:
  ```js
  const idKey = Symbol("id");
  user[idKey] = getUserId();
  ```
- Symbol can only be used with square brackets for access to object properties.
- To use a symbol in an object literal we need square brackets around it. As we need its value as a key, not its name.
- Symbols are ignored by for..in and Object.keys() as part of "hiding symbolic properties" principle.
- But Object.assign() copies both string and symbolic properties.
- Symobls inside a registry are called "global symbols". They can be used application-wide, accessable everyware in the code. Example:
  ```js
  let id = Symbol.for("id"); // created if not exists
  let idAgain = Symbol.for("id"); // exists so just returned
  id === idAgain; // results in true as the same symbol
  ```
- `Symbol.keyFor(id)` is used to get a global symbol name by symbol. Works only with global symbols.
- System symbols used by JS internaly and allows to fine-tune various aspects of our code. Some of them are:
  - Symbol.hasInstance
  - Symbol.isConcatSpreadable
  - Symbol.iterator
  - Symbol.toPrimitive
  - ...and so on.

## Object to primitive conversion

- In JS operators can not be redefined so when applyed to the objects those being converted to primitives and then operator does it's job on primitives.
- In conversion of objects any even empty object is always true but also object can be converted to numeric or string value.
- The numeric conversion happens when we apply any mathematical operation to them.
- Conversion to a string happens when we output the object with console.log() and in simmilar context.
- We can redefine numeric and string conversion methods of an object.
- There are 3 variants of type conversion, that happen in various situations. They are called "hints".
- "string" hint - used when we doing an operation on an object that expects a string, like alert() or console.log().
- "number" hint - for object-to-number conversion, like when we doing math.
- "default" hint - used in rare cases when the operator is "not sure" what type to expect. For example binary plus can work with strings and numbers so it uses the "default" hint to convert it. Also if compared using == with a string, number, or symbol, it's also unclear which conversion should be done, so "default" hint is in use.
- < and > operators are working with both strings and numbers but for historical riasons use "number".
- To do the conversion JS tries to find and call three object methods:
  1. `obj[Symbol.toPrimitive](hint)` - the method with the symbolic key, if that method exists.
  2. If hint is "string" then obj.toString() or obj.valueOf() whatever exists.
  3. If hint is "number" or "defualt" then obj.valueOf() or obj.toString() if object returned by valueOf or it not exists.
- The logic is next. If object got defined `obj[Symbol.toPrimitive](hint)` method then its will be used for conversion, if not than depending on hint toString() or valueOf() being called first and if the first of functions returns object then second will be called as a last chance.
- By default a plain object has following toString and valueOf methods:
  - toString returns string "[object Object]".
  - valueOf returns object itself.
- In fact both valueOf and toString can return any primitive value its just mandatory that it should not be an objecct or function just being ignored.
- If one of operator arguments is object then it first converts to a primitive and then that primitive converted to needed type according to operator.
- In fact is often enough to implement only obj.toString as a "catch-all" method for string conversion.

## Methods of primitives

- Primitives are still primitive. A single value as desired.
- JS allows to access methods and properties on strings, numbers, booleans and symbols.
- In order that to work, a special "object wrapper" that provides the extra functionality is created, and then is destroyed.
- Object wrappers are different for each primitive type as String, Number, BigInt, Boolean and Symbol. Thus provide a different sets of methods.
- JS engine is highly optimizes process of use object wrappers.
- Cunstructors are for internal use only as things myght go crazy in several places. Example:
  ```js
  // will be true as objects are always truthy.
  if (new Number(0)) {...
  ```
- In other hand using that same functions without "new" is totally fine and useful thing. They converting value to a coresponding type: to string, boolean or number primitives.
- null and undefined have no methods as they are "the most primitive".

## Numbers

- Regular numbers in JS stored in 64bit double precession floating point format. And got safe range ±((2 in pow 53) - 1).
- BigInt are integers of arbitary length.
- `12e5` syntax is used to not type many zeroes.
- "e" multiplies number by 1 with given zeroes count.
- `1234e-5` -> 0.01234 in other words "e" with negative numbermeans devison by 1 with the given zeroes count.
- Hexodemical number are used to represent colors, encode characters and other things. So there exist a short way to write them, using "0x" prefix. Example `0xff` -> 255.
- Binary and octal systems are also supported and prefixed with "0b" and "0o" accordingly.
- There is only 3 numeral systems with such support.
- Method toString(base) returns a string representation of num in the numberal system with the given base (2-36).
- Two dots `123..toString(2)` are used to call method directly on decimal number. But `(123).toString(2)` will also work and looks more normal.
- Rounding is one of the most used operations while working with numbers.
  - Mat.floor rounds down 3.8 -> 3; -2.1 -> -3;.
  - Mat.ceil rounds up 2.1 -> 3; -1.9 -> 1;.
  - Math.round rounds to nearest integer 2.1 -> 2; 2.5 -> 3;.
  - Math.trunc removes anything after decimal point 2.3 -> 2;.
- num.toFixed(2) is used to round the number to n digits after the decimal point. Returns string representation of number.
- Sometimes toFixed does unexpected rounding. For example:
  `(6.35).toFixed(1)` will produce 6.3 even tough 3.4 is expected. So use of `Math.round(6.35 * 10) / 10` will give us correct result.
- 64 bits for number so 52 for digits, 11 for decimal point position, 1 for sign.
- If nomer so huge that it oferflows the 64bit storage it becomt special numeric value which is Infinity.
- Loss of precession is happens quite often even though its not that obwious.
  - Numbers are stored in memory in binary form so decimal fractions like 0.1 stored as unending fractions in their binary form.
  - In decimal numeral system devision by 10 is easily represantable as 0.1 but say 1/3 becomes an endless fraction 0.3333(3). Same with binary system, the division by powers of 2 is guarrantied to work but 1/10 becomes an endless binary fraction.
  - IEEE-754 solves this by rounding to the nearest possible number. Thase rounding rules normally dont allow us to see that "tiny precession loss", but it exists.
  - And when we sum two numbers, their precession losses add up. That is why `0.1 + 0.2 == 0.3` results in false.
  - Conclusion: evade equality checks on with decimal fractions.
- isNaN functin converts its argument to a number and returns false if it is a vald number.
- Number.isNaN does the same but without implicit coercion so all arguments that are not of Number type will result in false. In other words it returns true only for exact NaN argument.
- isFinite function returns true only if its argument after conversion is not Infinity, -Infinity or NaN. It's also used to check a string if it representing a normal number.
- Number.isFinite and Number.isNaN are the same but without implicit conversino and even though it gives more predictable results in practice plain isNaN and isInfinity are used more often as they are shorter to write.
- functions parseInt and parseFloat are allow to parse strings which contains the number int or float trailing with other characters. So ToNumber will return NaN on String like "123px" but parseInt will result in 123. Second optional radix param may be added to parce hex, bool, or octal numbers.
- Math.random() returns random float from 0 to 1 exclusively.
  - To get int random in range:
    `Math.floor(Math.rand() * (max - min + 1) + min)`
- Math.max and Math.min returns biggest and smallest from the list of arguments.
- Math.pow returns n raised to a given power.

## Strings

- Internal format of strings in JS is utf-16, and not tied to the page encoding.
- Backticks allows the interpolation and multiple lines.
- Special chars still in use are: "\n", "\t".
- str.length is a special property.
- str.at(pos) allows to acces a char at particular position. It also allows negative values so it returns char at post start from the end.
- str[pos] does not allow negative chars and will return undefined.
- Strings are immutable you can only create a whole new string.
- str.toLowerCase, str.toUpperCase are return new string or single character with modified case.
- str.indexOf allows to search for substring starting from pos. `str.indexOf("fox", 4)`.
- str.lastIndexOf does the same in reverse order starting from the end of the string.
- str.includes, str.startsWith and str.endsWith are return a boolean in case of success.
- slice, substring, substr are return substring but in fact substr is not recommended for use. substring and slice both can do the job but slice bit more flexible as it allows negative indexes and in case with substring starting index will be smaller than ending they are just will be swapped and slice will return empty result. Also sabstr takes substring length as second param and not ending index.
- `str.slice` negative allowed (count from the end), `start > end` -> empty result.
- `str.substring` consider negative arguments as 0.
- str.codePointAt returns utf int code of the character.
- str.fromCodePoint returns character representing the provided code. The code can be in hex as `0xff`.
- str.localeCompare allows to compare strings taking the locale to an account returns -1, 0 or 1 if string on which call was performed is less, equal or bigger that compared string.

## Arrays

- Array is a data structure used to store ordered collections.
- Declared with two syntaxes: `new Array()`, `[]`.
- Square brackets syntax is the most used.
- Elements are numberred and can be obtained by that number.
- Elements can be replaced.
- Elements can be added to an array.
- If added with gap then gap filled with empty elements.
- arr.length prop stores the size of array.
- Array can store an elements of any type.
- Supports "trailing comma".
- arr.at allows negative indexes to get items from the end.
- Queue (FIFO) behavior achivable via push/shift methods.
- Stack (LIFO) behavior achivable via push/pop methods.
- arr.push - adds an element to the end (last).
- arr.pop - takes a last element.
- arr.unshift - adds an element to the beginning (first).
- arr.shift - takes a first element.
- push/pop are fast while shift/unshift are slow.
- Still are objects thus copied by reference.
- Engine tries to keep an elements in contiguous memory area.
- Engine optimizes arrays to make them work fast.
- Use of arbitary keys tends engine to turn off optimizations.
- for..of allows to iterate through the elements.
- for..in is for generic objects x10-100 slower for arrays.
- for..in is not recomended to use with arrays.
- arr.length is writable and affects the real arr size.
- `arr.length = 0` is a simplest way to clear an array.
- `new Array(n)` creates an arr of n length.
- "two dimensionals" arrays are arrays of arrays or matrices.
- arr.toString returns string with comma seporated items.
- Don't use == operator as arrays are obects.
- Use JSON.stringify for equality check of plain data arrays.

## Array methods

- Add and remove methods: push/pop and unshift/shift.
- arr.spice allows to insert, remove and replace elements.
- `delete arr[pos]` dont shifts unaffected elements.
- `arr.spice(start, count, item1, ..., itmeN)`:
  - `start` index (negative indexes are allowed).
  - `count` of elements to remove.
  - `item1, ..., itemN` items to insert.
  - returns array of deleted items.
- `arr.slice([start], [end])` allows returns subarray.
  - creates shallow copy of array if no arguments.
  - `start` index (negative indexes are allowed).
  - `end` index (if omitted then "till the end").
- `arr.concat(v1, ..., vN)` returns result of concat.
  - args are arrays and/or values.
  - performs shallow copy.
- To make an object a valid `concat` argument.
  - add number-indexed parameters as `0: "value"`.
  - set length equal to number of number-indexed params.
  - add `[Symbol.isConcatSpreadable]: true`
- `arr.forEach` runs callback on each element.
  - callback params are `(item, [index], [array]) => ...`.
  - if callback returns anything it's ignored.
  - doesn't return any value.
- `indexOf/lastIndexOf/includes` are show if element is in array.
  - args are `(needle, [startIndex])`.
  - all three are use === strict equality check.
  - `indexOf/lastIndexOf` are return -1 on NaN.
  - `includes` handles NaN correctly.
  - `includes` returns true/false.
  - `indexOf/lastIndexOf` are return index on success and -1 on fail.
  - `indexOf/lastIndexOf` are return -1 on NaN.

- `find/findIndex/findLastIndex` are perform search with a callback.
  - calback params are `(item, [index], [array]) => ...`.
  - if callback returns true stops search and return element or index.
  - `find` returns undefined on fail.
  - `findIndex/findLastIndex` returns -1 on fail.
- `filter` returns an arrya of all matching elements.
- `map` runs callback on each element and returns an array with results.
- `sort` sorts an array (array itself is modified).
  - elements are compared as strings by default.
  - callback params `(a, b) => ...`.
  - returns 1 if `a > b`, 0 if `a == b` and -1 if `a < b`.
  - don't forget the localeCompare for multilang strings.
- `reverse` reverses an order of an elements in array.
- `split(delim)` splits a string to an array.
- `join(glue)` glues the array to a string.
- `reduce(callback, initValue)` reduces an array to a single value.
  `initValue` is being used as starting value of accumulator.
  It also will prevent from error in case of empty array.
  - callback params `(accumulator, [el], [index], [array])`.
- `Array.isArray` returns true/false.
- `find/filter/map` `thisArg` allows to use an object method as a collback.

## Iterables

- Iterable objects are generalization of array.
- Concept that allows us to use any object in `for..of` loop.
- Many built-in objects as strings are iterables.
- Iterables must implement a method `Symbol.iterator`.
- This method must return an object with `next` method.
- `next` returns `{done: bool, value: any}`.
- Infinite iterators are also possible.
- Spread operator `[...iterable]` needs an iterable.
- `Array.from` allows to make an array from an itarable or array-like.
- `Array.from` takes optional `mapFn` mapping function, and `thisArg`.
- Object with indexed properties and length are array-like.

## Map and Set

### Map

- Objects are storing keyed collections.
- Arrays are storing ordered collections.
- Map is a keyed collection of data but allows keys of any type.
- Map methods are:
  - `new Map()`.
  - `map.set(key, value)`.
  - `map.get(key)`.
  - `map.has(key)`.
  - `map.delete(key)`.
  - `map.clear(key)`.
  - `map.size`.
- Unlike in objects keys of map are not converted to a string.
- Syntax `map[key]` returns object properties of a map, not values.
- Unlike with objects map stores its entries internaly.
- Map can use objects as a keys.
- Map uses `===` for key comparison.
- `NaN` is considered equal to `NaN` in map so can be used as a key.
- `map.set` returns map itself so can be chained as `map.set(k, v).set(...`.
- Iteration over Map is supported by: `keys`, `values`, `entries`.
- `map.entries` iterator returns [key, value] for entries.
- Map preserves insertion order.
- Map can be initialized with array of entries `new Map([[key, value], ...])`.
- Object to map is supported by `new Map(Object.entries(obj))`.
- `Object.fromEntries` allows to create an object from `map.entries()`.
- Entries format is `[[key, value], ...]` array of key/value pairs.
- `Object.fromEntries` also support just map object as an argument.

### Set

- Set is a collection where each value may accour only once.
- Methods:
  - `new Set([iterable])`.
  - `set.add(value)`.
  - `set.delete(value)`.
  - `set.has(value)`.
  - `set.clear()`.
  - `set.size`.
- Set is much better optimized for uniqueness check.
- For compatibillity with Map forEach callback passes 3 argumets.
  - `set.forEach((v, vAgain, set) => {...})`.
- Set supports methods in compatibillity with Map:
  - `set.values()` returns array of values.
  - `set.keys()` returns same as `set.values()`.
  - `set.entries()` returns `[value, value]` entries (not `[key, value]`).

### WeakMap

- As an objec is array entry or map key its not being garbage-collected.
- Until array or map with that object exists it will existss too.
- WeakMap is different, its not prevent its keys to be g-collected.
- Only objects allowed as keys for WeakMap.
- WeakMap does not have methods like `keys, values, entries`.
- Only: `wmap.set`, `wmap.get`, `wmap.delete`, `wmap.has`.
- If key object has lost all other references, then its to be garbage
  -collected. But technically it's not exactly specified when the cleanup
  heppens. So technically the current element count of a WeakMap is not
  known.
- After key object is garbage-collected its value is automatically removed.
- The main aria of application of WeakMap is "additional data storage".
  If we working with the object that belongs to another code, maybe even
  third-party library, and would like to store some data associated with
  it, that should only exist while the object is alive.
  We put the data to HashMap with that object key, and, when that object
  is garbage-collected, that data will automatically disapear as well.
- Caching is another usecase for WeakMap as in order to provide the cache
  for function so it wount need to calculate result each time the
  argument is the same as already been calculated. The object after its
  not used by the script is still presents in the memory and to avoid it
  we use WeakMap so that cache entry becomes vanished on the next
  garbage-collection and not ocupied the memory.

### WeakSet

- Same as set but takes only objects.
- An object exists in set while its reachable from someware else.
- Supports `add`, `has`, `delete` but not `keys()`, `size` and iterations.

### WeakMap and WeakSet conclusion

- Most notable limitation is absence of iterators.
- And the inabillity of get all current content.
- Does not support `clear` operation.
- Philosophy: "trade visibility for automatic memory management".

## Object.keys, values, entries

- It's a common agreement that if you create a data structure
  of your own than should implement supported by Array, Map, Set
  methods:
  - `struct.keys()`.
  - `struct.values()`.
  - `struct.entries()`.
- For plain objects, the following methods are awailable:
  - `Object.keys(obj)` r: array of ennumirable keys.
  - `Object.values(obj)` r: array of ennumirable keyed values.
  - `Object.entries(obj)` r: array of own ennumirable keyed
    `[key: string, value]` pairs.
- Differences of Map and Object:
  - Ways to call are `Object.keys(obj)` vs `map.keys()`.
  - Object returns array, Map returns iterable.
- Object.keys/values/entries methods are ignore properties
  that use Symbol(...) as keys.
- If need symbolic keys, use `Object.getOwnPropertySymbol`
  or `Reflect.ownKeys(obj)` that returns all keys.
- Objects lack many methods that exist for arrays.
  Use `Object.entries` -> manipulation -> `Object.fromEntries`.
  It allows to use array methods then turn it back to an object.
-

## Destructuring assignment

- Two main data structures used in JS are Object and Array.
- Objects allow to create single complex entity that stores
  data items by key.
- Arrays allow us to gather data items into an ordered list.
- Destructuring assignment allows us to unpack objects or
  arrays into a bunch of variables, as sometimes that's more
  convinient.
- Also works with complex functions that have a lot of parameters
  and defaults.

### Array destructuring:

- Array is not modified.
  `let [firstName, surname] = "John Smith".split(" ");`.
- Skip elements via comma:
  `let [name, , surname] = "Jay skip Smith".split(" ")`.
- Works with any iterable on the right side:
  `let [a, b, c] = "abc"`.
- Assign to anything on the left side:
  `[user.name, user.age] = "Jack 34".split(" ")`.
- Loopinng with entries:
  `for (let [key, value] of map) {...`.
- Swap variables trick:
  ```JS
  let admin = "Kevin";
  let guest = "Patrik";
  [guest, admin] = [admin, guest];
  ```
- Rest items:
  `let [name, age, ...rest] = user;`.
- Replace missing values with default:
  `let [name = "guest", age = "n/a"] = []`.
- Defaults are may be expressions evaluated only if
  no value provided.
  `[name = prompt("name")] = user`.

### Object destructuring:

- Works almost the same way as with arrays
  but needs an object-like pattern:
  `{name, age} = {name: "John", age: 32}`.
- Change variable name using semicolon.
  Pattern “what : goes where”:
  `{name: userName, age: userAge} = user`.
- Default values are work the same way as with arrays.
  `{name: userName = "Unknnown"} = user`.
- Rest handling same as with arrays.
- For use with existing variables use parentheses as without
  them engine considers {} without let as a code block
  and error will be thrown.
  ```JS
  let name, age;
  ({name, age} = user);
  ```
- Nested desctructuring allows to extruct deeper portions.
  - Note that there are no variables for `size` and `tiems` as,
    we take their content instead.j

  ```JS
  let {
    size: {
      width,
      height
    },
    items: [item1, item2],
    title = "Menu"
  } = options;
  ```

- Often used as smart function parameters.
  ```JS
  function({
    incomingProperty: varName = defaultValue
    ...
  })
  ```
- Calling such function without an argument will give an error.
- We can fix it by making {} the default value for the whole
  object of parameters.
  `function({name: n = "Anonymous", age: a = -1} = {}) {...`

## Date and Time

- Date is a build-in object that stores date, time and
  provides methods for date/time management.
- For example its used to store creation/modification times,
  mesure times or just print out current time.
- `new Date()` - without arguments creates current date and time.
- `new Date(milliseconds)` - creates date-time equal to number of
  `milliseconds` passed from 1 Jan 1970.
- A number representing a `milliseconds` is called a "timestamp".
- Dates before 1 Jan 1970 have a negative timestamps.
- If there is a single argument and it's a string, then it's
  parsed automatically. The algorithm is the same as `Date.parse`
  uses.
- `new Date(year, month, date, hours, minutes, seconds, milliseconds)`
  Creates the date with the given components in a local timezone.
  Only first two arguments are obligatory.
  - `year` 4 digits representing year. Could be 2 digits, in that
    case it representing 19xx but its not recommended.
  - `month` count starts with 0 (Jan) to 11 (Dec).
  - `date` the day of month, if absent then 1 assumed.
  - If `hours/minutes/seconds/miliseconds` is absent, they are
    assumed to be equal 0.

### Access date components with methods:

- `date.getFullYear()` r: 4 digits.
- `date.getMonth()` r: number 0 to 11.
- `date.getDate()` r: number 1 to 31 (the day of the month).
- `date.getDay()` r: number 0 (Sun) to 6 (Sat) (day of week).
- `date.getHours/Minutes/Seconds/Miliseconds` r: number.
- There is `date.getYear()` but you should never use it as it's
  returns 2 digits for year sometimes and its deprecated.
- All methods above return components relative to local timezone.
  to get their UTC counterparts use "UTC" prefix like:
  - `date.getUTCHours()` or `date.getUTCFullYear()`.
- `date.getTime()` r: timestamp from 1 Jan 1970 UTC+0.
- `date.getTimezoneOffset()` r: diff in minutes between UTC and
  local (-180 for UTC+3 or 60 for UTC-1).
  Its inverted value so for UTC+4 we got -240 as js calculates
  UTC from local time (local - offset = utc) and not like its
  done usually (utc + offset = local)

### Setting date components

- `setFullYear(year, [month], [date])`
- `setMonth(month, [date])`
- `setDate(date)` min day is 1 so if 0 is arg than last day of previous
  month is assumed.
- `setHours(hour, [min], [sec], [ms])`
- `setMinutes(min, [sec], [ms])`
- `setSeconds(sec, [ms])`
- `setMilliseconds(ms)`
- The "UTC" prefix works also with all above methods.
- `setTime(milliseconds)` sets the whole date by milliseconds
  since 01.01.1970 UTC.

### Date to number, date diff

- When Date object is converted to number, it becomes the timstamp
  same as `date.getTime()`.
  `console.log(+date)` will show number of milliseconds.
- The important sideffect: dates can be subtracted, the result
  is their difference in melliseconds.
  It can be used for time mesurements:
  ```JS
  let start = new Date();
  // Loop here
  let end = new Date();
  console.log(`Loop tooks: ${end - start}ms to run`);
  ```
- `Date.now()` returns current timestamp without creating an object.
  It is semanticaly equivalent of `new Date().getTime()`, but it
  doesn't create an intermidient Date object. So it runs faster and
  doesn't put pressure on garbage-collection.
- Benchmarking rules:
  - For reliable benchmarking, the whole pack of benchmarks should be
    rerun multimple times.
  - Modern engines start applying optimizations only to "hot code",
    that executes many times. We may want to add a heat-up run prior
    to the main loop.
  - Be careful doing microbenchmarking. Modern engines do a many
    optimizations. They may tweak results of "artifitial" tests
    compared to "normal usage". So if you seriously want to understand
    performance, then please study how JS engine works.

### Date.parse from a string

- `Date.parse(isoString)` can read a date from a string and returns timestamp.
- `isoString` format should be `YYYY-MM-DDTHH:mm:ss.sssZ`
  - `YYY-MM-DD` the date (year, month and day).
  - `T` is used as the delimiter.
  - `HH:mm:ss.sss` is the time.
  - `Z` is optional and is for timezone in format `±hh:mm`.
    Single `Z` would mean a UTC+0.

### Date to string methods

- `toISOString` - date in the date time string format based on
  iso 8601.
  - "2026-10-17T06:26:15.820Z"
- `toString` - date interpreted in a local timezone.
  - "Sat Oct 17 2026 10:26:15 GMT+0400 (Gulf Standard Time)"
- `toUTCString` - given date using the UTC time zone.
  - "Sat, 17 Oct 2026 06:26:15 GMT"
- `toLocaleString` - language-sensitive representation of this
  date in the local timezone. Formatting is depending on locale
  convention.
  - "10/17/2026, 10:26:15 AM" - for US
  - "17.10.2026, 12:00:00" - for DE
- `toLocaleDateString`
  - "10/17/2026"
- `toLocaleTimeString`
  - "10:26:15 AM"

### Extras

- Strings vs. Numbers Behavior:
  - `new Date("2026-01-01")` gives you UTC.
  - `new Date("2026-01-01T14:35")` gives you local.
  - `new Date(2026, 0, 1)` gives you Local Time.
  - `new Date(Date.UTC(2026, 0, 1))` gives you UTC Time.
- isoString term refers to the only format that JS specifies to be
  universally supported: The "date time string format", a
  simplification of `ISO-8601` calendar date extended format.
- `ISO-8601` which is: `YYYY-MM-DDTHH:mm:ss.sssZ`
- **UTC vs local** - Only store/transmit `UTC`, convert to
  local only at display.
- `new Date("2000-01-01")` parse UTC midnight,
  but `new Date("2000-01-01T00:00:00")` parse as local.
- **Timezone Concept** - timestamp is absolute, "date" is not.
  Server in `UTC`, browser in user's local zone.
- Store past events in `UTC` 
- Store scheduling in local plus timezone

## JSON methods, toJSON
- JSON (JS Object Notation) is a general format to represent
  values and objects.
- JSON supports: 
  - plain-objects
  - arrays
  - strings
  - numbers
  - bollean
  - null
- `JSON.stringify` to convert objects into json.
- `JSON.parse` to convert json back into an object.
- *serialized* or *json-encoded* or *stringified*, all are names
  for resulting json string.
- Double quotes are used for *serialized* object string values
  and property names.
- JSON is a data-only specification so next properties are 
  ignored:
  - methods
  - symbols
  - properties with undefined value
- Nested objects are supported and converted automatically.
- Throws and error on circular refferences. 
- `replacer` is an optional parameter of `JSON.stringify`.
  - It is rather array of allowed property names or 
    callback function which takes key and value as its
    parameters. 
  - In case with nested objects or arrays the nested property
    names should be included to `replacer` array in order to
    not get ignored.
  - Callback function should return `replacer` value or
    undefined if property to be skipped.
  - Replacer goes recoursively and walks each nested object.
- `space` argument tells that object should produce formatted
  multiine output with num of spaces it provided.
- `obj.toJSON` if provided is called by `JSON.stringify` 
  and returns a value to be *serialized*.
- `JSON.parse` converts json encoded string to an object.
- `reviver` is an optional param of `JSON.parse` which
  is callback function to be called for each `(key, value)`
  pair and can transform the value.
- Adding comments to json makes it invalid.

## Recursion and stack
- *Recursion* - situation when function calls itself
  in order to solve the task.
- *Recursion branches* - recoursive functions split
  execution in two so called *recursion branches*.
- *Base of recusion* - a branch that produces immidiate
  result.
- *Recursive step* - transforms the task into the simpler 
  action and simpler call of the same task.
- *Recursion depth* - max number of nested calls.
  We can rely on 10K max depth as its limmited by engines.
- *Execution context* - internal data structure that holds
  details about execution of a function:
  - Where the control flow is now.
  - The current variables.
  - The value of `this`.
  - (few other internal details).
- One function call has exactly one *execution context*
  associated with it.
- When function makes a nested call, the fallowing happens:
  - The current function is paused.
  - Its *execution context* stored in a special data structure
    called *execution context stack*.
  - Nested call executes.
  - After it ends, the old *execution context* is retreived
    from the stack, and the outer function is resumed from
    where it stopped.
  - When function is finishes it's *execution context* is 
    removed from the stack. And previous one (context)
    is restored off the top of the stack.
- The loop-based algorithm is more memory-saving.
- Any recursion can be rewrited as a loop. The
  loop variant ussually can be made more effective.
- Sometimes the rewrite is non-trivial, and optimization
  may be unnendeed and totaly not worth the efforts.
- *Recursive structure* - the structure that replicates
  itself in parts.
- *Linked list* - linear collection of elements whose
  order is not given by their phisical placement in memory.
  Instead, each element points to the next.
  - Recoursively defined as an object with: `value` and `next`.
  - It can be easily split into multiple parts and later
    joined back.
  - The main drawback is that we can not easily access elemnt
    by its number, but need to start from its first element.

## Rest parameters and spread syntax
- A function can be called with any number of arguments,
  no matter how it's defined.
- The rest of parameters can be included in function
  definition by using three dots `...` followed by the name
  of the array that will contain them.
- The rest parameters must be at the end. Or error.
- Special array-like object `arguments` contains all 
  arguments by their index. But it is old way used before
  rest parameters. It is array-like but still is not an array
  so it don't have array methods and is not iterable. Also
  it stores all but not the rest of arguments.
- Arrow functions don't have special `arguments` object.
- Spread syntax allows to extract values of an itarable 
  variable by `...args`.
- All iterables can used in a spread syntax.
- Spread syntax works only with iterables.
- `Array.form` supports array-like and iterables.
- Merge of two arrays can be done via `[...arr1, ...arr2]`.
- When see `...` in the code it's ether rest parameters
  or spread syntax.
- Rest parameters are used to create functions that accept
  any number of arguments.
- The spread syntax is used to pass an array to functions
  that normally require a list of many arguments.

## Variable environment, closure
- What happen if an outer variable used by the function
  change since function is created?
- Will the function that passed as an argument still
  get access to outer variables at new place?
- If a variable is declared inside a code block, it's
  only visible inside that block.
- A function is called "nested" when it is created 
  inside another function.
- Nested function can be returned as property of a
  new object or as result by itself.
- It still has access to the same outer variables.
- In JS, every running function, code block, and 
  the script as a whole have an internal (hidden)
  associated object known as the *Lexical Environment*.
  - *Environment record* - an object that stores all 
    local variables as its properties.
  - A reference to the *outer lexical environment*,
    the one associated with the outer code.
- A variable is just a property of the special
  internal object, *Environment Record*. To get or
  change a variable means to get or change a property
  of that object.
- In a simple code without any functions there is only
  one so-called *global lexical environment*.
- When the scrip starts, the *lexical environment* is 
  pre-populated with all declared variables.
- Initially they are (variables) in "Uninitialized"
  state, it means that the engine knows about the
  variable, but it can not be referenced until it 
  declared with `let` or `const` keyword.
- After definition (with no assignment) its value
  is `undefined`.
- A variable is a property of a special internal object,
  associated with the currently executing block/function/script.
- *Lexical environment* is a specification object: it only
  exists "theoretically" in the JS spec to describe how things
  work.
- A function is also a value, like a variable.
- Diff that a function declaration is instantly full initialized.
- Thats why we able to use declared function even before the
  decloartion itself.
- And that is why we can not use function that been declared as 
  function expression, before it being assigned to a variable.
- When the function runs, at the beginning of the call, a new 
  *lexical environment* is created automatically to store local
  variables and parameters of the call.
- When code wants to access a variable - the inner *lexical environment*
  is searched first, then the outer one, and so on until the
  global one.
- New *lexical environment* is being created at each new 
  function call to store variables for this run.
- All functions remember a *lexical environment* in which
  they were made. 
- A variable is updated in a *lexical environment* where
  it lives.
- *Closure* - is a function that remember its outer variables
  and can access them.
- In JS all functions are *closures* except ones created with 
  `new Function`.
- When asked "whats closure" during an interview, valid answer
  would be a difinition of the closure and explonation that 
  all functions in JS are *closures*, and maby few words
  about thechnical details on how *lexical environment* works.
- Usually *lexical environment* being removed from the memory
  after function call finishes.
- However, if there is a nested function that is still reachable
  after the end of a function, than it has an `[[Environments]]`
  property that references the *lexical environment*.
- A Lexical environment object dies when it becomes unreachable.
  In other words, it exists only while there's at least one 
  nested function referencing it.
- In practice JS engines try to optimize that. They analize the
  variable usage and if its obvious from the code that an outer
  variable is not used - it is removed.
- An important side effect in V8 (chrome, Edge, Opera) is that
  such variable will become unavailable in debugging.

## The old var
- `var` is almost similar to `let` and in most times
  we can replace `let` with `var` or vice-versa.
- Variables dicalred with `var` are visible through
  blocks.
- If code block inside a function then, `var` becomes a 
  function-level variable.
- With `var`, we can redelcare variable any number of times.
- `var` declarations are hoisted but assignments are not.
- Even `var` declared in a block that will never runs
  is hoisted to the function level.
- *IIFE* - Immidietly Invoked Function Expression

## Global object
- *global object* provides built-in variables and functions that 
  are available anyware.
- In browser it named `window` in a node `global`. 
- `globalThis` was recently added to a language as a standartized
  name for a global object. But more often it's used as `window`
  or `global`.
- In browser, global function and variables declared with `var`
  become the property of the global object.
- Please don't rely on that. Modren scripts use JS modules
  where such things doesn't happen.
- If the variable is so important that you'd like to make it
  available globally, write it directly as a property.
- There should be as few global variables as possible.
- The code design where a function gets input variables and 
  produces certain outcome is clearer, less pron to errors and
  easier to test than if it uses outer or global variables.
- Global object is also used to test if a browser is an old:
  `window.Promise` is undefined in a very old ones.
- To make our code easier to understand, we should access
  propperties of the global object directly, as `window.x`.

## Function object, NFE
- Functions are still objects.
- Good way to imaging function as a callable "action object".
- Function's name is accessable as the `name` property.
- Name corection logic is smart and it assigns a correct
  name to a function even if it's created without one.
- It also works if the assignment is done via default value.
- In the specification, this feature is called "contextual
  assignment".
- In case when there is no way to figure out the right name,
  the name property is empty.
- The `length` property returns number of function parameters.
- The `length` property ignores parameters with default value.
- `length` poperty is sometimes used for introspection in
  functions that operate on other functions.
- We can also add custom properties. For example we can add
  a custom `counter` property to a function to count how
  many times it's been called:
  ```JS
  function myFunc() {
    // do some work
    myFunc.counter++;
  }
  myFunc.counter = 0;
  ```
- *NFE* - Named Function Expression is a term for a 
  function expression that have a name.
  - Allows recurseive calls.
  - This name is not vissible outside of the function.
- Sometimes, when we need a reliable internal name, it's
  the reason to rewrite the function declaration to 
  *NFE* form.

## The "new Function" syntax
- Allows to create a function from string.
  `new Function(a, b, "console.log(a + b)")`
- Use cases:
  - Receive code from the server.
  - Dynamically compile a function from a template, in complex
    web applications.
- It's *outer lexical evironmet* is boound to the *global object*.
- Due to minifieres optimizations that replace variable names with
  shorter ones, its impossible to trust the names in dynamically
  generated function so all environment data sould be provided to 
  it through the parameters.

## Scheduling: setTimeout and setInterval
- `setTimeout` - allows us to run the function once, after the
  interval of time.
- `setInterval` - run function repeatedly, starting after the
  interval of time, then repeating continiously at that interval.
- Two above functions are not in JS specification but, implemented
  in all environments like (browser or node).
- A call to `setTimeout` returns a "timer identifire" that we 
  can use to cancel the execution via `clearTimeout`.
- `setInterval` works in a similar way as `setTimout` and in 
  order to stop it we need pass its id to `clearInterval`.
- Nested `setTimout` is more flexible than `setInterval`. As we
  can change interval time on each run for example: 
  ```JS
  let interval = 1000;
  let timerId = setTimeout(function request() {
    // perform task
    if (needMore) {
      timerId = setTimeout(request, interval * 2);
    }
  }, interval);
  ```
- `setInterval` delay is "ticking" since callback just started 
  and so may be be expire even before the execution of a task
  is done. But, with `setTimeout` the picture is different as
  next timeout is schaduled at the end of function execution,
  so its lead to more realistic flow.
- When you don't need a schaduled function anymore, it's
  better cancel it, even if it very small.
- *zero-delay timout* - allows to execute a task right after
  the current script. `setTimeout(task, 0)`. It puts the
  call into a calendar after 0ms, but calendar is being checked 
  only after current script is complete.
- Zero-delay in fact is not zero in browsers.
  In browser after five nested timers, the interval is forced
  to be at least 4ms. 

## Decorators and forwarding, call/apply
- *decorator* - is a special function that takes another function
  and alters its behavior.
- Benifits of *decorator*:
  - Reusability (DRY).
  - Extends without modification (open/close).
  - Can be combined (dependency inversion).
- `Function.prototype.call(context, arg1, arg2, ...)` - calls function
  with given `this` value and arguments provided individually.
- `func.call(context, arg1, arg2, ...)` vs `func.apply(context, args)`
  so, the diff is that `apply` takes single `args` array instead of 
  any number of args in call.
- `func.apply` works bit faster compared with `func.call`.
- *method borrowing* refers to the way that allows to use a method from
  one object on another object that doesn't have that method.
  Example: 
    - Array's `join` method is not available in array-like objects like
      `arguments`, as it is iterable only. But, we can "borrow" that
      method from an empty array via `[].join.call(arguments)`.
- If a decorated function had any properties on it, then the decorated
  one will not provide them.
- *debounce* - runs the function once after the "cooldown" pereeod.
  Good for processing the final result.
- *throttle* - runs it not more often than given ms time. Good for
  regular updates that shouldn't be very often.

## Function binding
- **Problem:** In case we don't need to aur callback lose it's `this` we
  can provide a wrapper function like: `setTimeout(() => obj.fn, ms);`,
  but, if `obj` will be changed before the callback call the new object's
  method would be called instead of provided one.
- **Solution:**`fn.bind(thisArg, [arg1], ..., [argN])` - Creates new
  function that `this` set to provided value, and sequence of arguments
  that preceding any provided.
- *Partial function* - is one that created by fixing some parameters of
  existing one.
- *bound* function can not be rebound like `fn.bind(o1).bind(o2)` as
  its remember only contextext provided durring creation.
- The resul of `bind` is another object ("function-like") so function
  parameters are not copied.
- **Rule:** - use `bind` only if object is about to change before callback
  run, in other cases use *arrow function*.
- *arrow function* vs `bind` diff is that arrow function just have no its
  `this` and its looking for it in outer lexical environment, while `bind`
  got it's `this` set to the context arg.

## Property flags and descriptors
- Properties besides a value have three special attributes (flags):
  - `writable` - if `true`, the value can be changed, otherwice read-only.
  - `enumerable` - if `true`, then listed in a loops, otherwice not listed.
  - `configurable` - if `true`, can be deleted and attributes can be 
    modified, otherwice not.
- Get descriptor `Object.getOwnPropertyDescriptor(obj, propName)`.
- Set descriptor `Object.defineProperty(obj, propName, descriptor)`.
- Errors appear only in "strict mode".
- When create new property by `Object.defineProperty` all flags are false
  by default.
- Making property a non-configuarable is a one-way road. Can't be reverted.
- `Object.defineProperties(obj, {key: descr, ...})` allows to describe
  multiple props at once.
- `Object.getOwnPropertyDescriptors(object)` allows to get all object
  descrioptors.
- Clone respecting descriptors:
  `let clone = Object.defineProperties({}, Objct.getPropertyDescriptors)`
- **Sealing an object globally:**
  - Descriptors work at level of individual properties. There are methods
    that limits access to the whole object.
  - `Object.preventExtensions(obj)` - prevents creation of the new object
    properties.
  - `Object.seal(obj)` - prevents creation and deletion of object props.
    Sets all props descriptors `configurable: false`.
  - `Object.freze(obj)` - prevents create/remove/change of all props.
    Props of type object are still mutable.
  - Tests for them are: `isExtensible/isSealed/isFrozen`
 
## Property getters and setters (accessors)
- There are two kind of properties: "data" and "accessors".
- *Accessors* are "getters" and "setters" functions.
- Syntax inside an object: `get fnName() {...}` and `set fnName(v) {...}`.
- "Getter" usage: `obj.fnName` without braces will call a function.
- "Setter" usage: `obj.fnName = val` without passing the args.
- Descriptors for *accessor* properties are differnet. They have no
  `writable` and `value` properties but have `get` and `set` instead.
- In order to greate an *accesoor* property via `Object.defineProperty`,
  we need to pass those functions like `{get() {...}, set(arg) {...}}`.
- If we try to pass a `value/writable` along with `get/set` the error
  will be thrown.
- To forbid the property from direct acces we can store it's value in 
  `_name`, underscore-prefixed property which is conventional telling us
  that prop is for internal use only should not be touched from outside 
  of the object. Example:
  ```JS
  let user = {
    get name() { return this._name; }
    set name(value) { this._name = value; }
  }
  ``` 
- The only way to add an *accessor* to existing object is by *descriptors*.

## Prototypal inheritance
- In JS all objects have hidden property `[[Prototype]]` that refers to
  another object or null. 
- `obj.__proto__` can be used to access but DEPRICATED.
- `__proto__` resides in `Object.prototype` and has `enumerable: false`.
- `Object.setPrototypeOf` is should be used BUT its very slow in evry
  browser and engine, plus altering inheretance may have subtle and 
  far-flang affect to any code that has access to any object whos
  `[[Prototype]]` has been altered.
- `Object.create(proto, propertiesObj)` - is reccomended alternative for
  two above.
- The object referenced by `[[Prototype]]` is called a "prototype".
- Prototype properties are ignored by `Object.keys/values/entries`.
- for..in enumirates the properties of a "prototype" of an object.
- If we want to read a property of an object, JS search it first on the
  object itself and if it not found than on the "prototype" of that obj.
- Write/delete acts on object directly not on its "prototype".
- When call an function of the prototype its this still attached to the 
  object before the dot and not to the "prototype".

## F.prototype
- For objects created via constructor function there is `F.prototype`
  property.
- It set's the new object's `[[Prototype]]` only once when function is
  called as a constructor (using `new`).
- `F.prototype` - is ether object or null.
- By default `F.prototype` object has a `constructor` property that points
  to the function itself. So, we can access object's constructor using
  `obj.constructor`.
- To protect default `constructor` prop of an `prototype` use `add/delete`
  operations instead of assignmet of a new object.
  `F.prototype.prop = {...proto, constructor: F}`
 
## Native prototypes
- `prototype` property is widely used by all cunstructor functions of core
  JS.
- Built-in objects like Array, Date, Function and others keep methods in
  prototypes. Builtin.prototype --> Object.prototype --> null
- Objects themselves store only data (array items, object props, the date).
- Prototypes can be sused for adding new functionality to built-in objects.
- By specification, all built-in prototypes have `Object.prototype` on the
  top.
- Functions are objects and their `call/apply` methods are taken from
  `Function.prototype`.
- Methods of primitives (string, number, boolean) are also leaves in 
  prototypes (`String/Number/Boolean.prototype`).
- If modify `F.prototype` or `obj.[[Prototype]]` the changes are available
  immidiately for all instances but, if assign a new prototype object,
  then for `F.prototype` case its applied only for newly created objects.
- **Bad idea** to modify any of native prototypes. As they are global
  it is easy to get a conflict. 
- *Polyfilling* is the only one case where modifying native prototypes is
  approved.
- We can inherit only from one object at the time.
- Methods are can be borrowed from prototypes:
  - `obj.join = Array.prototype.join`.
  - `obj.__proto__ = Array.prototype`.

### Objects without prototype (Dictionaries or Very Plain Objects).
- "very plain" objects are those created wit prototype equal null. As in
  example: `Object.create(null)` or `{__proto__: null}`.
  Thase objects are pure dictionaries and can hold any keys without messing
  with special ones as in case with a normal plain objects.
- On pure dictionary object there is no `__proto__` from begining and so
  it can get any value, but, in regular objects the `__proto__` is created 
  as an accessor property that ignores all non-object values.

## Class
- In oop "class" is an extencible program code template.
- `class` keyword is used to create classes in a next way:
  ```JS
  class User {
    constructor() {...}
    meth1() {...}
    meth2() {...}
    get name() {...}
    set name(value) {...}
    [computedName]() {...}
  }
  ``` 
- No comma between methods.
- `class` does next: creates constructor -> creates object with methods as
  constructor prototype.
- Class vs regular constructor function:
  - Class constructor can not be called without `new`.
  - ToString prefixes the object with "class" so we got `class User {...`
  - Class methods `ennumerable: false` so we wount se them in for..in.
  - Classes and their internal code are automatically in "strict" mode.
- There is class expressions which are the same as function expressions:
  `let User = class {...}`.
- Named class expressions are also have place to be:
  `let User = class Basic {...};`. The Basic name is available inside a 
  class.
- "class fields" are future object data properties and can have defult
  values like: `name = "Guest"`.
- To avoid "loosing this" problem while passing method as a callback
  still use "wrapper function" or `obj.fn.bind(obj)`.
- Also "class field" arrow function can help to solve "loosing this" 
  problem. `handler = () => {return this.prop}`. Here the `handler` prop
  will get new arrow function instance on each object creation, which
  will have access for that particular object's this as its lexical 
  environment on cration time.
  
### Class inheretance
- Inheretence is the way a one class can extend another.
- Syntax is: `class Admin extends User {...`.
- Internally `extends` uses same mechanics as prototyping.
- `super` keyword points to the parent class so original methods can be
  called and wrapped.
- `super()` - allows to call a constructor of a prototype object.
- Arrow functions dont have own `super` and  takes it from outer 
  environment.
- Constructors of subclasses must use `super()` before first `this.` use.
  If subclass dont have own constructor than by default its
  `[[Prototype]].constructor` will be called.
- Drived constructor has a special internal property
  `[[ConstructorKind]]: "drived"` which affects the behavior of `new`.
  - When constructor called its creates a new object and assigns it to 
    `this`.
  - But "dervied" constructor does not do this. It expects the parent
    constructor to do this job.
- Parent constructor is always uses its own field value, not the overriden
  one. But in case with redefined methods its uses childs method as 
  expected.
- This behavior only reveals itself if an offered field is used in a
  parent constructor. Than it may be difficult to understand what's going 
  on.
- Methods are not function-properties as if will use object with function
  prop then that function can not be caled using `super.fn()` in a child
  object function.

### Static properties and methods
- Static methods are used for the functionality that belongs to the class
  as "whole". It doesn't relate to a concrete class instance.
- Static properties can be assigned to a class by:
  - `class User{ static staticMethod(){...} }`.
  - `User.staticMethod = function() {...}`.
- When accesing `this` inside a static method it refers to constructor.
  Example:
  ```JS
    class User {
      // constructor here

      static createAdmin(name) {
        return new this(name, true);
      }
    }
  ```
- Static methods are not available for individual objects.
- Static properties are also available for classes. And, can be added 
  in class via `static` keyword or via assignmet expression
  `Artist.producer = "Rick Rubin"`.
- Static properties and methods are available in child classes.
- `extends` keyword assigns `Parent` to `Child.prototype` and 
  `Parent.prototype` to `Child.prototype.__proto__`

### Private and protected
- *Incapsulation* is an OOP principle stands for "delimiting internal 
  interface from the internal one".
- In OOP properties and methods are split into two groups:
  - *Internal interface* - accessable from within the class methods.
  - *External interface* - accessabel from outside the class.
- Internal interface is used for object to work. Its details use each 
  other.
- Details are hidden and inaccessable. But we can use features via 
  external interface.
- There is two types of object fields (properties and methods):
  - Public.
  - Private.
- Protected fields are not implemented in JS on language level but 
  they are so convinient, so they are emulated.
- Protected properties are prefixed with underscore. They are not 
  implemented so it's just well-known convention.
- Private fields are prefixed with "#" character and inaccessable
  from out of the class. They are closed iven for successors.
- Private fields dont conflict with public ones and we can have 
  both public and protected one at the same time. Like: `#age, age`.
- Private fields are not accessable with square brackets `this["#age"]`.
- In most cases private fields are to sever, so protected are used
  more often.
- Incapsulation gives us:
  - Protection from user actions on internal details that not intendent to
    be changed from an outside world. That leads to unpredictable results.
  - Supportability that developers can freely change internal 
    implementation without informing a user.
  - Hidden complexity so complex details are concealed and simple, well-
    -documented interface is available.

### Extending buil-in classes

- Built-in methods like `map` or `filter` return new instance of class
  using object's `constructor`.
- `[Symbol.species]` - is a cpecial static getter of a class that should
  return the constructor tha JS will use internally to create new entities.
- Collections such as `Array`, `Set` and `Map` are use `[Symbol.species]`.
- Buil-in classes are not enhirit statics from each other.

### Class checking: "instanceof"

- `instanceof` operator allows to check wheter an object belongs to 
  a certain class. It also takes inheritance into account.
- `obj instanceof Class` uses `obj.__proto__ === Class.prototype` for 
  comparison.
- Interesting consiquences. When describe class using `function Class()...`
  and later the `Class.prototype` is reassigned, the later check of objects
  created with an old `prototype` will result in `false`.
- `{}.toString` is technically a "more advanced" `typeof` operator.
- `{}.toString.call(obj)` allows to get calss type of any built-in object.
  Say for Array it return `[object Array]`.
- `[Symbol.toStringTag]` property is used by `Object.prototype.toString`
  and contains exact name that will be returned as a class name.
- '[Symbol.hasInstanceOf]' method will be called if declarated durring the 
  `instanceof` operation.

### Mixins

- *Mixin* - is a object containing methods that can be used by another 
  classes without a need to enherit from it.
- Example:
```JS
let LoggerMixin = { log(e) {...} };
class User {};
Object.assign(User.prototype, LoggerMixin);
let user = new User();
user.log(event);
```
- Can become a point of conflict if they accidentally owerwrite existing
  class methods.
- Mixin provide composition over inheritence.

## OOP

- OOP is about modeling a system as a collection of objects, where each
  object represents some particular aspect of system.
- Three main concepts of OOP:
  1. Classes and instances.
  2. Inheritance.
  3. Encapsulation.
- Class is a template for creating concrete objects.
- Instance is a each concrete object.
- Constructor is a function that performs the process of instance creation.o
- `new` keyword signals that constructor function is being called.
- Inheritance let's us represent that two classes are same on some level.
- Polymorphism refers to the sitation when a method has the same name but a
  diffirent emplementation.
- Overriding refers to situation when method of subclass replaces the
  superclass's implementation.
- Encapsulation refers to situtation when object's internal code is kept
  private, so it can only be accessed by the object's own methods.
- In JS we can make objects without class defenition, using either:
  1. Functions.
  2. Object literal.
- Prototype chaining is more like deligating than the enheritance, as
  each level of hierarchy is represented by a separate object, and they are
  linked together by `__proto__` property.

## Error handling

- Script dies on error.
- `try...catch` allows to do something reasonable instead of die.
- Only "run-time" errors are handled by a `try...catch`, so the "parse-time"
  errors are unrecoverable.
- "parse-time" errors are those hapened while engine just reading the code.
- "run-time" error is that happens during the script execution.
- `try...catch` works syncronously as if the construction is not inside 
  asyncronous block that runs after the engine already left the 
  `try...catch` construct.
- Error object is generated when an error is occurs.
- Main properties of an error object are:
  - `name` - Error name.
  - `message` - Text with error details.
  - `stack` - String representation of a current call stack.
- `catch` can omit error binding if no details are needed: `} catch {...`.
- For example `JSON.parse` throws an exceptoin on error so its good to wrap
  it with `try...catch`.
- Technically, `throw` operator allows to use any object as an error but,
  we have to use standart error constructors to stay compatible with 
  built-in errors.
- "Rethrow" techinc refers to situation when we check if we check error we 
  got in a `catch` block and throw it again if we dont know how to handle 
  it.
- `finally` block evaluates at the and of `try...catch...finally` no matter
  the results of previous blocks.
- `finally` works even if `try` or `catch` blocks has return. Then return 
  statement will be executed right after `finally` block.
- `try...finally` without `catch` also has its use in situations when we 
  don't need to handle error but should be sure that finalization will
  happen in any case.
- Global environmental error handlers:
  - `window.onerror` property in brwoser takes:
      - `function(message, url, line, col, error)`.
  - `process.on("uncaughtException", [function(err)]) listener provided
     by node environment.

### Custom Errors

- Custom error classes should extend `Error` or each other.
- It's usefull to create base `CustomClass` which constructor will do
  `this.name = this.constructor.name` to not repeat it in each and every
  subclass.
- Don't forget to call `super(descr)` in subclass constructor.
- "Wrapping exceptions" is a widespread technique: a function handles 
  low-level exceptions and creates higher-level errors instead of various
  low-level ones. Low-level exceptions sometime properties of that object
  like `error.cause`, but that's not strictly required.

## Promises, async/await

### Introduction: callbacks

- "Asynchronous" are actions that initiated now and executed later.
- "Callback-based" style considers providing a callback functionn to 
  asynchronous code so it would be called when results are ready.
- "Callback-based" style can be good for few nested calls but not for many.
- "Error-first" approach used when need to be able to handle errors inside
  callback. So the basic idea is that first parameter of a callback should
  be error object and if it's value is equal to null, then callback can 
  proceed, othervice handle error. Example:
  - ```JJ
    function callback(error, ...args) {
      if (error) {
        handle(error);
        return;
      } 
      // Main logic...
    }
    ```
- Multiple nested calls may grow to "Pyramid of Doom" or "Callback Hell".
- "Promises" serves as "callback hell" antidote.

### Promise

- A "producing code" - does something and takes time.
- A "consuming code" - needs the result of "producing code" once it's ready.
- A *promise* - special JS object that links the "producing code" and
  "consuming code" together.
- `new Promise(executoriFn)` - constructor takes the "executor" function as
  it's parameter.
- An "executor" function takes `resolve` and `reject` callback arguments
  provided by JS itself.
- An "executor" runs immideately and `resolve(value)` called on sucess, or
  `reject(error)` is called on exception.
- The promise object has internal properties, `state: "fulfilled/rejected"`
  and `result: value/error`. So call of the `resolve/reject` can access
  tase properties.
- A promise that is ether resolved or rejected is called "settled", as 
  oppoused to initially "pending" promise.

#### Consumers: then, catch

- "consumer" functions may be registred using `.then` and `.catch` methods.
- `.then(onSuccess, onError)` takes two handlers for success and error.
- `.catch(err)` - takes an error object and it is called in case of promise
  get to "rejected" state.
- `.then(onSuccess).catch(err)` equal to `.then(onSuccess, onError)`.
- But `.then(onSuccess, onError)` need another error handler down the chain 
  in case of error in itself.
- We can ommit error handlers in case we only interested in success results.

#### Cleanup: finally
  
- `.finally` runs when promise is "settled",no matter how, takes no 
  arguments and being called for cleanup. 
- `.finally` is passed through, to the next method.
- `.finally` should be called to perform the tasks independent of results.
  Those tasks that can be done once "executor" finished. And so it being 
  placed as first in chain of "consumers":
  - ```JS
    promise
      .finally(() => {...}) // 1st, as can do its job no matter the results 
      .then(() => {...})
      .catch(() => {...})
    ```
- In case when promes is in "resolved" state on a momnet of "consumer" 
  registration, thase handlers just runs immediately. So no results are 
  being lost.

#### Thenable

- "Thenable" is an interface which implements `then(onFul, onRej)`, and
  without extending Promise class, can be returned by `.then` and used later
  in a "consumers" chain.
- JS provides it's `onRes/onRej` methods to Thenable's `.then` method, so
  they are used in a ususal way.

#### Good practice
- Asynchronous action should always return a promise. That makes it possible
  to plan actions after it; even if we don't plan to extend the chain now,
  we may need it later.

#### Sumary
- If `.then/catch/finally` returns a non-promise value, its automatically
  wrapped in a new promise, and the next handler in chain will be called
  once that promise resolved. If hanler returns promise object then it's 
  goes as it is.

#### Promise error handling 

- If `.then` throws, it's error is automatically wraped to a `reject(err)`.
  And so being caught by next `.catch`;
- "Rethrowing" takes it's place in a next form:
  - If `.catch` can handle an error it myght to return value for the next
    `.then` or error so it will hit the next `.catch`.
  - Example:
    ```JS
    resoponsePromise
      .then(val => new Error("Im a bitch!")) // Throws
      .catch((err) => "good") // Caught and hedled here 
      .then(text => print(text)) // print fn may return error
      .catch(err => logError(err)); // if print erro it will be caught here
    ```
- If executor or `then/finally/caught` throws it will be caught by next 
  `.catch` but if its in executors async call then in fact it happens 
  after executor finished his work.
- Errors that not caught by `try...catch` or `.catch` are unrecoverable,
  and will cause script to die.
- "Unhandled" promises rejections could be processed by:
  - browser: `window.addEventListener("unhandledrejection", (event) => {
      event.reason;
      event.promise;
    })`.
  - node: `process.on("unhandledRejcetion", (reason, promise) => {...})`.
- In any case we should have the `unhandledRejection` event handler to
  track unhandled errors and inform the user (or server) about them, so
  our app never "just die".

### Promise API

- `Promise` class has 6 static methods:
  1. `Promise.all(iterable)` - takes iterable set of promises and runs
     them in parallele. Returns promise with array of results as value or
     or rejects if any of input promises rejects.
     * Promises have no concept of "cancelation" so in case when one of
       input promises rejcts the other ones still keep processing but 
       their result will be ignored.
     * If input iterable contains non-promise values that values just 
       passed to results just "as is".
     * In practice, most common of all 6.
  2. `Promise.allSettled(iterable)` - Runs all ass abowe but dont keeps all
      results in array with elements of next form:
     - `{status: "fulfilled", value: result}`
     - `{status: "rejected", reason: error}`
  3. `Promise.race(iterable)` - returns first "settled" promise.
  4. `Promise.any(iterable)` - returns first "fulfilled" promise.
     * If all input promises are rejected then returned a special
       `AggregatorError` object that stores all errors in its
       `errors` property.
  5. `Promise.resolve(value)` - "resolves" given value to a promise.
     * Obsolite due to `async/await`.
  6. `Promise.reject(error)` - returns "rejected" promise with a given   
     error.
     * Obsolite due to `async/await`.
- If empty array is given to `all/allSettled/race/any([])` then:
  - `all/allSettled` - fulfill with empty array;
  - `race` - hang forever.
  - `any` - `AggregateError: all rejected` with `errors:[]`

### Promisification
  
- Is a conversion of a function that accepts a callback into a function
  that returns a promise.
- "Promisificator" function:
  ```JS
  function promisify(fn) {
    return function(...args) {
      return new Promise((resolve, reject) => {
        function callback(error, result) {
          if (error) reject(error);
          else resolve(result);
        }
        args.push(callback);
        fn(...args);
      })
    }
  }

  onEvent = promisify(onEvent);
  let event = await onEvent("click");
  // Manipulations with event...
  ```

### Microtasks

- Promise handlers `then/finally/catch` always runing asyncronously.
  Even if promes resolves immidiately handler's code will run after 
  syncronous code.
- Internal queue `PromiseJobs` also known as "microtask queue".
  From the specification:
  - The queue is FIFO.
  - Execution of a task is initiated only when nothing else is running.
- So, once promise is ready, it's handlers just added to a queue and 
  waits untill current code is done to be executed.
- Now we see that "unhandled rejection" is happens in case of 
  "microtask queue" has not `catch` handler.
- If we need to garantee that the code will run after promise handlers,
  we can add it to another chained `then` call.

  ### Async/await

- `async` keyword before the function does two things:
  - Makes it always return a promise.
  - Allows use of `await` inside.
- If function marked with `async`  returns non-promise value, it's
  automatically wrapped to `Promise.resolve(val)`.
- `await` works only inside `async` functions.
- `await` keyword makes JS to wait until promise is "settled".
- "Thenable" objects are supported by `await` and built-in functions
  `resolve` and `reject` being provided to it and wait antill call.
- Throws and rejected promises are equal and handled with `try...catch`.
- In case we are not in async function, we can roll back to use 
  `then/catch`.

## Generators, advanced iteration

### Generators

- Generators can return multiple values, one after another, on-demand.
- Generators work greate with iterables, alowing to create data streams.
- "Generator function" is a so called special function construct,.
  - Example:
    ```JS
    // Needs asterisk postfix in a function keyword
    function* generateSequence() {
      yield 1; // yield returns on a .next call
      yield 2;
      return 3;
    }
    ```
- The code of "generator function" does not run on call. The function 
  returns special `Generator` object.
- `.next()` is a main method of generator. When it's called function
  runs until first `yield`, then returns its result in a form:
  `{ value:any, done:boolean }`.
- Generators are iterable.
- Pitfal. If last returning keyword is return, then it's value will not 
  shown in `for...of` construct as its has `done: true`. In that case 
  we need to use all `yield` keywords.
- Also works with spread syntax: `...generator`.
- Asterisk "*" can be also a function name prefix, but not recomended.
- Generator functions can use loops with `yield` in each iteration. And it
  will work correctly.
- Generators were added to allow to implement iterators easily.
- Generator composition is a natural way to insert a flow of one generator
  to another. 
- `yield* ` - delegates the execution to another generator.
  Example: `yield* anotherGenerator`;

### Async iterables
- Asynchronous iteration is needed when values come asynchronously: After
  `setTimeout` or another kind delay, as network request. 
- To make object iterable asynchronously:
    1. Use `[Symbol.asyncIterator]` instead of `[Symbol.iterator]`.
    2. The `.next` should return promise (`async next()` handles it).
    3. To iterate over such an object `for await (...)` must be used.
  * `...` spread syntax doesn't work with async iterables.

#### Recall generators
- Most of the time, when we'd like to make an iterable, we'll use
  generators.
- Shorthand for `[Symbol.iterator]` is to return generator:
  ```JS
  *[Symbol.iterator]() {
    while(true) {
      // Calc result
      yield result;
    }
  }
  ```
#### Async generators
- Just need to add `async` so you got `async function* `, and then use 
  `for await (...)` to iterate over it:
  ```JS
  async function* generator() {
    for (let i = 0; i < 5; i++) {
      await new Promise(
        resolve => setTimeout(resolve, 1000)
      );
      yield i;
    }
  }

  const gen = generator();

  for await (let n of gen) {
    console.log(n);
  }
  ```
- Don't forget to use `await` when work with `.next` of asynchronous
  generators: `let result = await gen.next().value;`.

### Real-life example: paginated data
- API's often allows us to retreive data in paginated fashion:
  `{items:[], nextPageLink:url}`. So we got chunk of data and 
  link to the next page. Then we can use that link to make
  another fetch request.
- For our code we'd like to make a function that gets items for us,
  and makes requests whenevet needed. So it will be a simple
  async iteration `for await (let item of fetchItems(url))`.
  * Example:
    ```JS
    async function* fetchItems(url) {...}
    for await (let item of getchItems(url)) {...
    ```
- Internal mechanics is invisible from the outside. For us its just 
  async generator that returns data items.

## Modules

### Modules / Introduction

- Module is a separate file containing particular class or library or specific functions.
- So module is just a file.
- `export` and `import` are special directives allow modules to load each
  other and interchange functionality, call functions of one module in
  another one.
- `export` labels variables and functions to be accessable from outside
  the current module.
- `import` allows to import functionality from another module.
- We should tell brwoser explicitly that the script should be treated as
  module, by add `type="module"` attribute  to a script tag.
- Modules are work only via HTTP(s) so use liveserver to be able to use
  them as `file://index.html` will not work out.
- Modules enable "strict mode" by default.
- Top level variables and functions are not seeing in other scripts without
  `export/import` due to "module scope".
- Module's code evaluated only the first time its imported. Then its 
  exports are given to all further importers.
- Top-level module code should be used for initialization, creation of
  module-specific internal data structures.
- Exported objects are  shared by all importing modules. It means the 
  change of imported objec in one module will maked all other modules to
  see those changes.
- Behavior described above allows to make modules configurable. For
  example, the module can provide some config object which should be
  set by the top level importing module, and then, all subsequent
  importers are able to use functions of that configured module.
- In module `import.meta` contains information about module file, as
  its location and url.
- `this` inside module is undefined, rather then refers to global object
  in regualar scripts.
- Module scripts in browser are deffered:
  - Doesn't block html, loads in parallel.
  - Module scripts waiting untill html is fully ready, then runs.
  - Keep relative order. Script goes first in document, runs first.
  * As side effect, module scripts always have access to all html elements,
    including elements below them.  
  * Since page shows up while loading and modue scripts only executes only
    after html is fully loaded. We should us some loading indicators for 
    users so they're wount be confused by by unworking functionality.
- On non-module script tag `async` attr is working only for exteranl 
  scripts.
- On module script tag `async` works on inline script as well. So it
  does not wait for anything. It's good for functionality that does not
  depends on anything, like counters, document level event listeners, etc.
- External script tags with `src` run only once.
- External scripts fetched from another origin requer CORS 
  `Access-Control-Allow-Origin` headers from remote server allowing the 
  fetch.
- Bare modules are not allowed in a module script tag. 
  Example: `import { foo } from "foo"; // Error, "bare" module`.


### Modules / Export and import (static import)

- Export before declaration can lable any class, function or variable
  to be exported.
- Export apart from declarations: `export { foo, bar };`.
- Import "as" allows:
  - import all exports to single alias bject:
    `import * as module from "./module.js"`.
  - Create aliases:
    `import {stdin as  i, stdout as o} from "node:process";`.
- Export "as" allows aliases: `export { n as name, a as age };`.
- `export default` is used to export one main thing from the class. And
  imported without curly braces: `import Thing from "./thing.js";`.
- So we got named `{}` and default `Name` types of export.
- Default export allows any name on import but convention is to use 
  same name as export file: `import User from "./user.js";`.
- Some teams prefer use named exports even for single exported thing.
- Re-export `export foo from "./foo.js"` in index.js file will alow
  users to `import { foo } from index.js`, but, it wount be available
  for use inside index.js itself.
- To re-export default export `export { default as foo } from "./foo.js";`,
  or in case when, need to re-export all exports:
    ```JS
    // This single line can not reexport default
    export * from "./foo.js;"
    // So, need re-export { default } in separate
    export { default } from "./foo.js";
    ```
- `import/export` not work inside `{ ... }`.

### Modules / Dynamic imports

- Static imports don't allow to use:
  - Computed module paths.
  - Conditional import.
- `import(path)` returns promise and can be used as function.
  * It's not a function, so can not be assigned to variable or
    used with `.call/apply/bind`.
- Dynamic import allows to load modules in non-module script tags.
- Default export available in imported object as `.default` property.

## Proxy and Reflect

### Proxy and Reflect / Proxy

- A `Proxy` object wraps another object and intercepts fundamental 
  operations, like reading/writing properties and others.
- Proxy even simplest one makes property accessing to take few times
  more time. In practice, that only matters for "bottleneck" objects.
- Use cases: 
  - Log property access.
  - Input: validation/formatting/sanitizing.
- Syntax: `let proxy = new Proxy(target, handler)`:
  - `target` - object to wrap. 
  - `handler` - proxy configuration object with "traps".
- "trap" - method of proxy that intercepts operations. 
  - `get` trap for reading a property of a `target`.
  - `set` trap for for writing a property into a `target`.
- Empty hanlder `{}` just forwards all operation to the target.
- `Proxy` is a special object which dont have own properties.
- For most operations on the object there's "internal method" like 
  `[[Get]]`. But "internal method" can not be called directly by name,
  and used only in specification.
  Proxy "traps" intercept invocation of thase methods. For every internal
  method, there is a trap with name of a method we can add to "handler" to
  intercept "internal methods":
  - `get` for `[[Get]]`.
  - `set` for `[[Set]]`.
  - `has` for `[[HasProperty]]`.
  - `deleteProperty` for `[[Delete]]`.
  - `apply` for `[[Call]]`.
  - etc...
- Traps can intercept thase operations, but they must return right values,
  so called "invariants". For example `get` must return `true` on success 
  write, otherwice `false`.
- The proxy should totally replace the targte everywhere. No one should 
  ever reference the target object after it got proxied. Otherwice it's 
  easy to mess up.
- Built-in objects like `Map`, `Set`, `Date`, `Promise` make use of so
  called "internal slots" and not via `[[Get/Set]]. So, they can not be 
  proxified.
- Classes which use private fields also can not be proxified.
- `ownKeys(target)` - intercepts `[[OwnPropertyKeys]]`.
  All unexistent keys from result are ignored, as checked vs
  `[[GetOwnProperty]]`.
- `getOwnPropertyDescriptor(target, prop)` - intercepts
  `[[GetOwnProperty]]`.
- `has(target, prop)` intercepts `[[HasProperty]]` (`in`) calls.
- `apply(targetFn, thisArg, args)` can wrap a proxy around function.
  Handles calling proxy as function.
- `deleteProperty(target, prop)` trap intercepts `[[Delete]]` calls.
  Resulting "invariants" are `true` on success and `false` on fail.

### Proxy and Reflect / Reflect

- Reflect provides minimal wrapers around the internal methods.
  - `get(obj, prop)` for `[[Get]]`.
  - `set(obj, prop, value)` for `[[Set]]`.
  - `deleteProperty(obj, prop)` for `[[Delete]]`.
  - `construct(F, value)` for `[[Construct]]`.
  - etc...
- Reflect allows to call `new`, `delete` as functions.
- For every "trap" method of Proxy there is corresponding method in 
  Reflect, with the same name and arguments as the Proxy trap.
- In most cases we can do the same without Reflect, for instance, reading
  a property: `target[prop]`.
- Reflect calls named and accept exactly the same arguments. So we
  can safely call `Reflect.get(...arguments)` to provide origin method
  functionality.

### Proxy and Reflect / Built-in objects: internal slots

- `Map/Set/Date/Promis` and others built-in objects make use so-called
  "internal slots". Like `[[MapData]]` for map, so it access it directly
  and not via `[[Get/Set]]`.
- If we proxy such built-in object, the proxy doesn't have these internal
  slots so built-in methods will fail.
- Array has no "internal slots".
- Workaround is to use `bind`. Example:
  ```JS
  get(target, prop, receiver) {
    let value = Reflect.get(...arguments);
    return (typeof value === "function") ? value.bind(target) ? value;
  }
  ```
  * Here we bind method props to original object so it can
    access "internal slots".
- "Internal slots" are also used in case with *private* Class fields, so
  the object do not uses `[[Get/Set]]` to access them. That means that 
  proxification without `let value = Reflect.get(...arguments)` will
  fail.
- Proxy are not equal to original object so will return false
  in comparison `proxy === origin`. As it its different object, and 
  can not intercept equality checks.
- `Proxy.revokable(target, handler) r: {proxy, revokeFn}`, the call of
  `revokeFn` will disable the proxy object and remove all internal links
  to the original object. Example:
  ```JS
  let {userProxy, revokeUserProxy} = Proxy.revokable(user, handler);
  // Use userProxy here...

  // When it's not needed revoke it
  revokeUserProxy();

  // Now userProxy is revoked and throws error on access attempt
  ```
- Use of `.revocable` allows to control "life time" of an object, and
  make it garbage collectable even when the user holding a reference
  to it's proxy.

## Eval: run a code string

- `eval` function allows to execute code string.
- String myght be long, contain function declarations and line breaks.
- The result of `eval`, is the result of last statement.
- The code executes in current lexical environment, so it can see outer
  variables.
- It can change outer variables as well.
- In strict mode `eval` has it's own lexical environment so its functinos
  and variables are not visible outside.
- Often said that `eval` is "evil".
- There is no reasons to use `eval` today, so if need, then jsut create
  a new function `let fn = new Function("arg", "console.log(arg)")`. It
  prevents string code from access outer variables. Just pass needed 
  variables as arguments.

## Currying

- Can be easily implemented with arrow functions.
  `let userPrint = role => print(user, role)`.
- "carrying" is a transformation of function from callable as `f(a, b, c)`
  to `f(a)(b)(c)`.
- It does not call the function, it just transforms it.
- Curry implementation:
  ```JS
  function curry(originFn) {
    let originArgsLength = origin.length;

    return function outer(...outerArgs) {
      if (outerArgs.length < originArgsLength) {
        return function inner(...innerArgs) {
          return outer.apply(this, [...outerArgs, ...innerArgs]);
        }
      }

      origin.apply(this, ...outerArgs);
    }
  }

  let log = curry((time, category, event) => {...});
  log(Date.now(), "any", "test");
  log(Date.now())("any")("test");

  let logNow = log(Date.now());
  logNow("any", "test");
  logNow("any")("test");
  ```

## Reference type

- Is an internal type of language.
- `.` returns not a value but special "reference type" of form
  `(obj, prop, isStrict)`, which used by parantheses to set `this = obj`,
  or perform assignemt or delete operation on object prop.
  But if property just readed then "ref type" immidiatley evaluated to
  value.
- So code like `(true ? user.say : user.go)()` will run with unbound 
  `this` in user methods.

## BigInt

- Special numeric format that provides support for integers of arbitary 
  length. 
- Created by:
  - Appending a `n` to the end of number or numeric string.
  - `BigInt(num)` function takes numeric string or number.
- Mathematical operations return BigInt result.
- Throws when mixed with non-bigint as `10n + 2`.
- BigInt to number converts silently and just cuts off the bits that too 
  huge for number type. So be careful with operations like: 
  `Number(bigInt)`.
- Unary plus is not supported by BigInt and throws.
- Comparisons work normal with numbers like `bigint < number`.
- Strict equality check returns false on `bigint === number`.
- Binary `||/&&` works same as with numbers.
- Falsy values the same as number: `0n === false`.
- Can not be ployfilled well so JSBI library is used instead, Then using
  Babel JSBI being polyfilled to native bigints for those browsers that 
  support them. So JSBI allows to write bigint ready code.

## Unicode, String internals

- JS allows to insert any Unicode char by three methods:
  - `\xXX` - `\xA9` for "©".
  - \uXXXX - `\u2191` for "↑".
  - \u{XXXXX} - `\u{1F60D}` for "😍".
- Some symbols that require more then 2-bytes to be represented are
  represented by pair of 2-byte characters. So `😍.length == 2`.
- Methods `String.fromCodePoint` and `str.codePointAt` were added
  to deal with surrogate pairs.
  The `String.fromCharCode` and `str.charCodeAt` can not surrogate pairs
  correctly.
- Surrogate pairs make string split to be dangerous, as you may
  split the surrogate pair and get trash-characters. 
  Just be aware.
- Don't use index to iterate over string's characters as there myght
  be surrogate symbols, use string iterator with spread `[...str]` 
  instead, as it handles surrogates propperly.
- "Composed" symbols are made from so called base character and mark
  or decoration character abowe or below, like "Ṩ".
- Most common "composed" symbols has own representation in unicode table
  but not all of them. So Unicode standart allows to use several
  characters to represent them. `S\u0307` equal to "Ṡ".
- We can use two "mark" characters like `S\u0307\u0323` to get "Ṩ".
- The problem is that same symbol may be coded in number of diffrent
  ways so it wount be equal to another representation of itself.
  For example: `"S\u0307\u0323" != "S\u0323\u0307"`, but visually
  they are same. 
  * To solve this problem there is `str.normalize()` which brings
    each string to the "normal" form.

## WeakRef and FinalizationREgistry

- Awoid where it's possible.
- If we have target "weak refed" object, it will be reclaimed (g-collected)
  only after current script job (including any promise reaction jobs that 
  run at the end of the script job).
  This was maked to prevent developers to write any code that may depend
  on g-collector's behavior.
- "Weak reference" is a reference that don't prevent that object or value
  to be garbage-collected.
- `WeakRef` constructor allows to create "weak reference" to an object
  explixitly. Example: `let admin = new WeakRef(userA);`.
- `weakRef.deref()` returns referer object if it not g-collected yet,
  othervice `undefined` is returned.
- `FinalizationRegister(callback)` is a constructor that take callback
  which should (not-guarnteed) to be executed on vs g-collected object.
- `registry.register(target, heldValue, token)`


