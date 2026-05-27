const express = require("express");
const app = express();
const user = require("./shortcut_route/user.js");
const post = require("./shortcut_route/user.js");
const session=require("express-session");
const flash=require("connect-flash");
const path =require("path");
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

const sessionoption={
  secret:"mysecretstring",
  resave:false,
  saveUninitialized:true,
};
app.use(session(sessionoption));
app.use(flash());
app.get("/register",(req,res)=>{
   let {name="anonymous"} = req.query;
   req.session.name = name;
   req.flash("success","user register succesfully!");
   res.redirect("/hello");
});

app.get("/hello",(req,res)=>{
   res.render("page.ejs",{name:req.seesion.name});
});

// app.use(cookieparsar("secretcode"));   // <-- FIX (call function)
 
// app.get("/getsingedcookie",(req,res)=>{
//     res.cookie("made-in","india",{signed:true});
//     res.send("signed cookie sent");
// });
// app.get("/verify",(req,res)=>{
//     console.log(req.signedCookies);
//     res.send("verified");
// })
// app.get("/greet",(req,res)=>{
//     let {name="ananomus"}=req.cookies;
//     res.send(`hi ${name}`);

// })
// app.get("/getcookies", (req, res) => {
//     res.cookie("greet", "hello");
//     res.cookie("MadeIN", "india");
//     res.send("send me some cookies");
// });

// app.get("/", (req, res) => {
//     console.dir(req.cookies);  // now this will work
//     res.send("Hi i am root!");
// });

// // correct
// app.use("/users", user);
// app.use("/post", post);

app.listen(3000, () => {
   console.log("server is working");
});