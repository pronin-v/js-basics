# Comprehensive JavaScript Fundamentals Test (200 Questions)
**Coverage:** `javascript.info` — Part 1: The JavaScript Language (Chapters 1 through 12, up until **Modules**)  
**Format:** Free-recall / open-ended questions designed for offline study and self-testing.

---

## Part 1: An Introduction & JavaScript Fundamentals (Q1–Q30)

**Q1.** What are the three core capabilities of in-browser JavaScript, and what are three major things browser JavaScript is forbidden from doing for security?
**Answer:** ❌

**Q2.** What does `"use strict"` do, where must it be placed to take effect, and in which modern JS constructs is it enabled automatically?
**Answer:**
It's enables so called "strict mode". It should be placed before the first statement of the file or function. Modules and classes enables "strict mode" automatically.

**Q3.** List all 8 data types in JavaScript. Which 7 are primitives, and which 1 is non-primitive?
**Answer:**
primitives: undefined, null, boolean, number, BigInt, string, symbol.
non-primitives: object.

**Q4.** What does `typeof null` return, and why? What does `typeof alert` return?
**Answer:**
`typeof null` returns "object".
`typof alert` returns "function".
Both are known quirks.

**Q5.** Explain the exact difference between `null` and `undefined` in JavaScript conventions and language behavior.
**Answer:**
Both used for absense of value but, `undifined` assigned automatically to uninitalized variables, and `null` should be used to show empty variable.
Plus, loose equasion comparison returns `true` when comparing `null` against `undefined`.

**Q6.** What are the three modal browser interaction functions (`alert`, `prompt`, `confirm`), and what exact values do `prompt` and `confirm` return when cancelled vs. confirmed?
**Answer:**
Call of any of three will show popup modal window with provided message, and will pause the script until popup closed.
On canceled `prompt` return `null` and 'confirm' return 'false'.

**Q7.** List all falsy values in JavaScript when converted to `Boolean(value)`. What does `Boolean("0")` and `Boolean(" ")` evaluate to?
**Answer:**
falsy: `undefined`, `null`, `false`, `0`, `""`, `" "`, `[]`.
`Boolean("0")` returns `true` and `Boolean(" ")` returns `false`.

**Q8.** Explain the numeric conversion rules (`Number(val)`) for `undefined`, `null`, `true`, `false`, and strings (empty, whitespace-only, valid number, invalid number).
**Answer:**
`Number(undefined)` r: NaN.
`Number(null)` r: 0.
`Number(true)` r: 1.
`Number(false)` r: 0.
`Number("")` r: 0.
`Number(" ")` r: 0.
`Number("12")` r: 12.
`Number("1vj3")` r: NaN.

**Q9.** What is the difference between unary `+` and binary `+` when one of the operands is a string? Give two examples (`"1" + 2 + 2` vs `2 + 2 + "1"`).
**Answer:**
Unary `+` performs toNumber.
Binary `+` transforms non-string operand to string, then concatenates.
Example 1: `"1" + 2 + 2` evaluates to "122".
Example 2: `2 + 2 + "1"` evaluates to "41".

**Q10.** Explain the difference between prefix (`++a`) and postfix (`a++`) increment operators in terms of both side effects and return values.
**Answer:**
Prefix form does increment first, then returns value.
Postfix form returns value, then does increment operation.

**Q11.** What does the comma operator `,` do in an expression like `let a = (1 + 2, 3 + 4);`? What is its precedence relative to `=`?
**Answer:**
It will evaluate left then right expressions, then returns rightmost.
Comma operator have higher precedense relative to `=`.

**Q12.** How does JavaScript compare strings with `<` and `>`? What does `"2" > "12"` evaluate to and why?
**Answer:**
JS compares strings lexicographically, means that strings are compared char by char. First char with bigger charCode wins. If both strings prefixes are equal, then the longer string considered bigger.

**Q13.** Explain how `==` (abstract equality) compares values of different types, specifically `null == undefined`, `null == 0`, and `"0" == false`.
**Answer:**
If both operands are strings, then compared lexicographically.
Else, does implicit toNumber convertion then compares.
`null == undefined` r: `true`.
`null == 0` r: `false`.
`"0" == false` r: `true`.

**Q14.** Compare `0 == false`, `0 === false`, `"" == false`, and `null >= 0` vs `null == 0`. Why does `null >= 0` evaluate to `true`?
**Answer:**
`0 == false` r: true.
`0 === false` r: false.
`"" == false` r: true.
`null >= 0` r: true.
`null == 0` r: false.
`null >= 0` evaluates to `true` its exceptional equality to itself and `undefined` only during `==` comparison. And here it will just be converted toNumber which results in 0.

**Q15.** How do `||` (OR) and `&&` (AND) evaluate operands in JavaScript? Do they always return booleans? Explain short-circuit evaluation.
**Answer:**
Both start from left to right.
`||` returns first truthy or false.
`&&` returns first falsy operand or rightmost.
"short-circuit" refers to situation when we can put two expressions as logical operands. And depending on circumstences one of two, or false will be returned.

**Q16.** What is the result of `alert(1) || 2 || alert(3)` and `alert(1) && null && alert(2)`? Trace step by step.
**Answer:**
- For `alert(1) || 2 || alert(3)`:
  - `alert(1)` returns `undefined`.
  - `2` returns `2`.
  First truthy will be returned, so its `2`.
- For `alert(1) && null && alert(2)`:
  - `alert(1)` returns `undefined`.
  First falsy in case with `&&`, so `undefined` will be returnd.


**Q17.** Explain the Nullish Coalescing operator `??`. How does `a ?? b` differ from `a || b`?
**Answer:**
It returns `b` only if `a` has value of `undefined` or `null`.
So, in differ of `||` it will return `b` in case of `a` is equal
to `0`, `false`, `""`, `" "`, `[]`.

**Q18.** Why does JavaScript forbid mixing `??` directly with `&&` or `||` without explicit parentheses?
**Answer:**
Syntax error will be thrown.

**Q19.** What is the difference between `break` and `continue` inside loops? How do labels (`outer: for (...)`) alter their behavior?
**Answer:**
`break` will exit the loop.
`continue` will skip the rest of iteration and start a new iteration.
Labels allow to `break/continue` outer loops.

**Q20.** Can you use `break` or `continue` on the right side of a ternary `?` operator? Why or why not?
**Answer:**
No, as its keyword and not an expression.

**Q21.** How does the `switch` statement check equality between the expression and each `case` clause? What happens if `break` is omitted?
**Answer:**
`switch` uses strict equality check to awoid vague results.
If `break` is omitted then next `case` body will be executed without
any checks.

**Q22.** Compare Function Declarations and Function Expressions in terms of hoisting (when they are created and callable) and block scope in strict mode.
**Answer:**
Declared functions are hoisted and can be called in the same block of code
before exact line of declaration. In the other hand, Function Expressions
are hoisted in the same block as regular variables but, can not be used 
before its initialization.
In strict mode, both has block scope.

**Q23.** What happens if a function parameter is omitted when called, and how do default parameter values (`function fn(a, b = getDefault())`) get evaluated?
**Answer:**
If function paramiter is omited it's automatically gets `undefined` value.
The defalult params are evaluated if paramiter is: not provided, `undefined` or `null`.

**Q24.** What does a function return if it has no `return` statement, or an empty `return;` statement?
**Answer:**
`undefined`

**Q25.** List four key differences between Arrow Functions (`() => {}`) and regular functions.
**Answer:**
Has no own this. Has no name attribute. If only one parameter then
parantheses can be omitted. If one statement, the braces and
return word can be omitted.

**Q26.** Explain Automatic Semicolon Insertion (ASI) and give an example where omitting a semicolon causes a runtime bug (e.g., before `[...]`).
**Answer:**
ASI implicitly does semicolon injection at the end of each statement.
But somtimes it fails. For example:
```JS 
let o = {id: 23}
[name] = getUserName(o.id)
```
In example above, JS will think that we try to do next:
`let o = {id: 23}[name] = getUserName(o.id);`
So we got `getUserName(o.id)` which throws, as `name` is not defined yet.
As assignment operator checks left operand first, then right.


