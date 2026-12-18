const BlogModel = require("../Models/BlogsModel");

class BlogService {

    static async createBlog(title, description, author) {
            // create the blog object
        const blogObject = BlogModel({
            title,
            content: description,
            author: author,
        });

        // talk to the database to store it
        try {
            const response = await blogObject.save();
            return response;
        } catch (error) {
            throw error;
        }
    }

    static async getBlog() {

    }

    static async getBlogById(id) {

    }

    static async updateBlog(id, title, description) {

    }

    static async deleteBlog(id) {

    }

}


module.exports = BlogService;