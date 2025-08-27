


import mysql2 from "mysql2/promise"


const mydatabase = mysql2.createPool({
    host: "localhost",
    user:"root",
    password:"12345",
    database: "book"
})

// mydatabase.connect((err)=>{
//     if(err){
//         console.log("error in the connection" ,err);
//     }
//     else{
//         console.log("Connected DB");
//     }
// })

await mydatabase.query("select 1").then(()=>
    {console.log("Connected DB")}
).catch((error)=>{
    console.log("errro :" ,error);
})


export default mydatabase