**Q27.** What are the rules for valid variable identifiers in JavaScript, and why are `let` and `const` preferred over `var`?
**Answer:**
Allowed chars: [a-zA-z0-9_$]
First char can not be a number.
`let` and `const` are block scoped and `var` is `global/function`scoped 
(which can lead to hard tracable conflicts).

**Q28.** What does `const` actually guarantee when applied to an object or array vs. a primitive?
**Answer:**
If objecit or array defined as `const` it still can mutated but can not
be reassigned.
Primitive consts are immutable.

**Q29.** What is the difference between `NaN === NaN` and `Object.is(NaN, NaN)`? How do you reliably check for `NaN`?
**Answer:**
`NaN === NaN` will return false.
`Object.is(NaN, NaN)` returns true.
`Number.isNaN` allows to check if value is `NaN` (no coercion).
`isNaN` allows to check if value is `NaN` (with coercion).

**Q30.** What does `BigInt` solve, how is a `BigInt` literal written, and can you mix `BigInt` and `Number` directly in arithmetic like `1n + 2`?
**Answer:**
`BigInt` allows to store integers of arbitary length.
`1n + 2` throws as BigInt can not be mixed with other types and must use 
only explicit type coercion.

---

## Part 2: Code Quality & Objects: The Basics (Q31–Q60)

**Q31.** What is a polyfill vs. a transpiler (like Babel), and when do you need each?
**Answer:**
Transpiler converts modern code to on that suppurted by outdated platforms.
For example, it turns ternary operator expressions to regular `if/else` 
constructs.
Polyfills adds missing modern functions and features used in source to the 
output code, so it work as expected on outdated platforms.

**Q32.** Explain Behavior-Driven Development (BDD) structure (`describe`, `it`, `assert`) and why tests should test one thing per `it` block.
**Answer:**
`describe` block represents test ease, `it` contains particular use case 
and `assert` performs direct test. 
The `it` shuld test one thing to allow us to se exact use case which causes
test fail, so we can easily spot the problem and fix it.

**Q33.** How do dot notation (`obj.prop`) and square bracket notation (`obj["prop"]`) differ in what property keys they allow?
**Answer:**
Square bracket notations is for so called computed keys, so we can use 
variables as keys. It accepts any string or symbol value. Dot notation
allows keys identifires that follow same rules as variable names.

**Q34.** What are computed properties in object literals (`{ [key]: value }`)? Give an example.
**Answer:**
`key` value and so property name may be unknown before execution and so
we can use square bracket syntax to obtain it durring scripot execution.
Example: 
```JS
let [key, value] = await fetchNextProperty(url);
user[key] = value;
```

**Q35.** How do you check if a property exists on an object, and when does `obj.key === undefined` fail compared to `"key" in obj`?
**Answer:**
`key in object` are can be used to check if 
property exists. 
`obj.key === undefined` returns `true` if property not exists or, exists but
has `undefined` value, and `in` results in `true` only if it exists.

**Q36.** In what order does a `for..in` loop iterate over object properties (integer-like keys vs. non-integer keys)?
**Answer:**
Integer-like keys are walked in ascending order, and, non-integer keys
are walked in order they are being added.

**Q37.** Explain how objects are copied and compared by reference in JavaScript. When is `a == b` or `a === b` true for two objects?
**Answer:**
Copy by reference refers to situation when multiple variables point to the 
same one object. 
`a == b` `true` if both point to the same object.
`a === b` `true` if both point to the same object.

**Q38.** What is the difference between shallow cloning (`Object.assign({}, obj)` or `{...obj}`) and deep cloning (`structuredClone(obj)`)? What are the limitations of `structuredClone`?
**Answer:**
Shallow cloning with `Object.assign` copies all enumirable own primitive
properties by value and object-properties by reference. `structuredClone`
creates copy of each object property of original object.
Limitations of `structuredClone`:
  - Prototype is not preserved so output object is plain.
  - Property descriptors not preserved.
  - Ignores private properties.
  - Ignores function properties.

**Q39.** Explain JavaScript's Garbage Collection core algorithm ("mark-and-sweep") and the concept of "reachability" and "roots".
**Answer:**
When GC runs its walks all object links starting from the roots and marks
all accessable down the chain of links objects as "reachable". All "unreachable" objects are sweeped on the next GC cicle.
"roots" are: current function and its local params and vars; all functions
in a nested chain of calls with their local params and vars; global vars;
some internal objects.

**Q40.** If two objects reference each other in a cycle, can they still be garbage collected? Under what condition?
**Answer:**
They will be g-collected if not reachabel from the "root".

**Q41.** How is the value of `this` determined in a regular function call vs. a method call (`obj.method()`)? Is `this` bound at definition time or call time?
**Answer:**
In regular function `this` is `undefined` if that function called without 
an object.
If function is called as object's method, then it's `this` refers to 
that object.
So `this` bound at call time.

**Q42.** What happens if you extract a method into a variable (`let fn = obj.method; fn();`) in strict mode vs. non-strict mode?
**Answer:**
Same result in both scenarios, reference to function object will just 
assigned to variable. If called without an object then, `this` of function
will has `undefined` value.

**Q43.** Where do arrow functions get their `this` value from? What happens if you use an arrow function as an object method?
**Answer:**
Arrow functions have no own `this` so they take it from outer lexical scope.
Arrow functions allowed as methods but `this` will be bound not to calling 
object but to outer scope of object letiral.

**Q44.** Explain the 4 internal steps that happen when a function is invoked with `new Func(...)`.
**Answer:**
  1. New object is created.
  2. Its refference assigned to `this`.
  3. Object got its initialization in function.
  4. Object reference is returned.

**Q45.** What happens if a constructor function explicitly returns an object vs. explicitly returns a primitive?
**Answer:**
That returned object will be used as result of constructor.
If we will try to return a primitive, it will be ignored and
`this` will be returned instead.

**Q46.** How can a constructor function check whether it was called with `new` or without `new`?
**Answer:**
`new.target` allows to spot if function was called with or without `new`.

**Q47.** How does optional chaining (`?.`) work for properties (`obj?.prop`), methods (`obj.method?.()`), and bracket access (`obj?.[key]`)?
**Answer:**
It returns `undefined` if left operand is `undefined` without throw.

**Q48.** Explain short-circuiting in optional chaining: if `user` is `null`, does `user?.address.street` throw an error or return `undefined`? What about `user?.address?.street`?
**Answer:**
The `user?.address.street` will not throw as it will return `undefined`
as soon as spot that the `user` is empty, further chain will not be evaluated.

**Q49.** What is a `Symbol`, how are two `Symbol("id")` values compared, and how do you create/read a global symbol?
**Answer:**
Symbol is a primitive data type and, two `Symbol("id")` values will be 
guaranteed unique. Global symbol may be created by `Symbol.for("key")`
static method which cretaes new globally accessable symbol or return 
existing one in case if global symbol with same key already exist.
`Symbol.keyFor(symb)` returns key description for global symbol `symb`.

**Q50.** Are Symbol properties visited by `for..in` or `Object.keys()`? How does `Object.assign()` treat Symbol properties?
**Answer:**
Symbol properties are ignored by `for...in` and `Object.keys` due to "hiding symbolic properties" principle. But, `Object.assign` copies symbolic
properties to resulting object.

**Q51.** Explain Object-to-Primitive conversion: what are the three hints (`"string"`, `"number"`, `"default"`), and in what order does JS look for conversion methods?
**Answer:**
In first js looks for `[Symbol.toPrimitive]` method and calls it with `hint`
argument. If no `toPrimitive` then for "default" hint `valueOf` is called 
first, if there is no `valueOf` then `toString` being called. For "number"
hint actions are same, and for "string" `toString` called first or 
`valueOf` in case of fail.

**Q52.** What does `[Symbol.toPrimitive](hint)` do, and what happens if it returns an object instead of a primitive?
**Answer:**
It should return primitive representation of an object, if implemented.
If object is returned then it's ignored and depending on hint, `toString` or
`valueOf` being called.

**Q53.** By default (without custom methods), what do `obj.toString()` and `obj.valueOf()` return for a plain object `{}`?
**Answer:**
`{}.toString()` return "[object Object]".
`{}.valueOf()` return object itself.

