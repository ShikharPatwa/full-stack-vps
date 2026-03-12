import express from "express"
import cors from "cors"

const PORT=4000;
const app =express()

app.use(express.json());
app.use(cors(
    {
        origin:[
            "http://localhost:5173",
            "http://localhost:5174",
            "http://localhost:3000"
        ],
        methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
        credentials: true,
        // allowedHeaders: ["Content-Type", "Authorization"],
    }
));


app.get('/api/message',(req,res)=>{
    res.json({message:"Hello from the new Server"})
});

app.listen(PORT,()=>{
    console.log(`Server is running at http://localhost:${PORT}`);
})
