function add(a,b){
    return a+b
}
let result=add(2,3)
console.log(result)

//Anonymous function-->which is a function without a name. It is also called as function expression. It can be assigned to a variable and can be passed as an argument to another function.

let addAnonymous=function(a,b){
    return a+b
}
console.log(addAnonymous(2,3))

//To reduce the code we can use arrow function which is a shorter syntax for writing anonymous functions. It is also called as fat arrow function. It can be assigned to a variable and can be passed as an argument to another function.

let sum=(a,b)=>a+b
console.log(sum(2,3))// here sum variable becomes a function and pass the parameters to it and it will return the sum of the parameters.