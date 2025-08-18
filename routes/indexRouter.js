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


let temp = [];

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

indexRouter.post("/new/user",(req,res) =>{
  temp.push({user : req.body.user, text: req.body.text, date: req.body.date});
  console.log(temp, "is the temp");
  res.redirect("/new/user");
})

indexRouter.get("/new/user", ( req, res)=>{
  if(temp.length > 0){
    console.log(temp);
    res.render("messageView", {temp : temp});
    temp = [];
  }

  else{
    res.redirect("/");
  }
  
})


module.exports = indexRouter;