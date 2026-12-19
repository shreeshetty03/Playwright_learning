let person={
    firstName:'Shreenidhi',
    lastName:'Shetty',
    fullName: function(){
        console.log(this.firstName + " " + this.lastName)
    }
}
console.log(person.firstName) //dot notation is used to access the value of a key in an object.
//person[lastName]//this will give an error because lastName is not defined. It should be in quotes to access the value of the key in an object.
//on hovering over the key name, you will see that it is a string. So you can use bracket notation to access the value of a key in an object.
console.log(person['lastName'])//bracket notation (like an array index) is used to access the value of a key in an object.
/*console.log(person.fullName)//function inside an object is called a method. Here fullName is a method of the person object. It can be called using dot notation.
output:
firstName: Shreeni
lastName: Shetty
fullName: function(){
        console.log(this.firstName + " " + this.lastName)
    }--> which is wrong, i need the full name of the person.

*/
console.log(person.fullName())
//Can change the property value at runTime
person.firstName='Shreeni'
console.log(person.firstName)

//add new property to the object at runTime
person.age=27
console.log(person.age)
console.log(person)

//can delete a property from an object 
delete person.age
console.log(person)

//check if a property exists in an object
'gender' in person //returns false because gender property does not exist in the person object.
console.log('gender' in person) //returns false because gender property does not exist in the person object.

// print all the values of the object using for in loop
for(let key in person){
    console.log(key + ": " + person[key])
}