const mysql2=require("mysql2");//import my sql modul

//Creating connection
const db=mysql2.createConnection({
    host:"localhost",
    database:"flipkart",
    user :"root",
    password:""
});

db.connect((error)=>{
    if(error)return console.log("database connection error" +error);
    console.log("database connection successed");
});

module.exports = db;