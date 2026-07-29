const express = require('express');
const multer = require('multer');
const uploadFile = require('./services/storage.service');
const postModel = require('./models/post.model')
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

const upload = multer({ storage: multer.memoryStorage() })

// BADLAV 1: Route ke shuru mein /api lagaya hai
app.post('/api/createpost', upload.single('Image'), async (req, res) => {
    console.log(req.body);
    console.log(req.file);  

    try {
        const result = await uploadFile(req.file.buffer)
       
        const post = await postModel.create({
            Image: result.url,
            caption: req.body.caption
        })
        return res.status(201).json({
            message: "Post Created Successfully",
            post
        })
    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: "Internal Server Error", error: error.message });
    }
})

// BADLAV 2: Route ke shuru mein /api lagaya hai
app.get('/api/posts', async (req, res) => {
    try {
        const posts = await postModel.find()
        return res.status(200).json({
            message: "Post Fetch Successfully", 
            posts
        })
    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: "Internal Server Error", error: error.message });
    }
})

module.exports = app;
