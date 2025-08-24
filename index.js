const express = require("express");

const app = express();

const port = 8080;

const path = require("path");

app.set("view engine","ejs");

app.set("views",path.join(__dirname,"views"));

app.use(express.static(path.join(__dirname,"public")));



app.listen(port,()=>{

    console.log(`Listening at port ${port}`);
})

app.get("/:username",(req,res)=>{

    let {username} = req.params;

    if(username=="favicon.ico") return
    

    

    let data = require("./data.json");

    let userdata = data[username];

    console.log(userdata)

    if(userdata){

    res.render("homepage.ejs",{userdata});

    }
    else{

        // console.log("not working");

        res.render("error.ejs",{username})
    }


})