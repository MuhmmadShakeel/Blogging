import User from "../Model/userModel.js";
import { Router } from "express";
const router = Router();
router.get("/signin",(req,res)=>{
    return res.render("signin")
})
router.get("/signup",(req,res)=>{
    return res.render("signup")
})

router.post("/signin", async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: "User not found" });
    }
    const token = user.isValidPasswordandgeneratingToken(password);
    return res.cookie("token", token).redirect("/");
  } catch (error) {
    if (error.message === "INVALID_CREDENTIALS") {
      return res.status(401).json({ message: "Invalid password" });
    }
    console.error(error);
    return res.status(500).json({ message: "Server error" });
  }
});

router.get("/logout",(req,res)=>{
  res.clearCookie("token");
  return res.redirect("/")  
})




router.post("/signup",async(req,res)=>{
    const {fullname,email,password}=req.body;
    await User.create({
    fullname,email,password    
    })
    return res.redirect("/")
})
export default router;