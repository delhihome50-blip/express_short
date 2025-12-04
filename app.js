import express from "express";
import { PORT } from "./env.js";
import path from "path";
const app = express();


// const response = await fetch("https://jsonplaceholder.typicode.com/todos/1");
// const json = await response.json();
// console.log(json);
app.get("/product",(req,res)=>{
    console.log(req.query);
    res.send(`<h1>user search for product ${req.query.search}</h1>`);
})

app.get("/profile/:username/article/:slug", (req , res) => {
    console.log(req.params);
    const formatedslug = req.params.slug.replaceAll("-"," ");
    res.send(`<h1>Article ${formatedslug } by ${req.params.username}</h1>`);

});




app.use(express.static("ecom"));

app.get("/about", (req , res )=> {
    // console.log(import.meta.url);
    // const __filename = new URL(import.meta.url).pathname;

    // console.log(__filename);

    const homePath = path.join(import.meta.dirname,"ecom","index.html");
    res.sendFile(homePath);
});

// const PORT = 3000;
// const PORT = process.env.PORT;
// const PORT = process.env.PORT || 3000;



app.listen(PORT, ()=>{
    console.log(`server is running at port: ${PORT}`)
});