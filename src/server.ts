
import express, { Request, Response } from 'express'
import {Pool} from "pg"
import dotenv from "dotenv"
import path from "path"
dotenv.config({path:path.join(process.cwd(),".env")})
const pool=new Pool({
    connectionString:`${process.env.CONNECTION_STR}`,
});


const initDB =async()=>{
    await pool.query(` CREATE TABLE IF NOT EXISTS users(
    id SERIAL PRIMARY KEY,
    name VARCHAR (100) NOT NULL,
    email VARCHAR (100) UNIQUE  NOT NULL,
    age INT,
    phone VARCHAR(15),
    address TEXT,
    address_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
     )`);
  await pool.query(`
  CREATE TABLE IF NOT EXISTS todos(
    id SERIAL PRIMARY KEY,
    user_id INT REFERENCES users(id) ON DELETE CASCADE,
    title VARCHAR(200) NOT NULL,
    description TEXT,
    completed BOOLEAN DEFAULT false,
    due_date DATE,
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
  )
`)

    
}

initDB()





const app = express()
const port = 5001
const user = express.json()
app.use(user)
app.get('/', (req:Request, res:Response) => {
  res.send('Hello World web developer raul!')
})

app.post('/',(req:Request, res:Response) => {
    console.log(req.body);
    res.status(200).json({
        success:true,
        message:"API IS WORKING"
    })
});


app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
