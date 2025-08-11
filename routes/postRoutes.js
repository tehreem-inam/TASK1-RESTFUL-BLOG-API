import express from "express";
import { createPost, getPosts, updatePost, deletePost } from "../controllers/postController.js";
import { verifyToken } from "../middlewares/authMiddleware.js";
import { validateRequest } from "../middlewares/validateRequest.js";
import { validateCreatePost,validateUpdatePost } from "../validators/validators.js";
const router = express.Router();

router.post("/create", verifyToken, validateRequest(validateCreatePost), createPost);
router.get("/get", getPosts);
router.put("/:id", verifyToken, validateRequest(validateUpdatePost), updatePost);
router.delete("/:id", verifyToken, deletePost);

export default router;