**Q54.** Why does `alert(obj)` use the `"string"` hint while `obj1 + obj2` uses the `"default"` hint?
**Answer:**
Alert wait for a string type argument. And binary plus handles strings and
other primitives differently. So in case where one of operands is object,
operator will try to perform `valueOf` and then if one of resulting operands
will be the string then second non-string operand will be coerced to a 
string type.

**Q55.** How do you delete a property from an object, and what does the `delete` operator return?
**Answer:**
Property may be deleted by `delete obj.prop` or `delete obj[key]`. True will
be returned in all cases except attempts to delete own non-configurable
properties.

**Q56.** What is property value shorthand in object literals (`{ name, age }`)?
**Answer:**
It will create property with key equal to name and value equal to value of 
a variable.

**Q57.** Why does `(user.name)()` behave differently from `let f = user.name; f()`? (Reference Type under the hood).
**Answer:**
In case with parentheses it's been called without an assignmet,
so this was not cleared to `undefined` yet.

**Q58.** Can `Symbol` values be implicitly converted to strings (e.g., `alert(Symbol("id"))`)? How do you convert one explicitly?
**Answer:**
Yes, the resulting string will be "Symbol('id')". To explicitly convert
symbol to string `String(Symbol("id"))` may be used.

**Q59.** What are well-known symbols? Name three examples from the specification.
**Answer:**
  1. Symbol.iterator
  2. Symbol.toPrimitive
  3. Symbol.hasInstance
  4. Symbol.toStringTag

**Q60.** Why can you mutate properties of an object declared with `const user = { name: "John" }`, while `user = {}` throws a `TypeError`?
**Answer:**
As variable holds a link to an objct which is stays the same during the 
object mutation. And `user = {}` attemtes to reassign that wariable to 
another object link.

---

## Part 3: Data Types (Q61–Q100)

**Q61.** How can primitives like `"hello".toUpperCase()` have methods if they are not objects? Explain the temporary object wrapper mechanism.
**Answer:**
When method call hapens on the primitive the "wrapper" object is created for
that primitive, it handles the call and then vanished.

**Q62.** Why is `new Number(0)` dangerous in conditionals (`if (new Number(0))`), and what does `typeof new Number(0)` return?
**Answer:**
As call `new Number` will create an object of type Number. And as we know
objects are always true in conditinoal statements.

**Q63.** In strict mode, what happens when you try to assign a property to a primitive, like `let str = "hi"; str.test = 5;`?
**Answer:**
TypeError will be thrown.

**Q64.** Explain IEEE-754 double-precision floating-point representation and why `0.1 + 0.2 !== 0.3` in JavaScript.
**Answer:**
Due to binary memory organization, there is some decimal fractions that 
can not be phisically stored witout precession loss. So they stored with
micro inprecessionns that may cause unexpected results like one described
above.

**Q65.** How do `Math.floor`, `Math.ceil`, `Math.round`, and `Math.trunc` behave on negative numbers like `-3.1` and `-3.6`?
**Answer:**
for `-3.1`:
  - `Math.floor` r: `-4`.
  - `Math.ceil`  r: `-3`.
  - `Math.round` r: `-3`.
  - `Math.trunc` r: `-3`.
for `-3.6`:
  - `Math.floor` r: `-4`.
  - `Math.ceil`  r: `-3`.
  - `Math.round` r: `-4`.
  - `Math.trunc` r: `-3`.

**Q66.** What does `num.toFixed(n)` return (what type?), and what potential pitfall does it have with rounding?
**Answer:**
It returns string representations of number using fixed-point notatino.
Pitfal may be caused by computer inability to store precise decimal 
fractions so for example `0.3.toFixed(17)` r: `0.29999999999999999`.

**Q67.** Compare `isNaN(val)` vs `Number.isNaN(val)` and `isFinite(val)` vs `Number.isFinite(val)`. Which ones perform type coercion?
**Answer:**
Global functions `isNaN` and `isFinite` do type coercion while
static Number methods do not.

**Q68.** How do `parseInt` and `parseFloat` work on strings like `"100px"` and `"a123"`, and why should you always pass the second `radix` argument to `parseInt`?
**Answer:**
Both will return `100` for `"100px"` and `NaN` for `"a100"`.
Passing radix argument will prevent parseInt from interpritate strings
like `"0xff"` as hexademical input.

**Q69.** How do you convert a number `255` to a hexadecimal or binary string representation?
**Answer:**
`Number(255).toString(16)` and `Number(255).toString(2)`.

**Q70.** Are strings in JavaScript mutable or immutable? What happens if you try `str[0] = "H"`?
**Answer:**
In JS strings are immutable so attempt to set `str[0] = "H"` will throws.

**Q71.** Compare `str.indexOf(substr, pos)` and `str.includes(substr, pos)`. What is the classic `if (str.indexOf("Widget"))` trap?
**Answer:**
`indexOf` returns index number while `includes` boolean. The trap is if 
index of `"Widget"` is equal to `0` then if statement will be skipped
as `0` considered falsy value.

**Q72.** Compare `str.slice(start, end)`, `str.substring(start, end)`, and `str.substr(start, length)` regarding negative arguments and swapped `start > end`.
**Answer:**
`slice` don't swap argumetns and handles negative indexes are counted from
the end, if `start <= end` then `""` is returned.
`sbustring` consider negatives as zero and swap arguments if `end` is less
than `start`.
`substr` is recomended for internal use and its uses first param as 
starting index and counts negative `start` from the end, second argument
is substring length.

**Q73.** Explain UTF-16 surrogate pairs in JavaScript strings: why does `"𝒳".length` equal `2`?
**Answer:**
Since unicode charset is much bigger then used in JS utf-16, the extra
characters are stored in "surrogate pairs", which are pairs of 16-bit code
units that represent a single character.

**Q74.** How does `str.localeCompare(str2)` work, and what do its negative, zero, and positive return values mean?
**Answer:**
It compares `str` vs `str2` lexicographically and returns negative if `str` 
is less, 0 if equal and positive if bigger that `str2`.

**Q75.** Why is an Array in JavaScript technically a special kind of object, and what breaks engine optimizations if you treat an array like a plain object (e.g., `arr.foo = 1` or sparse holes)?
**Answer:**
Array considered as object where all its elements are stored in subsiquent
order, engines are rely on this attribure whe perform optimizations. So,
if we write data in sparse manner, it curriupts the structure that engine
needs to do it's optimizations.

**Q76.** Compare the time complexity and behavior of `push`/`pop` vs. `shift`/`unshift` on JavaScript arrays.
**Answer:**
`push/pop` operations much faster then `shift/unshift`, as they 
just add or remove element to/from the end of an array while rest elements
stay untouched. On the other hand `shift/unshift`, do the same but in the 
start of array so all rest elemetns of the array should be be shifted
to/from the array start. 

**Q77.** How does the `array.length` property behave when you manually decrease it (`arr.length = 2`) vs. increase it?
**Answer:**
If decreased that entries over that index becomes undefined. If increased
then the new empty elements with undefined value become available in that 
array.

**Q78.** What does `new Array(3)` create vs `new Array("3")`?
**Answer:**
First will create an arry with 3 empty elements, while second,
array with one element which is `"3"`.

**Q79.** Why should you avoid `for..in` when iterating over arrays, and prefer `for..of` or standard `for` loops?
**Answer:**
`for..in` was designed for generic objects and performs 10-100 times 
slower with arrays.

**Q80.** Compare `arr.splice(start, deleteCount, ...items)` and `arr.slice(start, end)`: which mutates the original array, and what does each return?
**Answer:**
`splice` mutates original array and returns array of removed elements, while
slice returns subarray in cpecified index range.

**Q81.** Compare `arr.indexOf(NaN)` vs `arr.includes(NaN)`. Which one successfully finds `NaN`?
**Answer:**
`includes` is able to successfully find the `NaN`, while `indexOf`
returns `-1`.

**Q82.** Explain how `arr.find`, `arr.findIndex`, and `arr.filter` differ in what they return when matches exist vs. when no match is found.
**Answer:**
`find` is findes and returns an element or `undefined`.
`findIndex` returns index or `-1` in case of failure.
`filter` returns all elements that pass the filter test or empty arry.

