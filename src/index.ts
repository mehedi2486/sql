import express from "express";
import { pool } from "./db.js";

const app = express();
app.use(express.json());

//home route
app.get("/", (req, res) => {
    res.send("My server is running!");
});


//get all users
app.get('/users', async(req, res)=>{
    const result = await pool.query(
        "SELECT id, username, email FROM users"

    );

    res.json(result.rows)
})

app.get("/users/count", async(req,res)=>{
    const count = await pool.query(
        "SELECT * FROM users"
    )
    res.json(count.rows)

})

app.get('/users/:id', async (req, res)=>{
    const userId = Number(req.params.id);

    const result = await pool.query(
        "SELECT * FROM users WHERE id = $1"
    )

    //check if the user is exist or not
    if(result.rows.length === 0){
        return res.status(404).json({
            message:"User not found"
        })
    }

    res.json(result.rows[0]);
})

//create user
app.post("/users", async(req,res)=>{
    const { username,email,password } = req.body;

    const result = await pool.query(
        `INSERT INTO users 
        (username, email, password)
        VALUES ($1, $2, $3)
        RETURNING id, username, email`,
        [username,email, password]     
    )


    //send the newly created user
    res.status(201).json(result.rows[0]);
})

//update the entire row
app.put("/users/:id", async (req, res)=>{
    const userId = Number(req.params.id);

    const {username, email} = req.body;

    const sql =`UPDATE users 
        SET username = $1, email = $2
        WHERE id = $3
        RETURNING id, username, email
        `

    const result = await  pool.query(
         sql
        ,[username, email, userId]
    )

    if(result.rows.length === 0){
        return res.status(404).json({
            msg:"user not found"
        })
    }

    res.json(result.rows[0])
})

//update only a specific column data
app.patch("/users/:id", async(req, res) =>{
    const userId = req.params.id;

    const {username, email} = req.body;

    if(username === undefined && email === undefined){
        return res.status(400).json({
            message: "Provide at least one field to update"
        })
    }

    const result = await pool.query(
        `UPDATE users
        SET username = COALESCE($1, username),
            email = COALESCE($2, email)
        WHERE id = $3 
        RETURNING id, username, email       
        `,
        [username ?? null, email ?? null, userId]
    )

    if(result.rows.length === 0){
        return res.status(404).json({
            message: "User not found"
        })
    }

    res.json(result.rows[0]);
})


app.delete("/users/:id", async(req, res) =>{
    const userId = Number(req.params.id);

    const result = await pool.query(
        `DELETE FROM users
        WHERE id = $1
        RETURNING id,username,email
        `,
        [userId]
    )

    if(result.rows.length === 0){
        return res.status(404).json({
            message: "User not found"
        })

    }

    res.json({
    message:"User delete successful",
    user : result.rows[0]
    })
})




app.listen(3000, () => {
    console.log("Server running on port 3000");
});