import { Post } from "../models/post.model.js";

//create a post

const createPost = async (req, res) => {
  try {
    const { name, description, age } = req.body;

    if (!name || !description || !age) {
      return res.status(400).json({
        message: "All field are required",
      });
    }

    const post = await Post.create({ name, description, age });

    res.status(201).json({
      message: "Post created successfully",
      post,
    });
  } catch (error) {
    res.status(400).json({
      message: "Internal server Error",
      error,
    });
  }
};

//read all post

const getPosts = async (req, res) => {
  try {
    const posts = await Post.find();
    res.status(200).json(posts);
  } catch (error) {
    res.status(400).json({
      message: "Internal server Error",
      error,
    });
  }
};

// update the post

const updatePost = async (req, res) => {
  try {
    //basic validation
    if (Object.keys(req.body).length === 0) {
      return res.status(400).json({
        message: "No data provided for update",
      });
    }
    const post = await Post.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });

    if (!post)
      return res.status(404).json({
        message: "Post not found",
      });

    res.status(200).json({
      message: "Post Updated Sucessfully",
      post,
    });
  } catch (error) {
    res.status(400).json({
      message: "Internal server Error",
      error,
    });
  }
};

const deletePost = async (req, res) => {
  try {
    const deleted = await Post.findByIdAndDelete(req.params.id);
    if (!deleted)
      return res.status(404).json({
        message: "Post not found",
      });

    res.status(200).json({
      message: "Post  sucessfully deleted",
    });
  } catch (error) {
    res.status(400).json({
      message: "Internal server Error",
      error,
    });
  }
};
export { createPost, getPosts, updatePost, deletePost };
