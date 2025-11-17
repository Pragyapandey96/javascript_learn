// ES6

class User {
constructor(username,email,password){
    this.username = username;
    this.email = email;
    this.password = password
}
encryptPassword(){
    return `${this.password}abc`
}
changeUsdername(){
    return `${this.username.toUpperCase()}`
}
}

const chai = new User("chai","chai@gmail.com","123")

console.log(chai.encryptPassword());
console.log(chai.changeUsdername());

// behind the scene

function  myUser(username,email,password){
this.username = username;
this.email = email;
this.password = password
}
myUser.prototype.encryptPassword = function(){
        return `${this.password}abc`
}

const tea = new User("tea","tea@gmail.com","123")

console.log(tea.encryptPassword());
console.log(tea.changeUsdername());
