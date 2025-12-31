import mongoose from "mongoose";
const blogSchema = new mongoose.Schema(
  {
    title: {            
        type: String,
        required: [true, "Title is required"],
    },
    body: {
        type: String,
        required: [true, "Body is required"],
    },  
    coverImageUrl: {
        type: String,
        required: false,
    },
    createdBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",    
    }
},{ timestamps: true}
);

const Blog = mongoose.model("blog", blogSchema);
export default Blog;