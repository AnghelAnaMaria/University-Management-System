const express = require("express"); //am importat libraria express
const {createToken}=require("./middleware/middleware"); //am importat fct. createToken
const studentiRoutes = require("./routes/studentiRoutes");
const { PrismaClient } = require('@prisma/client');
const cookieParser = require('cookie-parser');

const app = express();
const prisma = new PrismaClient();

app.use(cookieParser());
//Middleware to parse JSON bodies
app.use(express.json());
app.use(studentiRoutes)

//Start the server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server started at: http://localhost:${PORT}`);
});


app.post("/login",(req,res)=>{
    const data=req.body;
    if (!data){
        res.status(404).send("Nu avem data");
    }
    const token= createToken();
    if (data.user==="ana" && data.password==="ana2024"){
        res.cookie("cookie",token, {httpOnly: true, maxAge: 400000})
        res.status(201).send(token);

    } 
});


