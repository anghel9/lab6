import express from 'express';
import mysql from 'mysql2/promise';

const app = express();

app.set('view engine', 'ejs');
app.use(express.static('public'));

//for Express to get values using POST method
app.use(express.urlencoded({extended:true}));

//setting up database connection pool
const pool = mysql.createPool({
    host: "zj2x67aktl2o6q2n.cbetxkdyhwsb.us-east-1.rds.amazonaws.com",
    user: "kc522l6xjnyhmnpv",
    password: "r5j5bmicxwbtjxta",
    database: "s7mlmus6xkm8ydm1",
    connectionLimit: 10,
    waitForConnections: true
});

//routes
app.get('/', async(req, res) => {
    let sql =`SELECT authorId, firstName, lastName
                FROM authors
                ORDER BY lastName`;
    const [rows] = await pool.query(sql);
    const [rowz] = await pool.query(
      `SELECT DISTINCT category
       FROM quotes
       ORDER BY category`
    );
   res.render('home.ejs', {rows,rowz})
});

app.get('/searchByAuthor', async(req, res) => {
    let authorId = req.query.authorId;
   let sql = `SELECT authorId, firstName, lastName, quote
              FROM quotes
              NATURAL JOIN authors
              WHERE authorId = ?`;
    let sqlParams = [`${authorId}`];
    const [rows] = await pool.query(sql, sqlParams);
   res.render('results.ejs', {rows})
});

app.get('/searchByCategory', async(req, res) => {
   const category = req.query.category;
   const sql = `SELECT authorId, firstName, lastName, quote
                FROM authors
                NATURAL JOIN quotes
                WHERE category = ?`;
   const [rows] = await pool.query(sql, [category]);
   res.render('results.ejs', { rows })
});

app.get('/searchByLikes', async (req, res) => {
  let min = parseInt(req.query.minLikes, 10);
  let max = parseInt(req.query.maxLikes, 10);
  if (min > max) { 
    const t = min; min = max; max = t;
  }
  const sql = `SELECT authorId, firstName, lastName, quote, likes
               FROM authors
               NATURAL JOIN quotes
               WHERE likes BETWEEN ? AND ?`;
  const [rows] = await pool.query(sql, [min, max]);
  res.render('results.ejs', { rows });
});

app.get('/searchByKeyword', async(req, res) => {
 
   let keyword = req.query.keyword;
   let sql = `SELECT authorId, firstName, lastName, quote
              FROM authors
              NATURAL JOIN quotes
              WHERE quote LIKE ?`;
    let sqlParams = [`%${keyword}%`];
    const [rows] = await pool.query(sql, sqlParams);
    
   res.render('results.ejs', {rows})
});

//local API to get all info for a specific author
app.get('/api/authors/:authorId', async(req, res) => {
   let authorId = req.params.authorId;
   let sql = `SELECT *
              FROM authors
              WHERE authorId = ?`;
  const [rows] = await pool.query(sql, [authorId]);          
  res.send(rows);
});


app.get("/dbTest", async(req, res) => {
   try {
        const [rows] = await pool.query("SELECT CURDATE()");
        res.send(rows);
    } catch (err) {
        console.error("Database error:", err);
        res.status(500).send("Database error!");
    }
});//dbTest

app.listen(3000, ()=>{
    console.log("Express server running")
})