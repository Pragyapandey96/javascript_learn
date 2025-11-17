// let myName = "Pragya      "

// console.log(myName.trueLength);

let myHeros = ["thor", "spiderman"]

let heroPower = {
    thor: "hammer",
    spiderman:"sling",

    getSpiderPower: function(){
        // console.log(`spidy power is ${this.spiderman}`);
        
    }
}

Object.prototype.hitesh = function(){
    //console.log(`hitesh is present in all objects`);
    
}
Array.prototype.heyHitesh = function(){
   // console.log(`Hitesh says hello`);
    
}

//heroPower.hitesh()
myHeros.hitesh()
myHeros.heyHitesh()
//heroPower.heyHitesh()

// inheritance
const user = {
    name: "chai",
    email: "chai@google.com"
}

const Teacher = {
    makeVideo: true
}
const TeachingSupport = {
    isAvailable: false
}
const TASupport = {
    makeAssignment: 'JS assignment',
    fulltime: true,
    __proto__: TeachingSupport
}
Teacher.__proto__ = user

// modern syntax

Object.setPrototypeOf(TeachingSupport, Teacher)

let anotherUserName = "ChaiAurCode     "

String.prototype.trueLength = function(){
    console.log(`${this}`);
    //console.log(`${this.name}`);
    console.log(`true length is: ${this.trim().length}`);  
}

anotherUserName.trueLength()
"hitesh".trueLength()
"IceTea".trueLength()

// this keyword current execution contex ko btata h