//Previously it was just class but by adding module.export=class Person{}--> makes this class visible to public so that anybody can import it. Check import.js
module.exports=class Person{
    age=27  //class variable
    get location(){
        return "UAE"
    }

    //can have constructor also
    constructor(firstName,lastName) // first name and lastname is instance variable
    {
        this.firstName=firstName
        this.lastName=lastName

    }
    fullName()
    {
        return this.firstName+this.lastName
    }
}

/*
let person=new Person('Shreenidhi','Shetty')
console.log(person.age)
//person.location() you don't have to give location() because it's a property not a method.
// When get is there before method then that is trated as property not as function.
// you can directly use as person.location
console.log(person.location)
console.log(person.fullName())
/*

class Person{
    age=27
    get location(){
        return "UAE"
    }

    //can have constructor also
    constructor(firstName,lastName)
    {
        this.firstName=firstName
        this.lastName=lastName

    }
    fullName()
    {
        console.log(this.firstName+this.lastName)
    }
}

console.log(person.fullName())
output:
ShreenidhiShetty
undefined
//fullName() has no return statement, so it returns undefined by default.

*/
/*
let person1=new Person('Adithya','Hegde')
console.log(person1.age) 
//person.location() you don't have to give location() because it's a property not a method.
// When get is there before method then that is trated as property not as function.
// you can directly use as person.location
console.log(person1.location)
console.log(person1.fullName())

*/