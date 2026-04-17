import express from "express"
import cors from "cors";
import dotenv from "dotenv";
import weatherRoutes from "./routes/weather.js"
import newsRoutes from "./routes/news.js"
import forecastRoutes from "./routes/forecast.js"

dotenv.config();

const app = express();
const PORT = 5000;

//Middleware
app.use(cors()); 
app.use(express.json());

//route middleware
app.use("/api/weather",weatherRoutes);
app.use("/api/news",newsRoutes);
app.use("/api/forecast",forecastRoutes);

//Test Route
app.get("/",(_,res) =>{
    res.send("Weather API is running ❤️")
})


app.listen(PORT,()=>{
    console.log(`Server listening to the port ${PORT}...`);
})