**Q83.** What happens if you call `arr.sort()` with no comparator function on `[1, 2, 15]`? Write the standard numeric ascending comparator.
**Answer:**
It will be sorted to `[1, 15, 2]` as by default sort uses coercion to string
and lexicographical comparison.

**Q84.** Explain `arr.reduce((acc, item, index, array) => ..., initialValue)`. What happens if `initialValue` is omitted on an empty array?
**Answer:**
`reduce` uses reducer function to convert an array to a single value.
If `reduce` is called on empty array, then error wil be throwh.

**Q85.** How do you reliably check if a value is an Array, and why does `typeof []` not help?
**Answer:**
`includes` allows to check if value is in array.
`typeof []` will return `"object"`.


**Q86.** What makes an object "iterable" in JavaScript? Describe the `Symbol.iterator` protocol (`next()` returning `{ done, value }`).
**Answer:**
Object is "iterable" if it has `[Symbol.iterator]` method
which returns an object, that implements `next` method wchich returns object
of form {done: boolean, value: any} on ech subsequent call.
Or simply use "generator" function with `yield`.

**Q87.** What is the difference between an **iterable** and an **array-like** object? How does `Array.from(obj, mapFn)` handle both?
**Answer:**
"Array-like" object is that has `length` property and subsequent numeric keys
starting from `0`.

**Q88.** Compare `Map` and plain `Object`: list three key differences (key types, key ordering, size retrieval).
**Answer:**
Key types any vs string and symbol.
Ordering, deterministic order (as inserted) vs numeric are reordered and
other in order as specified.
Size retreival `size` prop vs `Object.keys(obj).length`.

**Q89.** How does `Map` test key equality (SameValueZero)? Specifically, how does it treat `NaN` as a key?
**Answer:**
Map consider `NaN === NaN` is true. And `NaN` is a valid key for Map.
Same-value-zero threating `-0 === 0` and `NaN === NaN` as true.

**Q90.** How do you convert a plain object to a `Map`, and a `Map` back to a plain object?
**Answer:**
`let map = new Map(Object.entries(obj));`.
`let obj = Object.fromEntries(map.entries());`.

**Q91.** What is a `Set`, what happens when you `.add()` a duplicate value, and how do `set.keys()` and `set.entries()` behave for compatibility with `Map`?
**Answer:**
Attempt to add duplicated value to `Set` is silently ignored.
`set.keys` and `set.entries` return value in place of key for compatibility
with `Map`.

**Q92.** Explain `WeakMap` and `WeakSet`: what types can their keys/values be, why are they not iterable (no `.keys()` or `.size`), and what is their primary use case?
**Answer:**
Both are hold "weak reference" to a key object so it may be g-collected
once lose outer referenses. Only objects are allowed as keys for WeakMap. 
They don't have `keys` or `size` as weak referensed object may be g-collected
at any time, so it would tend to non-deterministic behavior. 
Weak containers used in function caching, or as object's meta-data storage.
so objects data being vanished as soon as object itself became g-collected.

**Q93.** Compare `Object.keys(obj)`, `Object.values(obj)`, and `Object.entries(obj)` vs `map.keys()`, `map.values()`, `map.entries()` in terms of return types (real Array vs. Iterable) and Symbol handling.
**Answer:**
Object static methods return array while `Map.prototype` methods return
`Iterator` object. Also `Symbols` are ignored by `Object` and enumirated
by `Map`.

**Q94.** Explain Array and Object destructuring assignment, including default values, renaming (`{ width: w }`), rest pattern (`...rest`), and nested destructuring.
**Answer:**
```JS
  let arr = ["Hello", "my", "dear", "friend"];
  let obj = {name: "Nikita", age: 23, isAdmin: false};
  console.log("arr: ", arr);
  console.log("obj: ", obj);
  
  // Array destructuring
  let [first, second, third, fourth] = arr;
  console.log(`destructured arr: ${first}, ${second}, ${third}, ${fourth}`);
  
  // Object desctructuring
  let { name, age, isAdmin } = obj;
  console.log(`destructured obj: ${name}, ${age}, ${isAdmin}`);
  
  // Array destructuring with "rest"
  let [foo, ...rest] = arr;
  console.log(`destructured rest for arr: ${rest}`);
  
  // Object destructuring with "rest"
  ({ name, ...rest } = obj);
  console.log(`destructured rest for obj: ${Object.keys(rest)}`);
  
  // Array destructuring with default value
  let [one, two = "two"] = [1];
  console.log(`default value for arr: ${two}`);
  
  
  // Object destructuring with default value
  ({ name = "NA", age } = {age: 12});
  console.log(`default value for obj: ${name}`);
  
  // Object destructuring with renaming
  let login;
  ({ name: login = "Unknown", age } = {age: 12});
  console.log(`default value for obj: ${login}`);
  
  // Object destructuring with renaming and default value
  ({ name: login = "Unknown", age } = {name: "god", age: 12});
  console.log(`default value for obj: ${login}`);
  
  // Object destructuring with nested properties
  let {
        internals: { dickLength },
        hidden: { realAge = 33 } = {} 
      } = {
        internals: { dickLength: 23 }
      };
  console.log(`nested prop: ${dickLength}, ${realAge}`);
```

**Q95.** Why does `{ a, b } = { a: 1, b: 2 }` as a standalone statement (without `let`/`const`) throw a `SyntaxError`, and how do you fix it?
**Answer:**
When line starts from opening brace it considered a code block. To fix it,
jsut wrap the expression into parantheses.

**Q96.** In `new Date(year, month, date, ...)`, what is the valid range for `month`, and what does `date.getDay()` return for Sunday vs. Saturday?
**Answer:**
Valid range for month is (0-11 inclusive). 
`date.getDay` returns weekday number in ragne 0-6, for Sunday it will be `0`
and for Saturday `6`.

**Q97.** Explain Date autocorrection (e.g., setting `new Date(2026, 0, 32)` or `date.setDate(0)`).
**Answer:**
In case of over/underflow, corresponding partition updates automatically.
For `new Date(2026, 0, 32)` date will be set to "2026-Feb-1". 
For `date.setDate(0)`, month partition will be set to previous month, and 
day will be set to last day of updated month. 

**Q98.** What does `Date.now()` return, and why is it faster than `new Date().getTime()` for benchmarking?
**Answer:**
`Date.now()` imidiately returns timestamp while `new Date().getTime()` 
creaes object first, then `getTime` is called which returns timestamp.
So in situation when many timestamps is needed, create an object
for each call causes overhead.

**Q99.** What types of data are valid in JSON, and what happens to `undefined` properties, functions, and `Symbol` keys when calling `JSON.stringify(obj)`?
**Answer:**
Json valid data types are null, boolean, numberi (NaN, +/-Infinitiy 
are converted to null), string, object.
`undefined`, function, Symbol properties are ignored.

**Q100.** What do the `replacer` and `space` parameters of `JSON.stringify(value, replacer, space)` and the `reviver` parameter of `JSON.parse(str, reviver)` do?
**Answer:**
`replacer` is an array of allowed `keys` (string or num), or `replacer` 
function that takes `key` and `value` of each property (including object
itself with empty key and value refering to the object), returns value or 
undefined in case wether value should be stringified or skipped.
`space` argument represents character that will be used for indentation,
and commands to produce formatted multiline output.
`reviever` does the same as `replacer` but in reverse, it's restoring
particular data from string values.

---

## Part 4: Advanced Working with Functions (Q101–Q130)

**Q101.** Explain recursion: what are the "base case" and "recursive step", and what is the maximum recursion depth limitation in JS engines?
**Answer:**
"Base case" refers to scenario when function can produce result witout 
subsequent recursive calls. While "recursive step" is a process of 
decomposition of task to simpler subtask and passing it as an argument
for recursive call. Maximum recursion depth limmited by engines is 10k.

**Q102.** Explain the Execution Context and the Call Stack during recursive function calls. What memory cost does recursion have compared to a loop?
**Answer:**
Execution context is a current call local vaiables, current this and 
other data stored and pushed to "execution context stack" before
subsiquent nested call. After function has returned, its context 
being removed from the stack. In comparison with loop, recursive calls
create a new context for each iteration, while loops use the same one.

