// // # javascript and classes

// // OOP
// ## Objects 
// -collection of properties and methods
// -toLowerCase

// ## Parts of OOP 
// Object literal
// - constructor function
// -Prototypes
// -Classes
// -Instances (new,this)

// ## 4 pillars
// Abstraction
// Encapsulation
// Inheritance
// Polymorphism

const user = {
    username: "hitesh",
    loginCount: 8,
    signedIn: true,

    getUserDetails: function(){
       // console.log("Got user details from database");  
       // console.log(`Username: ${this.username}`);
        // console.log(this);
        
    }
}
//console.log(user.username);
// console.log(user.getUserDetails());
//console.log(this);

function User(username,loginCount,isLoggedIn){
    this.username = username;
    this.loginCount = loginCount;
    this.isLoggedIn = isLoggedIn
    
   return this
}
const userOne = new User("hitesh", 12, true)
const userTwo = new User("chai aur code", 11, false)
// console.log(userOne.constructor);
//console.log(userTwo);
 
// new:- keyword generate (empty) object everytime called instance
// new object create
// a constructor function is called due to new keyword
// this keyword inject in this new keyword
// constructor property is a reference of itself

function multipleBy5(num){
    return num*5
}
multipleBy5.power = 2
console.log(multipleBy5(5));
console.log(multipleBy5.prototype);

function createUser(username,score){
    this.username = username
    this.score = score
}
createUser.prototype.increment = function(){
    this.score++
}
createUser.prototype.printMe = function(){
    console.log(`price is ${this.score}`);
    
}
const chai = new createUser("chai",25)
const tea = new createUser("tea",250)

chai.printMe()