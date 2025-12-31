import { Router } from "express";
import Blog from "../Model/blogModel.js"
import multer from "multer";
const router = Router();
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, `./Public/Images`)
  },
  filename: function (req, file, cb) {
   const filename= Date.now() + "-" + file.originalname;
    cb(null, filename)
  }
})
const upload = multer({ storage: storage })

router.get("/blog",(req,res)=>{
    return res.render("addBlog",{
        user:req.user
    })
})

router.post("/blog/add",upload.single('coverImage'),(req,res)=>{
    
    const {title,body}=req.body;
    const coverImageUrl=req.file? `/Images/${req.file.filename}`:null;
    const createdBy=req.user._id;   
    Blog.create({
        title,body,coverImageUrl,createdBy
    }).then((blog)=>{       
    return res.send("Blog Created Successfully")
    })
    .catch((err)=>{
        console.log("Error in creating blog",err);
        return res.status(500).send("Internal Server Error")
    })
})
export default router;