**Q103.** Compare Rest parameters (`function sum(...args)`) and Spread syntax (`Math.max(...arr)`). Where must the rest parameter appear in a function signature?
**Answer:**
Rest params should be located at the end of a parameter list of a function.
Spread syntax allows to extract array elements to separate parameters, while
"rest" param packs all extra arguments to an array.

**Q104.** Compare the old `arguments` object with rest parameters `...args`: is `arguments` a real array, and do arrow functions have their own `arguments`?
**Answer:**
`arguments` is a special array-like object, holdins all function arguments.
As `arguments` is jsut array-like, it does not provide array methods like
`map`, `find`, `sort` etc.
Arrow functions don't have `arguments` object.

**Q105.** Define a **Lexical Environment** in JavaScript. What are its two internal components (`Environment Record` and reference to outer lexical environment)?
**Answer:**
"Lexical environmetn/scope" is a special internal object used by script/
function/code-block to store local vars and params as long as reference to
outer "lexical environment". Outer lexical scope is one that holds 
environment data of calling, outer code.

**Q106.** Explain step-by-step how variable resolution works when a function accesses an outer variable (inner-to-outer lookup).
**Answer:**
First, variable is being looked in local lexical scope and in case of fail
the outer lexical scope is searched for this variable. Process continues 
till the variable is found or referense to outer context is `null`, means 
that top level scope was unsuccessfully searched.

**Q107.** What is a **Closure** in JavaScript? Are all functions in JavaScript closures, and how does `[[Environment]]` work?
**Answer:**
In JS all functions are closures. Means that every function has access
to outer lexical environment even after outer function has return.
Nested function's lexical scope has a `[[Environment]]` property that
holds lexical environment of outer function after it (outer) was returned.

**Q108.** If an inner function is returned and kept alive, when are unused outer variables garbage collected in modern V8?
**Answer:**
V8 optimizations allow to track and remove unused outer variables even if 
they're still reachable from nested lexical scope.

**Q109.** List three major differences between `var` and `let`/`const` (scoping, hoisting/TDZ, global object property).
**Answer:**
Scoping: `var` global/function vs `let/const` block.
Hoisting/TDZ: `var` hoisted and inited as undefined vs `let/const` hoisted
but throws on access before init.
Global object property: `var` creates property in global object vs `let/const` lives in global lexical scope.
Redefinition reassignment: `var` allows both vs `let` allows only 
reassignment vs `const` allows neither.

**Q110.** Explain the Temporal Dead Zone (TDZ) for `let` and `const`.
**Answer:**
When defined `let/const` are hoisted to the top of the block but,
can not be accessed before initialization.

**Q111.** What is an IIFE (Immediately Invoked Function Expression), why was it used historically with `var`, and what are the four syntax ways to write one?
**Answer:**
It was used to not allow `var` variable to leak to global scope.
4 ways to frite IIFE:
  1. `(function() {...})();`.
  2. `!function() {...}();`.
  3. `void function() {...}();`.
  4. `(function() {...}())`.

**Q112.** What is the global object (`globalThis`), and what variables/functions attach to `window` in browsers?
**Answer:**
In browser it's a `window` and `var` are attached to it as propertes. Also 
global scope functions are attached to it as methods. `globalThis` is a 
global object for node. Variables declared inside the ES-modules are live
in module scope and do not create props on global object.

**Q113.** Explain Function Objects: what do `fn.name` and `fn.length` return? Does `fn.length` count rest parameters?
**Answer:**
`fn.name` returns name of the function given during the declaration.
`fn.length` returns count of function parameters, rest param is not counted.

**Q114.** What is a Named Function Expression (NFE, e.g., `let sayHi = function func(who) { ... }`)? Where is `func` visible, and why is it useful?
**Answer:**
Named function expressions allow recursive calls as the name of the function is wisible inside that exact function. Also name is assigned to 
variable that holds reference to the function expression.

**Q115.** How does `new Function([arg1, arg2, ...], functionBody)` create a function, and what is unique about its `[[Environment]]` lexical scope?
**Answer:**
It creates function using first argument as arguments list for future 
function, and function body created from string which is second argument.
lexical scope is accessable the same way as with normal function defenition.

**Q116.** Compare `setTimeout(fn, delay)` and `setInterval(fn, delay)`. Why is nested `setTimeout` often preferred over `setInterval` for fixed delays between executions?
**Answer:**
`setTimout` runs `fn` argument only once and `setInterval` runs it 
continously after interval untill its cleared.
`setInterval` do not wait untill current task is finished so it schedule
next run anyway which can cause in task overlaping. Nested `setTimeout` 
naturaly stoped by exception, its just not reschedules. `setTimeout` is
simpler to stop by conditino (return without reschaduling).


**Q117.** What is the minimum delay clamping for nested timers in browsers, and what does `setTimeout(fn, 0)` actually accomplish?
**Answer:**
For intervals less than 4ms after nesting reaches 5 level, delay is forced to be set to 4ms.

**Q118.** Explain the Decorator pattern in JS: write a caching/memoization decorator `cachingDecorator(func)` and explain why `func.call(this, x)` is required for object methods.
**Answer:**
The decarator is a function that takes another function as its argument
and returns wrapper function that takes same number of arguments, does 
its work and using original function, the nreturns results. It allows to
extend function functional without modification of the function itself.
`fn.call(this, x)` required to provide `this` of wrapper to traget function
so it can work normally as object's method.

```JS
// Caching/memoization
function cacheDecorator(fn) {
  const cache = new Map();
  return function wrapper(userId) {
    let result = cache.get(userId);

    if (result === undefined) {
      result = fn.call(this, userId);
      cache.set(userId, result);
    }

    return  result;
  }
}
```

**Q119.** Compare `func.call(context, arg1, arg2)`, `func.apply(context, args)`, and `func.bind(context, arg1)`. Which one executes immediately vs. returns a new bound function?
**Answer:**
`call` takes list of variable number of arguments, `apply` takes array
of argumetns. Both run immidiatley. `bind` saves context into `func` `this`,
so it can be passed as callback and still work as expected.

**Q120.** What is "method borrowing" (e.g., `[].join.call(arguments)`)?
**Answer:**
Is a way that allows to use a method of a one object on another that does 
not have that method. 

**Q121.** How do you solve the "losing `this`" problem when passing an object method as a callback to `setTimeout(user.sayHi, 1000)`? Give two solutions.
**Answer:**
`setTimeout(user.sayHi.bind(user), 1000)`.
`setTimeout((...args) => user.sayHi(...args), 1000)`.

**Q122.** Can a function bound with `fn.bind(ctx1)` be re-bound with `.bind(ctx2)` or `.call(ctx2)`? Why or why not?
**Answer:**
Bind chaining will not work out if it what is mentioned here, as it 
remembers only first bound this. But if need to create second binding object
we may start over from the original function.

**Q123.** What happens to custom properties attached to a function (like `fn.test = 5`) after calling `let bound = fn.bind(null)`?
**Answer:**
The `bound` will not has those proerties as its function-like object result
og binding `fn` with `this` set to `null`.

**Q124.** Explain **Partial Application** using `func.bind(null, arg1)` vs. a custom `partial(func, ...argsBound)` helper that preserves dynamic `this`.
**Answer:**
`bind`creates binding that can not be chage later and `partial` returns 
wrapper function that passes `this` to the target function dynamically.

**Q125.** Why can't you bind `this` on an arrow function using `.bind()`, `.call()`, or `.apply()`?
**Answer:**
Arrow functinos have no `this` so there is no to bind to.

**Q126.** What is currying (`curry(f)` transforming `f(a, b, c)` into `f(a)(b)(c)`), and what is required of the function's arity (`fn.length`) for standard currying to work?
**Answer:**
Currying is a transformation of function fn(a, b, c) to fn(a)(b)(c).


**Q127.** Why does calling a function inside a `for` loop with `var i` print the final value of `i` in `setTimeout` callbacks, whereas `let i` prints each iteration's value?
**Answer:**
As `let` has block scope it lives in block lexical context which stored by 
callback on time it's created and then accessed later when `setTimout` run
after main script execution. But `var` has global scope and can be redefined
so each eteration rewrites global/function variable which later accessed by 
a the calback.

