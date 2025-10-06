import http from "http";
import { MyLuckyNumber } from './features.js';
//****************how to read file in js************
// import fs from "fs";

// const home=fs.readFileSync("./index.html","utf8",(err,home)=>{
//   console.log("file readed sucessfully");
// })

// **********Path Module****************
// import path from "path";

// console.log(path.basename("home/features.html"));
// console.log(path.join("home/features.html"));
// console.log(path.extname("home/features.html"));
// console.log(path.dirname("home/features.html"));
// console.log(path.basename("home/features.html"));



const server = http.createServer((req, res) => {
  
  res.setHeader('Content-Type', 'text/html');
  
  if (req.url === "/about") {
    res.end("<h1>Hello, World!</h1><p>We are at About Page</p>");
  } 
  else if (req.url === "/") {
 
    res.end(`<h1>Hello, World! Love is ${MyLuckyNumber()}</h1><p>We are at Home Page</p>`);
  } 
  else if (req.url === "/contact") {
    res.end(`<h1>Hello, World!</h1><p>We are at Contact Page ${MyLuckyNumber()}</p>`);
  }
  else {
    res.end("<h1>Page Not Found!</h1><p>The page you're looking for doesn't exist.</p>");
  }
});

server.listen(3000, () => {
  console.log("Server running at http://localhost:3000/");
});