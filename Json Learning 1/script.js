let arr = [
    {
        username:"ankit2004",
        email:"ankit@mishra.com",
        password : "Ankit@ankit",
        age : 45
    },
    {
        username:"anmol399",
        email:"anmol@mishra.com",
        password : "Anmol@ankit",
        age : 57
    },
    {
        username:"amit1004",
        email:"amit@mishra.com",
        password : "amit@ankit",
        age : 95
    },
    {
        username:"sohan4565",
        email:"sohan@mishra.com",
        password : "sohan@ankit",
        age : 66
    }
];

console.log(arr[2].email);

arr.forEach((idx)=>{
    console.log(idx.username);
})

let email = arr.map((i)=>{
    return i.email;
});

console.log(email);

email.forEach((i)=>{
    console.log(i);
    
})

// make a program to calculate all of user persent inside array ;

let age  = arr.map((i)=>{
    return i.age ;
})

console.log(age);

let sumOfAge = age.reduce((acc , i)=> acc+i);
console.log(sumOfAge);  