**Q128.** What happens when `setTimeout` is passed a string instead of a function (`setTimeout("alert(1)", 1000)`), and why is it discouraged?
**Answer:**
Legacy behavior from eraly Web.

**Q129.** How do you cancel a scheduled `setTimeout` or `setInterval`?
**Answer:**
`clearTimout(id)` and `clearInterval(id)`.

**Q130.** In `func.apply(context, args)`, what types of objects can `args` be in modern JavaScript?
**Answer:**
Array, array-like, iterable.

---

## Part 5: Object Properties Configuration & Prototypes, Inheritance (Q131–Q160)

**Q131.** List the three property descriptor flags for a normal data property, and state their default values when created via `{ key: val }` vs. `Object.defineProperty`.
**Answer:**
3 descriptor flags are: `writable`, `enumirable`, `configurable`.
When created via key/value all set to `true` vs `false` when created 
with `Object.difineProperty`.

**Q132.** What does `Object.getOwnPropertyDescriptor(obj, propertyName)` return?
**Answer:**
It returns descriptor object for property with `propertyName` of `obj`.

**Q133.** Explain the exact effects of setting `writable: false`, `enumerable: false`, and `configurable: false` on a property.
**Answer:**
`writable: false` makes property read-only and will throw on rewrite 
attempt.
`enumerable: false` hides property for loops and `Object.keys/values/entries`.
`configurable: false` prevents property from being deleted or descriptor
being modified.


**Q134.** Once `configurable: false` is set on a property, what is the ONE change still allowed on a data property, and why is `configurable: false` a one-way road?
**Answer:**
Porperty value still can be updated. It is the one way road as it prevents 
future descriptor updates including the `configurable` flag.

**Q135.** Compare `Object.preventExtensions(obj)`, `Object.seal(obj)`, and `Object.freeze(obj)` along with their corresponding check methods (`Object.isExtensible`, `Object.isSealed`, `Object.isFrozen`).
**Answer:**
`Object.preventExtensions(obj)` prevents creation of a new properties.
`Object.seal(obj)` prevents creation/deletion of a properties.
`Object.freeze(obj)` prevents creation/deletion/update of properties (
object props are still mutable).
(`Object.isExtensible`, `Object.isSealed`, `Object.isFrozen`) are used to 
check against above configurations.

**Q136.** Distinguish between **Data Properties** and **Accessor Properties** (`get` and `set`). Which descriptor keys are mutually exclusive between them?
**Answer:**
`get/set` and `writable/value` are mutually exclusive. The "Accessor Properties" has no `writable` and `value` but has `get` and `set` instead.

**Q137.** How can getters and setters be used as wrappers over "real" internal properties (e.g., `_name`) to enforce validation?
**Answer:**
Say we can prevent non alpabetic characters to be used in user name:
```JS
const user = {
  _name: "N/A",
  get name(n) {
    if (check(n)) return;

    this._name = n;

    function check(str) {...}
  }
}
```

**Q138.** What is `[[Prototype]]` in JavaScript, and how does prototypal inheritance resolve property reads (`obj.prop`) vs. property writes (`obj.prop = val`)?
**Answer:**
`[[Prototype]]` is a special internal property that holds reference to
the objects prototype or `null`.
If we want read or write the object's property JS looking in that object 
first, in case of fail it search in that objects proptotype, the cicle 
continues untill property found or `null` prototype is found.


**Q139.** What happens when writing to a property (`rabbit.isSleeping = true`) if an accessor property (`set isSleeping(val)`) exists on the prototype vs. a normal data property?
**Answer:**
If normal data property exists it will be set if no then js will use prototype's setter.

**Q140.** When a method inherited from a prototype is called on a child object (`rabbit.walk()`), what is `this` inside `walk()`?
**Answer:**
This refers to exact object on which method is called.

**Q141.** How does `for..in` behave with inherited properties vs. `Object.keys(obj)`? How does `obj.hasOwnProperty(key)` filter them?
**Answer:**
`for..in` iterates over inherited properties, while `Object.keys` ignores
them. `obj.hasOwnProperty` ignores inherited properties.

