import express, { application } from 'express';
import * as db from'.data/db.js';

const PORT = 3010;
const app = express();
app.use(express.json());

app.get("/books",(req,res)=>{
    const books =db.getBooks();
    res.status(201).json(books);
})

app.get("/books/:id", (req,res)=>{
    const book = db.getBooks(req.params.id);
    if(!book){
        return res.status(404).json("A könyv nem található")
    }
    res.status(201).json(book)
})

app.post("/books", (req,res)=>{
    const {title, author, year} = req.body;
    if(!title || !author || !year){
        return res.status(404).json("NEm található ")
    }
    res.status(201).json(book)
})


