console.log("Hello World")
//This is a single line comment

/*
This is a multi line comment
*/
let a=10
console.log(a)
console.log(typeof(a))
let b=234.6
console.log(typeof(b))

var c="Hello"
console.log(typeof(c))

let required=true
console.log(typeof(required))
/*
let c="Hello"
let c=a+b
it did not work.Got SyntaxError: Identifier 'c' has already been declared

we can reassign
let c="Hello"
c=a+b
this reassigning works fine
*/
var c=a+b // we cannot redeclare a variable with let or const but we can redeclare a variable with var
console.log(c)
console.log(!required)
const d="Hello"
console.log(d)
/*
const d="Hello"
d="world" //reassigning a constant variable is not allowed.
it did not work.Got TypeError: Assignment to constant variable.
console.log(d)

*/