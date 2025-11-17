/*for (let i = 0; i <= 10; i++) {
    const element = i;
    //if (element== 5) {
      //console.log("5 is best number");
        
    
    //console.log(element);
    for (let j = 0; j <= 10; j++) {
       // const element = ();
        //console.log(i + '*' + j + '=' + i*j );
        
        
    }
}
/*
let myArray = ["flash" , "batman","superman"]
for (let index = 0; index < myArray.length; index++) {
    const element = myArray[index];
    //console.log(element);
    
}

// break and continue

for (let index = 1; index <= 20; index++) {
    if (index == 5) {
        // console.log("Detected 5");
        break
    }
   // console.log(`value of i is ${index}`);
}

let index = 0
while (index <= 10) {
 // console.log(`Value of index is ${index}`);
  index = index + 2
    
}


let myArray = ["flash" , "batman","superman"]
let arr = 0
while (arr < myArray.length) {
    //console.log(`Value is ${myArray[arr]}`);
    arr = arr + 1
}


let score = 1
do {
   //  console.log(`Score is ${score}`);
   score++ 
} while (score <10);


/************FOR OF LOOP**************

const array = [1,2,3,4,5]

for (const num of array) {
   // console.log(num);
    
}
*/
// const greeting = "Hello World"
// for (const greet of greeting) {
//   console.log(` Each char is ${greet}`);
    
// }


// MAP


/*
const map = new Map()
map.set('IN' , "India")
map.set('USA' , "United state of america")
map.set('FR' , "France")
map.set('CH' , "China")
map.set('JP' , "Japan")  

// console.log(map);

//for (const [key , value] of map){
   // console.log(key, ':-',value);
    
//}

const myObject = {
    js: 'javascript',
    cpp: 'C++',
    rb: 'ruby',
    swift: 'swift by apple'
}
for (const key in myObject) {
   // console.log(myObject[key]);
   
  // console.log(`${key} shortcut is for ${myObject[key]}`);
   
    
//}

const programming = ["js","cpp","rb","py","java"]
for (const key in programming) {
   //console.log(programming[key]);
   // }
    
    


/*const map = new Map()
map.set('IN' , "India")
map.set('USA' , "United state of america")
map.set('FR' , "France")
map.set('CH' , "China")
map.set('JP' , "Japan")
for (const key in map) {
    
 //  console.log(key);
    
}



/********** For EACH */

const coding = ["java","js","py","rb","cpp"]
//coding.forEach(function (item) {
    // console.log(item);
    
//}) 
//coding.forEach((item) => {
  //  console.log(item);
    
// })
//function printMe(item){
  //  console.log(item);
    
//}
// coding.forEach(printMe)

coding.forEach((item,index,arr) => {
   // console.log(item,index,arr);
    
});

const myCoding = [
    {
        languageName: "javascript",
        languagefileName: "js"

    },
    {
        languageName: "java",
        languagefileName: "java"

    },
    {
        languageName: "python",
        languagefileName: "py"

    },
]
    myCoding.forEach( (item) =>{
    console.log(item.languageName);
    }
)
for (const element of object) {
    
}