**Q142.** Where does `Object.prototype.hasOwnProperty` live in the prototype chain, and why doesn't `for..in` list `hasOwnProperty` itself?
**Answer:**
As prototypes offer methods for their children the prototype itself which
lives in `__proto__` stays hiden as it's descriptor has `enumirable: 
false`. 

**Q143.** Explain `F.prototype` on constructor functions: when is `F.prototype` used to set `[[Prototype]]`, and what happens if you overwrite `F.prototype` *after* creating instances?
**Answer:**
`F.prototype` on constructor is set to prototype which becomes the prototype
of newly created object. If you overwrite the `F.prototype` after object creation then future `instanceof` operations will fail as they use the 
`F.prototype === Object.getPrototypeOf(obj)` under the hood.


**Q144.** What is the default value of `F.prototype` on every newly declared function `F`, and what happens if you replace `F.prototype = { ... }` without preserving `constructor`?
**Answer:**
The default prototype is `Object` and if constructor not preserved it will
point to `Object` constructor.

**Q145.** Trace the full prototype chain of an array `[1, 2, 3]` and a function `function f() {}` up to `null`.
**Answer:**
Both has Object as their prototype so:
[1, 2, 3] -> Array -> Object -> null.
f -> Function -> Object -> null.

**Q146.** Why do primitives like `"hello"` or `42` seem to inherit methods from `String.prototype` and `Number.prototype`, and where do `null` and `undefined` sit regarding prototypes?
**Answer:**
When primitive accessed via dot notation that primtive Wrapper objecct is 
created to provide the functionality, then its immidiatly vanished.
`null` and `undefined` are true primitives by design so they're has no 
trapper object.

**Q147.** Why is modifying native prototypes (polyfilling vs. adding arbitrary custom methods like `Array.prototype.myMethod`) generally considered a bad practice except for standard polyfills?
**Answer:**
As it may cause long going, hard tracable bugs as native prototypes are in
use by too many objects.

**Q148.** Why are `__proto__` getter/setter considered outdated, and what are the modern standard methods to get, set, and create objects with a specific prototype?
**Answer:**
Even though `__proto__` is supported by all modern browsers and node it is 
not part of specification. It still may be used in object definition letiral
when creating a new object. Prefered static methods that should be used 
instead of `.__proto__` are: `Object/Reflect.getPrototypeOf`, `Object/
Reflect.setPrototypeOf` and `Object.create`.

**Q149.** Explain the "very plain" object pitfall when using `{}` as a user-controlled key-value dictionary (`obj["__proto__"] = ...`), and how `Object.create(null)` solves it.
**Answer:**
When using `{}` to create the "very-plain" object it still has 
`[[Prototype]]` set to `Object` so it has properties inherited and not 
accessable for writing. Use `Object.create(null)` instead, as it
creates "pure dictionary object" without prototype and absolutley all keys available for writing.

**Q150.** What methods are missing on an object created via `Object.create(null)` (e.g., `toString`, `hasOwnProperty`), and how do you safely check own properties on such an object?
**Answer:**
Among missing properties are: `constructor`, `__proto__`, `valueOf`.
Own properties can be checked by `Object.getOwnPropertyDescripotors`.

**Q151.** Can a prototype chain form a circular reference? What error does JavaScript throw if you attempt to create a prototype cycle?
**Answer:**
No, the JS throws TypeError on attempt to set cyclic prototype value.

**Q152.** What can `[[Prototype]]` be set to (valid types), and what happens if you try to assign a primitive like `obj.__proto__ = 5`?
**Answer:**
It only can be set to an object and primitives are will be silently ignored.

**Q153.** How do you perform a shallow clone of an object that preserves both its `[[Prototype]]` and all property descriptors (including getters/setters and non-enumerable properties)?
**Answer:**
`const clone = Object.create(obj, Object.getOwnPropertyDescriptors(obj));`

**Q154.** What happens if an inherited property has `writable: false` on the prototype and you try to assign `child.prop = "new"` in strict mode vs. non-strict mode?
**Answer:**
Silently ignores new value in slope mode vs throw TypeError in strict mode.


**Q155.** Explain method borrowing from `Array.prototype` to array-like objects (e.g., `obj.join = Array.prototype.join`). Why does it work?
**Answer:**
As `join` internally uses `this` it's will be work the same way while
being called on array-like object. On the other hand it breaks the principle
that you shoud not know inner function implementation to used (open/closed 
pricnciple) so I concider it as bad practice.

**Q156.** In `Object.create(proto, [descriptors])`, how is the second argument structured?
**Answer:**
Thes second argument is an array of future object propertie descriptors,
where each descriptor of form: for "data" props `{value:any, writable:bool,
enumirable:bool, configurable:bool}`; for "accessors" `{get:function, get:
function, enumirable:bool, configurable:bool}`.

**Q157.** What is the prototype of `Object.prototype` itself?
**Answer:**
The `Object.prototype` is a base prototype so it's own prototype is `null`.

**Q158.** If `animal` has `eat()` and `rabbit` inherits from `animal`, what happens if `rabbit.eat()` executes `this.full = true`? Which object gets the `full` property?
**Answer:**
On write, the target property will be created on child (object on which
function is called) object if not existing on it. Parent's props are
for read only operations.

**Q159.** Compare `Object.getOwnPropertyNames(obj)`, `Object.getOwnPropertySymbols(obj)`, and `Reflect.ownKeys(obj)`.
**Answer:**
`Reflect.ownKeys` returns array of all object own string and symbolic keys.
including numirable and not numirable. `getOwnPropertyNames/Symbols` 
utilize `ownKeys` to get all keys then just filter out to string values for 
`getOwnPropertyNames` and to symbol values for `getOwnPropertySymbols`.

**Q160.** What is the difference between `F.prototype` and `Object.getPrototypeOf(F)`?
**Answer:**
The `Object.getPrototypeOf(F)` will return the prototype of `F` which is
`F.__proto__` and as we know the `F.prototype` refers to object which
will become the prototype of the future objects created with `new F()`.

---

## Part 6: Classes, Error Handling, Promises & Async/Await (Q161–Q200)

**Q161.** How is a `class MyClass { ... }` structured under the hood in JavaScript, and how does it differ from a regular constructor function (strict mode, `[[IsClassConstructor]]`, method enumerability)?
**Answer:**
It starts with keyword `class`, the body of class has seamless structure
with object body literal, thus it has fields in form `name = value;`. So
fields are sparated with colomn, not comma. Under the hood `class` keyword
kreates constructor with the same name as class itself (which can not be 
used without `new`), then it creates an object with methods declared 
in class as that constructor `.prototype`. 
All inner class code is automatically enables "strict" mode;  
`[[IsClassConstructor]]` is an internal js function's slot shows ether
function is class constructor or not, if it is then can not be called 
without `new`; methods stored in constructor prototype are non-enumirabel.

**Q162.** Explain `class` inheritance with `extends` and `super`: why must a derived class constructor call `super(...)` before accessing `this`?
**Answer:**
If class is extended by parent class it's constructor got `[[ConstructorKind]]: "drived"` which say to JS that this constructor sould 
not create an object by itself but `super` constructor should do it instead.
`super` holds the pointer to the class being extended, it allows to call
super-class constructor and access its methods and properties.


**Q163.** Explain the difference between `super.method()` and `super(...)`, and why arrow functions inside methods have no own `super` (taking it from the outer function).
**Answer:**
`super()` - calls parent constructor.
`super.meth()` - calls parent method.
Arrow functions does not have own `this`, `arguments` and `super` as 
shoud not be used as methods or constructors by Ecmascript specification.
Instead arrow functions `take` this and `super`  from the outer lexical
environment and dont change it during the lifetime.

**Q164.** Explain the **Class Field overriding trap**: why does accessing an overridden class field inside a parent constructor read the parent's field value instead of the child's?
**Answer:**
Inside a class, accessing an overriding class field read the parent's field
value but in case with methods it works as expected, and redefined child's
method is read.

**Q165.** How does `[[HomeObject]]` enable `super.method()` to work reliably across multi-level inheritance hierarchies without infinite recursion?
**Answer:**
`[[HomeObject]]` of mehod's function object holds reference to an object 
letiral or class prototype where method was defined, and when `super.x` is 
evaluated, the engine looks up `x` starting from `Object.
getPrototypeOf(homeObject)` while binding `this` to current receiver.

**Q166.** What are `static` methods and `static` properties in a class, where are they stored, and are they inherited by subclasses (`ChildClass.staticMethod()`)?
**Answer:**
That the properties and methods that belongs to class as whole. They stored
on class constructor object.

**Q167.** Compare protected (`_prop` convention with getters/setters) vs. truly private (`#prop`) class fields and methods. Can `#prop` be accessed via `this['#prop']` or by subclasses?
**Answer:**
Privatr props can not be accessed via square brackets. protected 
(conventional properties) allows to use them in subclasses and control 
usage with verification using accessors. Also private props are almost not 
used in prod code in compliment of TS `private` and `protected`.

**Q168.** How can you extend built-in classes like `Array` (`class PowerArray extends Array`), and what does `static get [Symbol.species]()` control?
**Answer:**
Classes can be extended by using `extend` keyword. `[Symbol.species]()` is
a static getter that provide a constructor that may be looked up by derived 
class instance when it shoud return a copy of an object but dont wont to 
create same type as itself and provides super class constructor instead.
DEVELOPERS LOOK HOW TO DEPRICATE `[Symobl.species]()` GETTER.

**Q169.** How does the `instanceof` operator work (`obj instanceof Class`), and how can `static [Symbol.hasInstance](obj)` customize its behavior?
**Answer:**
It checks wheter `obj` is an instance of a `Class` or not, and returns `bool`
as a result. `static [Symbol.hasInstance](obj)` is looked up on the `Class`
and if it implemented then used to perform a check.

**Q170.** What happens to `obj instanceof Class` if `Class.prototype` is replaced after `obj` was instantiated?
**Answer:**
If no `[Symbol.hasInstanceOf]` implemented, then `false` will be returned.

**Q171.** Explain the **Mixin** pattern in JavaScript (e.g., `Object.assign(User.prototype, sayHiMixin)`). Why does JS use mixins instead of multiple class inheritance?
**Answer:**
Mixins are used for composition as in js object can not inherit from the multiple classes.

**Q172.** How does `try..catch` work, and can `try..catch` catch syntax errors (parse-time errors) or asynchronous errors inside a `setTimeout` callback?
**Answer:**
There is `try` block with code and if error accours in that block then script jumps to catch block
providing error object as an argument so error could be handled there.
Only run-time errors are handled by `try..catch` as parse-time errors are unrecoverable.
Async errors can not be caught as async code runs after main script is finished, means that 
`try..catch` construction is already passed.

**Q173.** List the three standard properties of an `Error` object (`name`, `message`, `stack`), and explain what `try { ... } catch { ... }` (optional catch binding) does.
**Answer:**
`name` representing a type of error, `message` - error message string for user created errors,
`stack` is a property for a stack trace.
`try..catch` construct allows to run code in safe environment so if error will be thrown by that
code it then handled by the catch block without terminating the whole script.

**Q174.** Explain the **Rethrowing** technique in `catch (err)`: why should a `catch` block rethrow errors it doesn't know how to handle?
**Answer:**
Rethrowing refers to way when we rethrow preveously caught error, in case we don't know how to
properly hanle it.
Rethrow an unknown error is considered a good parctice as it prevents silent fails which keeps 
script executing in potentially wrong way.

**Q175.** When does the `finally` block execute in `try..catch..finally`, including when `try` or `catch` contains a `return` statement or throws an error?
**Answer:**
The `finally block` executes after all other blocks of the construct. Even if `try` or `catch` returns,
the `finally` block executes then return happens. In case of rethrowing it will be executed and then script will be terminated by the thrown error.

**Q176.** How do you create a custom error class (`class ValidationError extends Error`), and why is setting `this.name = this.constructor.name` important?
**Answer:**
In js custom classes can be created by `extend` keyword. `this.name = this.constructor.name` is 
important as it is used for conditional error processing.

