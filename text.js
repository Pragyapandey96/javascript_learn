console.log("pragya")

const accountId = 144553
let accountEmail = "pp@google.com"
var accountpassword = "12345"
accountcity = "jaipur"

//accountId = 2

console.log(accountId);
console.table([accountId,accountEmail,accountpassword,accountcity])
// primitive data type: 7 
// String,Number,Boolean,null,undefined,Symbole,BigInt


// Non Primitive (Reference)
// Array,Objects,Functions
const id = Symbol('123')
const anotherId = Symbol('123')
console.log(id === anotherId);


// memory
// stack memory used for primitive data type 

//heap memory is used for non primitive data type

let myYoutubename = "pragyapandey.com"
 anothername = "chaiaurcode"
let anothername = myYoutubename
console.log(myYoutubename);
console.log(anothername);

