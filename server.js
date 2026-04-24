const express = require("express");
const cors = require("cors");
const fs = require("fs");
const { v4: uuid } = require("uuid");

const app = express();
app.use(express.json());
app.use(cors());

const DB = __dirname + "/db.json";

function readDB(){ return JSON.parse(fs.readFileSync(DB)); }
function saveDB(d){ fs.writeFileSync(DB, JSON.stringify(d,null,2)); }

// TEST
app.get("/", (req,res)=>res.send("SERVER OK"));

// INSCRIPTION
app.post("/api/register",(req,res)=>{
const {username,email,password} = req.body;

if(!username || !email || !password)
return res.json({ok:false,msg:"Champs manquants"});

let db = readDB();

db.users.push({id:uuid(),username,email,password});
saveDB(db);

// simulation mail
console.log("EMAIL ->", email);
console.log("PASSWORD ->", password);

res.json({ok:true});
});

// LOGIN
app.post("/api/login",(req,res)=>{
const {username,password} = req.body;
let db = readDB();

let u = db.users.find(x=>x.username===username && x.password===password);

if(u) return res.json({ok:true,user:u});
res.json({ok:false});
});

// KPI
app.get("/api/kpi",(req,res)=>{
let db = readDB();

res.json({
interventions: db.historique.length,
pannes: 1200,
stock: db.stock.length,
projets: db.projets.length
});
});

// STOCK
app.post("/api/stock",(req,res)=>{
let db = readDB();
db.stock.push(req.body);
saveDB(db);
res.json({ok:true});
});

app.get("/api/stock",(req,res)=>{
res.json(readDB().stock);
});

app.listen(3000,()=>console.log("SERVER OK http://localhost:3000"));