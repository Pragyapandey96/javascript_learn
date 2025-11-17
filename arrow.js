const user = {
    username: "pragya",
    price: 999,

    welcomemessage: function () {
        console.log( '${this.username} , welcome to website');
            
    }
    console.log(this);
    
}
user.welcomemessage()
user.username = "sam"      // ******ERROR*****
user.welcomemessage()
 console.log(this);


function Chai(){
    let username = "pragya"
    console.log(this.username);
    
}
Chai() 

const chai = function(){
    let username = "pragya"
    console.log(this.username);
    
} 

 const chai = () => {
    let username = "pragya"
    console.log(this);
    
}

chai()

console.log(this);

const addTwo = (num1, num2) => {
    return num1 + num2
}
console.log(addTwo(3,4));


const addTwo = (num1, num2) =>  num1 + num2
 const addTwo = (num1, num2) => (num1 + num2)     /// if {} use hoga to return mendatory h

const addTwo = (num1, num2) => ({username: "pragya"})
 console.log(addTwo(3,4));

const myArray = [2,3,6,8]
 myArray.forEach()

(function chai() {
    console.log('DB CONNECT');
    
} ) ()

(function aurcode() {
    console.log('DB CONNECTED TWO');
    
}) ()
// global scope ke variables ke polution ko htane ke liye IIFE ka use krte h



