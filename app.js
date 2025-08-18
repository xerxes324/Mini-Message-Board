const express = require('express');
const app = express();
const indexRouter = require("./routes/indexRouter");

app.use(express.urlencoded({extended:true}));
app.use("/", indexRouter);
app.use("/new", indexRouter);
app.use((req,res)=>{
    res.status(404).send("error!!");
})

const path = require("node:path");
const PORT = process.env.PORT || 3000;

app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");
app.use(express.static("public"));

app.listen(PORT, ()=>{
    console.log(`Server is starting on port ${PORT}`);
})

