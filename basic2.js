import express from "express";
import path from "path";
import { fileURLToPath } from 'url';
import mongoose from "mongoose";

const server = express();
const users=[];
//using Middleware
server.use(express.static(path.join(path.resolve(), "Public")));
server.use(express.urlencoded({ extended: true }));

server.set("view engine", "ejs");

/*********  Render a File in Express js  *********/
server.get("/", (req, res) => {
  res.render("index", { name: "fatima" });
});

server.get("/add", (req, res) => {
  res.send("success");
});

server.get("/users",(req ,res)=>{
  res.json({
    users
  })
});

server.post("/", async (req, res) => {
  console.log(req.body); 
  const {name,email}=req.body;
await message.create({name:name,email:email})

  res.render("success");
});

server.post("/", (req, res) => {
  console.log(req.body); 
  users.push({name:req.body.name,email:req.body.email})
  //render another file
  // res.render("success");
  // redirect to a URL
   res.redirect("/success");
});
server.get("/add", async (req, res) => {
await  message.create({name:"Fiza Rani",email:"SampleMail@getMaxListeners.com"})
 res.send("Success to add data");
  // .then(()=>{console.log("sucess") 
  // res.send("success")})
  // .catch((e)=>{console.log(e); res.send("Fail to add data"); })
});
server.listen(5000, () => {
  console.log("Server is working at http://localhost:5000/");
});

  /***** send DATA********/

  // res.send("Hi");
  // res.json(
  //   {name:"Abeera",
  //     type:"churaile",
  //   }
  //)
// res.status(404).send('Page not found');
// res.sendStatus(400);
// res.sendFile("./index.html")


/* ***********file readed******************

const file=fs.readFileSync("./index.html","utf8",(e,d)=>{
console.log("Readed");
})
res.json(file);
*/
/* ************sendfile****************

const filelocation=path.resolve("./index.html")
res.sendFile(filelocation);
*/