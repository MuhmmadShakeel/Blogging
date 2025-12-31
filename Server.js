import express, { urlencoded } from 'express';
import userRouter from './Route/userRoute.js'
import blogRouter from './Route/blog.js'
import { fileURLToPath } from "url";
import mongoose from 'mongoose';
import path from 'path';
import Blog from './Model/blogModel.js';
import cookieParser from "cookie-parser";
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
import { checkForAuthenticationCookie } from './Middleware/authentic.js';
const app = express();
const PORT = 8000;
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
mongoose.connect("mongodb://localhost:27017/bloging")
.then(()=>console.log("DataBase Connected Successfully"))
.catch((err)=>console.log("Error in connecting the database",err))

app.use(cookieParser());
app.use(checkForAuthenticationCookie("token"));

app.use((req, res, next) => {
  res.locals.user = req.user || null;
  next();
});
app.use(express.static(path.resolve("./Public")));
// routes AFTER this
const allblogs=await Blog.find().sort({createdAt:-1})
app.use(express.urlencoded({extended:false}))
app.get("/", (req, res) => {
    res.render("home",{
        user:req.user,
        blog:allblogs
    });
});
app.use("/",userRouter)
app.use("/",blogRouter)
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});