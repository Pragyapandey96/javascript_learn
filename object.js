const mySym = Symbol("key1")

const JsUser = {
    name: "Hitesh",
    age: 20,
    location: "jaipur",
    email: "hitesh@google.com",
    isLoggedIn: false,
    LastLoginDays: ["Monday","Saturday"]
}
[mySym] = "mykey1"
// console.log(JsUser.email);
// console.log(JsUser["email"]);
// console.log(mySym);

const tinderUser = {}

tinderUser.id = "123abc"
tinderUser.name = "Sammay"
tinderUser.isLoggedIn = false 
tinderUser.email = "some@gmail.com"

// console.log(tinderUser);

const regularUser = {
    email: "some@google.com",
    fullname : {
        userfullname : {
            firstname : "hitesh",
            lastname: "choudhary"
        }
    }
}

//console.log(regularUser.fullname.userfullname.firstname);
//console.log(regularUser.fullname);

const obj1 = {1: "a" , 2: "b"}
const obj2 = {3: "a" , 4: "b"}

//const obj3 = {obj1 , obj2}
// const obj3 = Object.assign({},obj1,obj2)

const obj3 = {...obj1, ...obj2}
// console.log(obj3);

//console.log(tinderUser);

//console.log(Object.keys(tinderUser));
//console.log(Object.values(tinderUser));
//console.log(Object.entries(tinderUser));

//console.log(tinderUser.hasOwnProperty('isLogged'));

const course = {
    coursename: "js in hindi",
    price : "999",
    courseInstructor: "hitesh"

}
const {courseInstructor} =course
console.log(courseInstructor);

//const navbar = ({company}) => {  }  ......destructuring 

{
    "name": "hitesh",
    "course": "Js in Hindi",
    "price": "free"
}

[
    {},
    {},
    {},
]


