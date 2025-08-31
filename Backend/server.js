import express from "express"
import router from "./src/routes/routes.js"
import { connectdb } from "./src/config/db.js"
import ratelimiter from "./src/middleware/ratelimit.js"
import dotenv from "dotenv"
import cors from "cors"

dotenv.config();
// console.log(process.env.MONGO_URI) 

const app = express()

const PORT = process.env.PORT || 5001


// middlewares
app.use(
    cors({
    origin: "http://localhost:5173"
})
);
app.use(express.json()); // this middleware will parse json bodies: req.body
app.use(ratelimiter)
app.use("/api/notes", router)

connectdb().then(() => {
app.listen(PORT, () => {
    console.log("server is running on PORT:", PORT)
})
})