let day='friday '
console.log(day.length)
let subDay=day.slice(0,3)
console.log(subDay)
console.log(day[3])
let splitDay=day.split('i')
console.log(splitDay)
console.log(splitDay[1].length)
console.log(splitDay[1].trim().length)
//consider you have a date and next date which is retrieved from browser as string format and you want to find the difference between them. You can use the following code to find the difference between two dates.
let date='23'
let nextdate='27'
// you can't do date-nextdate because they are in string format. So you need to convert them into number format using parseInt() method.
let difference=parseInt(nextdate)-parseInt(date)
console.log(difference)
console.log(difference.toString())
let newQuote =day+"is a fun day"//+ operator is used to concatenate two strings.
console.log(newQuote)
let val=newQuote.indexOf('day') //indexOf() method is used to find the index of a string in another string. It returns the index of the first occurrence of the specified value. If the value is not found, it returns -1.
console.log(val)//4, day started at index 4
// but we have 2 occurrences of day in the newQuote string.
let val1=newQuote.indexOf('day',4)// here it says to start searching from index 4. So it will return the index of the second occurrence of day in the newQuote string.
console.log(val1)

//write a program to find the no of occurences of day in the newQuote string
let value=newQuote.indexOf('day')
let count=0
while(value!=-1){
    count++
    value=newQuote.indexOf('day',value+1)
}
console.log("No of occurrences of 'day': " + count)