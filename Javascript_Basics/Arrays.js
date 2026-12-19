/*
let marks=  Array(6)
console.log(marks.length)
let marks=new Array(20,30,40,50,60)
//gets error because we are declaring the same variable twice.
let marks=Array(20,30,40,50,60)--> you also can declare an array like this
*/

var marks=  Array(6)
console.log(marks.length)
 marks=new Array(20,30,40,50,60)
 console.log(marks) //[ 20, 30, 40, 50, 60 ]
 var marks=[20,30,40,50,60]//you also can declare an array like this. Shortcut way to declare an array.
 console.log(marks[2]) //40
 marks[3]=100
 console.log(marks) //[ 20, 30, 40, 100, 60 ]
 marks.push(200)
 console.log(marks) //[ 20, 30, 40, 100, 60, 200 ]
 marks.pop()
 console.log(marks) //[ 20, 30, 40, 100, 60 ]
 marks.shift()
 console.log(marks) //[ 30, 40, 100, 60 ]
 marks.unshift(10)
 console.log(marks) //[ 10, 30, 40, 100, 60 ]


console.log(marks.indexOf(100)) //3
console.log(marks.includes(120)) //false
var submarks=marks.slice(1,4) //[ 30, 40, 100 ]
console.log(submarks)

//Sum of array
let sum=0
for(let i=0;i<marks.length;i++){
sum=sum+marks[i]
}
console.log("Sum:", sum)


//Array functions: reduce,map and filter

//Any sum or multiplication of array can be done using reduce function.
let totalmarks=marks.reduce((sum,mark)=>sum+mark,0) //reduce function to get sum of array
//explain reduce function: reduce function takes two parameters, first is a callback function and second is initial value. The callback function takes two parameters, first is accumulator and second is current value. The accumulator is the value that is returned by the callback function after each iteration. The current value is the value of the current element in the array. The reduce function iterates through the array and applies the callback function to each element, accumulating the result in the accumulator. Finally, it returns the accumulated value.
// reduce function will iterate through the array and store in mark and sum will be the sum of all elements in the array. The initial value of sum is 0.

let scores=[12,13,16,24,17]

//create a new array with even numbers 
//let evenScores=Array()--> you can also declare an array like this
let evenScores=[]
for(let i=0;i<marks.length;i++){
if(scores[i]%2==0){
    evenScores.push(scores[i])
}
}
console.log(evenScores)

//create a new array with even numbers using filter function
let evenScores2=scores.filter((score)=>score%2==0)
//filter function takes a callback function as a parameter. The callback function takes one parameter, which is the current element in the array. The filter function iterates through the array and applies the callback function to each element. If the callback function returns true, the current element is included in the new array. If the callback function returns false, the current element is excluded from the new array. Finally, it returns the new array with only the elements that passed the test implemented by the provided function.
console.log(evenScores2)


//creare a new array with even numbers of score and multiply each by 3 using map function
let mappedScores=evenScores2.map((score)=>score*3)
console.log(mappedScores)

//creare a new array with even numbers of score and multiply each by 3  and then get the sum of all elements using reduce function
let totalMappedScores=mappedScores.reduce((sum,score)=>sum+score,0)
console.log(totalMappedScores)


//we can also chain the functions together to get the same result in one line of code.
let scores1=[12,13,16,24,17]
let totalMappedScores2=scores1.filter((score)=>score%2==0).map((score)=>score*3).reduce((sum,score)=>sum+score,0)
console.log(totalMappedScores2)

//sorting
let fruits=["apple","mango","orange", "banana","grapes"]
fruits.sort()
console.log(fruits)
fruits.reverse()//descending order

/*var numbers=[12,13,16,24,17]
numbers.sort()
console.log(numbers) // [ 12, 13, 16, 17, 24 ]--> it sorts the numbers in ascending order but it is not correct because it is sorting the numbers as strings. So we need to pass a compare function to sort the numbers correctly.

var numbers=[12,13,16,24,17]
numbers.sort(function(a,b)
{
    return a-b
}) //ascending order
 */
var numbers=[12,13,16,24,17]
numbers.sort((a,b)=>a-b) //ascending order
console.log(numbers) 
numbers.sort((a,b)=>b-a) //ascending order
console.log(numbers) 




