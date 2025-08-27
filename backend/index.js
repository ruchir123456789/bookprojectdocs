import express, { urlencoded } from "express"
import cors from "cors"

const app = express()
import db from "./db.js"

app.get("/",(req,res)=>{
 res.json("hello this is backend")
})

//use
app.use(express.json());
app.use(urlencoded({extended:true}));
app.use(cors())
//

app.get("/books", async (req,res)=>{
    const [data] = await db.query("SELECT * FROM bookone")
    if(!data){
        return res.json("error in data ", "error")
    }

    //
    // db.query("SELECT * FROM BOOKONE" , (err, data)=>{
    //     if(err) return res.json(err);
    //     return res.json(data)
    // })
    //

    res.status(200).json(data)
})

app.post("/books" ,async (req,res)=>{
    // const values = ["title2 ", "desc2" , "cover2"]
    const values = [req.body.title,req.body.price, req.body.desc,req.body.cover]
    const [data] = await db.query("INSERT INTO bookone ( title , price,`desc` , cover ) VALUES (?,?,?,?)",values)
    
    if(!data){
        return res.json("error")
    }

   res.status(200).json(data)
})

app.delete("/books/:id",async(req,res)=>{
    const userid = req.params.id;
    const [data] = await    db.query("DELETE FROM bookone WHERE id = ?",[userid]) 
   
    if(!data) return res.json({error : "error"})

    return res.json("Deleted")

})

app.put("/books/:id", async(req,res)=>{
    const values = [req.body.title ,req.body.price , req.body.desc , req.body.cover]
    const userid = req.params.id;
    // console.log(userid , values);
    values.push(userid)
    const [data] =await db.query("UPDATE bookone SET title = ? , price = ? , `desc` = ? , cover = ? WHERE id = ?", values)

    if(!data) return res.json({error : "error"})

    res.json("user Updated ")
})

app.listen(8800, ()=>{
    console.log("connected to backend!");
    //http://localhost:8800
})