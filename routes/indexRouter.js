const {Router} = require("express");
const indexRouter = Router();

const messages = [
    {
      text: "Get the hell out of here and be a goddamn man",
      user: "Arthur Morgan",
      added: new Date()
    },
    {
      text: "We're going to Tahiti",
      user: "Dutch",
      added: new Date()
    },
    {
      text: "BLACKLUNG!",
      user : "Micah Bell",
      added : new Date()
    }
];
  

indexRouter.post("/new", (req,res)=>{
  messages.push({text: req.body.message, user: req.body.author , added:new Date()});
  res.redirect("/");
})

indexRouter.get("/", (req,res)=>{
    res.render("index", {title : "Message Board" , messages : messages});
})

indexRouter.get("/new", (req,res)=>{
  res.render("form");
})

// indexRouter.get("/new/user",(req,res) =>{
//   console.log('here');
//   // res.render("messageView", {text : req.body.message, user:req.body.author, added: req.body.added})
// })

module.exports = indexRouter;