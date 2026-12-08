const express = require("express");
const mysql = require("mysql");
const bodyParser = require("body-parser");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(bodyParser.json());
app.use(express.static("public"));

// MySQL Connection
const db = mysql.createConnection({
    host: "localhost",
    user: "somu",
    password: "1234",
     
    database: "extreme_fashion"
});

db.connect((err)=>{
    if(err) throw err;
    console.log("MySQL Connected");
});

// Register User
app.post("/register", (req,res)=>{
    const {name,email,password} = req.body;
    const sql = "INSERT INTO users(name,email,password) VALUES(?,?,?)";
    db.query(sql,[name,email,password],(err,result)=>{
        if(err) res.send("Error: " + err);
        else res.send("User Registered");
    });
});

// Login User
app.post("/login", (req,res)=>{
    const {email,password} = req.body;
    const sql = "SELECT * FROM users WHERE email=? AND password=?";
    db.query(sql,[email,password],(err,result)=>{
        if(err) throw err;
        if(result.length>0) res.send("Login Success");
        else res.send("Invalid Login");
    });
});

// Get all products
app.get("/products",(req,res)=>{
    const sql = "SELECT * FROM products";
    db.query(sql,(err,result)=>{
        if(err) throw err;
        res.json(result);
    });
});

// Add product (seller)
let products=[];
app.post("/add-product",(req,res)=>{
    const {name,price,image,contact} = req.body;
    console.log(req.body);
    const sql = "INSERT INTO products(name,price,image,contact) VALUES(?,?,?,?)";
    db.query(sql,[name,price,image,contact],(err,result)=>{
        if(err) res.send("Error: " + err);
        else res.send("Product Added");
    });
});
app.post("/verify",(req,res)=>{

const {email}=req.body;

db.query("SELECT * FROM users WHERE email=?",[email],(err,result)=>{
if(err){
    console.log(err);
    return res.send("error");
}
 if(result.length>0)
    res.send("valid");
else
    res.send("invalid");
});

});
app.listen(3001, ()=>{
    console.log("Server running on port 3000");
});