**Q177.** What is the **Wrapping Exceptions** pattern (`ReadError` wrapping low-level `SyntaxError`/`ValidationError` via `this.cause`), and why is it useful in layered architectures?
**Answer:**
It allows to unify simillar low-level errors to more abstract high-level error, and then be handled out
side the function.

**Q178.** What is a `Promise`, what are its three possible states, and why is state settlement irreversible?
**Answer:**
Promise object represents an eventual completion (or rejection) of an asyncronous operation and its
resulting value.
Thre possible states of a promise are: pending, fulfiled, rejected.
The state settlement is irreversible as once promice settles it's triggers registred consumer method to
be pushed to "microtask queue" for futer execution. 

**Q179.** When does the executor function `new Promise((resolve, reject) => ...)` run (synchronously or asynchronously?), and what happens if `resolve` or `reject` is called multiple times?
**Answer:**
Executor runs asyncronously and when it calls it's `resolve` or `reject` functions multiple times
only first has affect and rest are ignored.

**Q180.** Compare `.then(f1, f2)` vs `.then(f1).catch(f2)`: how do they differ when `f1` throws an error or returns a rejected promise?
**Answer:**
In `.then(f1, f2)`: `f1` - resolved handler, `f2` - rejected handler.
`.then(f1).catch(f2)`: `f1` and `f2` plays same role as abowe, but now `f2` will run on
throw in `f1`.

**Q181.** How does Promise chaining work when a `.then` handler returns: (a) a primitive value, (b) another Promise, or (c) a custom "thenable" object?
**Answer:**
In first, the promise will be created and immideately fullfiled. Second returns promise explicitly.
Third, will return thenable which can be used for chaninig.

**Q182.** Explain `.finally(fn)` on a Promise: does `fn` receive arguments, what happens to the resolved value/rejection reason normally, and what happens if `fn` throws or returns a rejected promise?
**Answer:**
`.finally` does the same as `finally` in `try..catch..finally`, it runs no matter the result
of `then` and `catch` methods. Finally argument `fn` does not takes any params, as it shoud not depend
on any produced values.

**Q183.** What happens if a Promise rejects without any `.catch` handler attached? Name the browser `window` event and Node.js `process` event triggered.
**Answer:**
If promese rejects without any `.catch` then so called "unhendled" rejection is heppens. Unhandled
rejections can be processed by browser's `window.addEventListener("unhandledrejection", fn);` and in
node `process.on("unhandledRejection", fn);`.

**Q184.** Compare `Promise.all(promises)` and `Promise.allSettled(promises)` in terms of short-circuiting behavior and the exact shape of their resolved arrays.
**Answer:**
`.all` does short-circuit on first rejected promise.
Resolved arrays for each one has a next shpae:
`.all` - `[v1:any, v2:any, ...]`.
`.allSettled` - `[{ state: "fullfiled/rejectd", value/reason: any/error }, ...]`.

**Q185.** Compare `Promise.race(promises)` and `Promise.any(promises)`, including what happens when all input promises reject in `Promise.any` (`AggregateError`).
**Answer:**
`.race` resolves first settled, no matter fulfilled or rejected,
and `.any` resolves to `AggrigateError` with `.errors` param holding rejections results.

**Q186.** What do `Promise.all([])`, `Promise.allSettled([])`, `Promise.race([])`, and `Promise.any([])` return when given an empty iterable?
**Answer:**
`all`: `[]`.
`allSettled`: `[]`.
`race`: hangs forever (terminated by engine).
`any`: `AggregateError` with `[errors]:[]`.

**Q187.** Why does `Promise.resolve(p)` return the exact same promise reference when `p` is already a `Promise` instance?
**Answer:**
`Promies.resolve` is used to provide seamleas way to get a promise no matter the input were
`promise`, `thenable` or normal value. So for `p` it returns p itself as it is already a `promise`.

**Q188.** What is **Promisification**, and why can a promisified callback function only produce a single result (not multiple calls over time)?
**Answer:**
Is a process of unwrapping of a callback-based function to promise that represents the resulut
of execution of a callback agains internal async operation results. Only single result can be 
provided as Promises allowed to be resolved only once, so all future calls of `resolve/reject` are 
ignored.

**Q189.** Explain the **Microtask Queue** (`PromiseJobs`): when do `.then/.catch/.finally` handlers execute relative to synchronous code and macrotasks like `setTimeout(..., 0)`?
**Answer:**
`.then/.catch/.finally` are being added to `microtask-queue` when the Promise reolves. The
 `microtask-queue` executed after stack of execution contexts (call-stack) is empty. While
 `macrotask-queue` waits for  `microtask-queue` to be empty.

**Q190.** What does the `async` keyword guarantee about a function's return value, whether it returns a primitive, a promise, or throws synchronously?
**Answer:**
It states that function returns promise.

**Q191.** Explain how `await` suspends function execution without blocking the main JS thread, and what `await` does when given a non-promise value or a custom thenable.
**Answer:**
It wraps all code below to  `microtask-queue` and wraps wiaits until its right argument will be settled
then returns the value or throw and error depending on `resolved/rejected` state of settled argument.
If non-promise value is provided to await it wrapped to immidiatly resolved promise, in case with
`thenable`: `then` is called with auto-provided `onFulfilled, onRejected` methods.

**Q192.** How do you handle errors in `async/await` functions (`try..catch` inside vs `.catch()` on the returned promise), and what is the difference between `return await p` and `return p` inside a `try` block?
**Answer:**
`async/await` errors hendled with `try..catch` construct. `return await p` returns resolved value,
while `return p` returns promise, so in second scenario rejceciton wil not be caught
as promise will be settled after `try..catch` is already left.

**Q193.** Why is `await` inside a `for..of` loop sequential, and how do you execute multiple async operations concurrently using `Promise.all` with `async/await`?
**Answer:**
`await` is sequential inside a `for..of` as it pauses the main script execution untill promise is not
settled, so we have sitation where each of promises shoud wait until previous resolved to be created 
and runned. On the other hand `Promise.all` allows to create array of promises and the run them all
concurently, so each one dont have to wait any other to be created and processed.

**Q194.** What happens if you pass an `async` callback to `arr.forEach(async (item) => { ... })`? Why doesn't `forEach` wait for the promises?
**Answer:**
`async` functions returns promise and, as it's not `await`ed then loop don't pauses.
`async` functions pause execution only when called with `await`.

**Q195.** In what environments is top-level `await` allowed, and what happens if you use top-level `await` in a classic non-module `<script>` tag?
**Answer:**
`await` is allowed only in `async` and modules, or `SyntaxError` thrown.

**Q196.** Explain Generator functions (`function* gen()`): what does calling `gen()` return, and how does `generator.next(arg)` exchange values both ways with `yield`?
**Answer:**
Generator functions prowide convinient way to create iterators.
Example: ```JS
  {
    *[Symbol.iterator]() {
      // Use yield here
    }
  }
```
Generator functions return generator object which has `next` method which returns
`{ value:any, done:boolean }` object on each run.
`generator.next(arg)` passes arg to the next `yeald` so it could be used to produce future results.

**Q197.** Are generators iterable? What happens to the final `return value` of a generator when iterated with `for..of` or `[...gen()]`?
**Answer:**
Yes, generators are iterable and final return value is ignored by `for..of` and spread.

**Q198.** What is generator composition (`yield* otherGen()`), and how do `generator.throw(err)` and `generator.return(val)` control a paused generator from outside?
**Answer:**
`yield* otherGen` allows to delegate to execution to `otherGen`. `throw` used to pass error from 
the outside code back to generator to be handled with `try..catch`. `return` finishes generator
at current suspended position.

**Q199.** Compare synchronous iterators (`Symbol.iterator`) and asynchronous iterators (`Symbol.asyncIterator`), and explain how `for await (let item of asyncIterable)` works.
**Answer:**
`Symbol.iterator` vs `Symbol.asyncIterator`, second allows `async` iterators while first do not.
`for await (let item of asyncIterable)` allows to loop over `async` iterators.


**Q200.** Explain Async Generators (`async function* gen()`): how do `await` and `yield` combine inside them, and what does `asyncGen.next()` return?
**Answer:**
`async function* gen()` creates async generator that returns promise on `asyncGen.next()` call,
and can use await in combination with `yield`, as `yield await fetch(...`.

