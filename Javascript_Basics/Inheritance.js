const Person=require('./Class') 
class Pet extends Person{
    get location()
    {
        return "BlueCross"

    }
    constructor(firstName,lastName){
        super(firstName,lastName)
    }
}
let pet=new Pet('Charlie','Shetty')
console.log(pet.fullName())
console.log(pet.location)