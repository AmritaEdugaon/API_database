const ex=require("express");
const db=require("./db");
const { error } = require("console");

const app=ex();

app.use(ex.json());

app.get("/getuser",(userreq,serverres)=>{
    const selectTable="SELECT * FROM users";

    db.query(selectTable,(error,results)=>{
        if(error){
            console.log("Database error"+error);
        }
        else{
            serverres.json({"massage":"success","data":results});
        }
    })
})

app.post("/register",(usrereq,servverres)=>{
    const insertUser ="INSERT INTO users(name,email) VALUES (?,?)";

    db.query(insertUser,[usrereq.body.name,usrereq.body.email],(error,result)=>{
        if(error){
           console.log("Database connection error: " + error);
            res.status(500).json({ message: "Database error" })
        }else{
           servverres.status(201).json({
            "massage":"user Created",
            "id":result.insertId,
            "name":usrereq.body.name,
            "email":usrereq.body.email,
           })
        }
    });

});

app.put("/updated/:id",(userreq,serverres)=>{

    const {id} =userreq.params;
    const {name,email}=userreq.body;

    if (!name || !email) {
        return res.status(400).json({ message: "Name and Email required" });
    }

    const updatedUser="UPDATE users SET name =?,email=? WHERE id=?";
    const updatedValue=[name,email,id];
 

 db.query(updatedUser,updatedValue,(error,result)=>{
   if(error){
           console.log("Database connection error: " + error);
            serverres.status(500).json({ message: "Database error" })
    }
    const selectTable="SELECT * FROM users WHERE id=?";

    db.query(selectTable,[id],(error,results)=>{
        if(error){
            console.log("Database error"+error);
        }
        serverres.status(200).json({"massage":"updated success","data":results[0]});
        
    })

    // res.status(200).json({
    //     message: "Data updated successfully",
    //     id:userId,
    //     name,
    //     email,
    // });
 })
})

app.delete("/delete/:id",(req,res)=>{
    const userId =req.params.id;
    const userdata=req.body;
    db.query("DELETE from users WHERE id=?",[id],(error,serverres)=>{
        if(error){
            console.log("Database connection error: " + error);
            res.status(500).json({ message: "Database error" })
        }
        res.status(200).json({
            message: "Data deleted id ${id} successfully",
            data: rows[0] 
        }); 
    });
    res.json({
        "delete":
        userId,
        userdata
    });
})

app.listen(1000,()=>{
    console.log("Server is running on port 1000");
})
