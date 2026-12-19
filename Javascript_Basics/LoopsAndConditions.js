const flag=true
if(!flag)
{
 console.log("condition is satisfied")
}
else
{   console.log(flag)// this will print true because flag is true and !flag will be false so else block will be executed. here !flag is a condition which is false because flag is true so else block will be executed.
    console.log("condition is not satisfied")
}
// while loop will run until the condition is true. 
let i=0
while(i<10) 
{   
    console.log(i)
    i++
    
}

do
{
    console.log(i)
    i++

}
while(i<10); // do while loop will run at least once even if the condition is false because in do while loop the condition is checked after executing the block of code once.
// it just checks the condition after executing the block of code once. so it will print 10 once and then check the condition which is false so it will not execute the block of code again.

for(let j=0;j<10;j++)
{
    console.log(j)
}
//use for loop when you know how many times you want to execute the block of code. use while loop when you don't know how many times you want to execute the block of code. use do while loop when you want to execute the block of code at least once even if the condition is false.

//From 1 t0 10, give me the common multiples of 2 and 5
console.log("common multiples of 2 and 5 from 1 to 100 are:")
let n=0
for(let k=1;k<=100;k++)
{
    if(k%2==0 && k%5==0) // % is the modulus operator which gives the remainder of the division. if the remainder is 0 then it means that the number is divisible by the other number. so if k%2==0 then it means that k is divisible by 2 and if k%5==0 then it means that k is divisible by 5. so if both conditions are true then it means that k is a common multiple of 2 and 5.
    // == is the equality operator which checks if the two values are equal. == is used for comparison of values only. = is used for assignment of values. so if k%2==0 then it means that k is divisible by 2 and if k%5==0 then it means that k is divisible by 5. so if both conditions are true then it means that k is a common multiple of 2 and 5.
    {   n++
        console.log(k)
        if(n==3)
        break // break statement is used to exit the loop when the condition is satisfied. here we want to print only first 3 common multiples of 2 and 5 so we will break the loop when n is equal to 3.

    }
}
/*

for(let k=1;k<=10;k++)
{
    if(k%2==0 && k%5==0) 
     {
        console.log(k)
    }
}
*/