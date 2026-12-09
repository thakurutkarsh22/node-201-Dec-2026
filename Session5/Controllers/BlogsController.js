const BlogModel = require("../Models/BlogsModel");

async function createBlog(req, res) {
    const {title, content, author} = req.body;

    // create the blog object

    const blogObject = BlogModel({
        title,
        content,
        author,
    });

    // talk to the database to store it
    try {
        const response = await blogObject.save();
        res.status(201).json({
            success: true,
            message: "Blog created successfully",
            data: response,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Blog creation failed",
            error: error,
        });
    }
    

}

async function getBlog(req, res) {
    try {
        const response = await BlogModel.find({});
        res.status(200).json({
            success: true,
            message: "Blogs fetched successfully",
            data: response,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Blogs fetching failed",
            error: error,
        });
    }
}

async function getBlogById(req, res) {
    const urlParams = req.params; // { id: "6b19738359a96e5f6fcaee56" }
    const id = urlParams.id; // 6b19738359a96e5f6fcaee56;

    try {
        const response = await BlogModel.find({_id: id});
        res.status(200).json({
            success: true,
            message: "Blog fetched successfully",
            data: response,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Blog fetching failed",
            error: error,
        });
    }
}

function updateBlog(req, res) {
    res.send("Blog updated");
}



async function deleteBlog(req, res) {
    const urlParams = req.params; // { id: "6b19738359a96e5f6fcaee56" }
    const id = urlParams.id; // 6b19738359a96e5f6fcaee56;

    try {
        const response = await BlogModel.findByIdAndDelete(id);
        res.status(200).json({
            success: true,
            message: "Blog deleted successfully",
            data: response,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Blog deletion failed",
            error: error,
        });
    }
}

module.exports = {
    createBlog,
    getBlog,
    updateBlog,
    getBlogById,
    deleteBlog,
}