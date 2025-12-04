import express from "express";
import { PORT } from "./env.js";
import path from "path";

const app = express();

const staticPath = path.join(import.meta.dirname,"public");
app.use(express.static(staticPath));
app.use(express.urlencoded());

// app.get("/contact",(req,res)=>{
//     console.log(req.query);
//     res.redirect("/");
// });

app.post("/contact",(req,res)=>{
    console.log(req.body);


    res.redirect("/");
});


app.use((req,res)=>{
    return res.status(404).sendFile(path.join(import.meta.dirname,"view","404.html"));
});



app.listen(PORT, ()=>{
    console.log(`server is running at port: ${PORT}`)
});