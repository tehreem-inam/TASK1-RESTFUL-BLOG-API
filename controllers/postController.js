import Post from "../models/Post.js";


export const createPost = async(req,res)=>{
    try {
        const {title,content} = req.body;
        if (!title || !content) {
            return res.status(400).json({ message: "Title and content are required" });
        }
    
        const post = await Post.create({
            title,
            content,
            author: req.user._id, 
        })
       
        return res.status(201).json({ message: "Post created successfully", post: post});

        
    } catch (error) {
        return res.status(400).json({ message: error.message });
        
    }
}
export const getPosts = async(req,res) =>{
    try {
        const posts = await Post.find().populate('author','email');
        if (posts.length === 0) {
            return res.status(404).json({ message: "No posts found" });
        }
        return res.status(200).json({ message: "Posts retrieved successfully", data: posts });

        
    } catch (error) {
        return res.status(400).json({ message: error.message });
        
    }
}

export const updatePost = async (req, res) => {
try {
  const post = await Post.findOneAndUpdate(
    { _id: req.params.id, author: req.user._id },
    req.body,
    { new: true }
  );
  if (!post) return res.status(404).json({ message: "Post not found or not yours" });
  res.status(200).json(post);
} catch (error) {
    return res.status(400).json({ message: error.message });
    
}
};
export const deletePost = async(req,res) =>{
    try {
        const {id} = req.params;
        const isPostExists = await Post.findOne({ _id: id,author: req.user._id });
        if (!isPostExists) {
            return res.status(404).json({ message: "Post not found or not yours" });
        }
         await Post.findByIdAndDelete({ _id: id });
        
        return res.status(200).json({ message: "Post deleted successfully" });
        
    } catch (error) {
        return res.status(400).json({ message: error.message });
        
    }
}