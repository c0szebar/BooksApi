import Database from "better-sqlite3";
const db = new Database('./data/database.sqlite')

db.prepare(`CREATE TABLE IF NOT EXISTS books(
    id INTEGER PRIMARY KEY
    title TEXT
    author TEXT
    year INTEGER
)`).run()

export const getBooks=()=>db.prepare("SELECT * FROM books ").all();

export const getBooksById=(id)=>db.prepare("SELECT * FROM books WHERE id =?").get(id);

export const saveBook=(title, author)=>db.prepare("INSERT INTO(title, author) VALUES (?, ?)").run(title, author);

export const updateBooks=(id, title, author, year)=>db.prepare("UPDATE books SET title = ?, author = ?, year = ? WERE id = ?").get(id, title, author, year);

const books=[
    id=1, author="Agathe Chrisie", title="ABC gyilkosságok", year="1980",
    id=2, author="El Sharabi", title="Túsz", year="2025",
    id=3, author="asd", title="asdf", year="1990",
    id=4, author="xyz", title="yíxc", year="2000",
]



