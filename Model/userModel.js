import mongoose from "mongoose";
import { randomBytes, createHmac } from "crypto";
import { createTokenForUser } from "../Services/Authentication.js";
const userSchema = new mongoose.Schema(
  {
    fullname: {
      type: String,
      required: [true, "Fullname is required"],
    },
    email: {
      type: String,
      required: [true, "Email is required"],
      unique: true,
    },
    salt: {
      type: String,
    },
    password: {
      type: String,
      required: [true, "Password is required"],
    },
    profileImageUrl: {
      type: String,
      default: "./images/user.avif",
    },
    role: {
      type: String,
      enum: ["user", "admin"],
      default: "user",
    },
  },
  { timestamps: true }
);

// 🔐 Hash password before saving (Mongoose 7+ correct way)
userSchema.pre("save", async function () {
  if (!this.isModified("password")) return;

  const salt = randomBytes(16).toString("hex");
  const hashedPassword = createHmac("sha256", salt)
    .update(this.password)
    .digest("hex");

  this.salt = salt;
  this.password = hashedPassword;
});

// 🔑 Instance method for password validation
userSchema.methods.isValidPasswordandgeneratingToken = function (inputPassword) {
  const hashedInput = createHmac("sha256", this.salt)
    .update(inputPassword)
    .digest("hex");
  if(hashedInput!==this.password)
        throw new Error("INVALID_CREDENTIALS");

    const token=createTokenForUser(this)
  return token;
};

const User = mongoose.model("User", userSchema);
export default User;
