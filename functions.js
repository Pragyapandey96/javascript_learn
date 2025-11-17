function sayMyName(){
    console.log("H"); 
   console.log("I");
   console.log("T");
   console.log("E");
console.log("s");
console.log("H");
}

function addTwoNumbers(number1,number2){      // function ki definition bnate h to parameters
   
    let result = number1 + number2
    return result
    
    
    //console.log(number1 + number2);            // function ko call krate h to arguments
    
}
const result = addTwoNumbers(3, 5)

//console.log("Result :" , result);
function loginUserMessage(username = "sam") {
    if (username === undefined) {         // !username = (username === undefined)
        console.log("Please enter a username");
        return
    }
    return '${username} just logged in'
}
//console.log(loginUserMessage());

//console.log(loginUserMessage("hitesh"));

function calculateCartPrice(val1,val2, ...num1){            // ... is rest oprator returns array
    return num1
}
// console.log(calculateCartPrice(200,300,500,2000));

const user = {
    username: "hitesh",
    price: 199
}
function handleObject(anyobject){
    console.log('Username is ${anyobject.username} and price is ${anyobject.price}');
    
}
 //handleObject(user)
handleObject({
    username: "sam",
    price: 399
})

/*Const myNewArray = [200,400,100,600]

function returnSecondValue(getArray) {
   result getArray[1] 
}*/
//console.log(returnSecondValue(myNewArray));
