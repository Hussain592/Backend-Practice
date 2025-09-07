import express from "express";
import dotenv from "dotenv";
import cors from "cors"

dotenv.config();

const port = process.env.PORT || 8080;
const app = express();

app.use(
    cors({
        origin: process.env.BASE_URL,
        methods:["GET", "PUT", "POST", "DELETE", "OPTIONS"],
        credentials: true,
        allowedHeaders: ['Content-Type', 'Authorization'],
    })
)
app.use(express.json());
app.use(express.urlencoded({extended: true}));

app.get("/", (req, res) => {
    res.send("App is created successfully");
});

const regis = (req, res) => {
    const { name, email, password } = req.body;
    console.log(`Name : ${name}`);
    console.log(`Email : ${email}`);
    console.log(`Password  : ${password}`);

const id = req.params?.id
console.log(`userid: ${id}`);
   

    res.status(201).json({
        message: "Register successfull",
    })
    
};



app.post("/register/:id",regis)

app.get("/home", (req, res) => {
    res.send("This is a home page");
});

app.get("/about", (req, res) => {
    res.send("This is about page");
});

app.listen(port, () => {
    console.log(`Server is running on port: ${port}`);
});

