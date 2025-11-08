import express from "express";
import bodyParser from "body-parser";
import path from "path";
import { fileURLToPath } from "url";

const app = express();
const port = 3000;
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use(bodyParser.urlencoded({extended:true}));
app.use(express.static("public"));

let posts = [];

//Home Page
app.get("/", (req,res) =>{
  res.render("index", {posts});
});

//New Post
app.get("/new", (req, res) => {
  res.render("new-post");
});

//handle post submission
app.post("/new", (req,res)=>{
    const{title, content} =req.body;
    posts.push({title, content});
    res.redirect("/");
});

// Single Post Page
app.get("/posts/:postTitle", (req, res) => {
  const requestedTitle = req.params.postTitle.toLowerCase();

  const foundPost = posts.find(post => 
    post.title.replace(/\s+/g, '-').toLowerCase() === requestedTitle
  );

  if (foundPost) {
    res.render("post", { post: foundPost });
  } else {
    res.status(404).send("Post not found");
  }
});

// Edit Post Page
app.get("/edit/:postTitle", (req, res) => {
  const requestedTitle = req.params.postTitle.toLowerCase();

  const foundPost = posts.find(post =>
    post.title.replace(/\s+/g, '-').toLowerCase() === requestedTitle
  );

  if (foundPost) {
    res.render("edit-post", { post: foundPost });
  } else {
    res.status(404).send("Post not found");
  }
});

// Handle Post Edit Submission
app.post("/edit/:postTitle", (req, res) => {
  const { originalTitle, title, content } = req.body;

  const postIndex = posts.findIndex(post =>
    post.title.replace(/\s+/g, '-').toLowerCase() === originalTitle.replace(/\s+/g, '-').toLowerCase()
  );

  if (postIndex !== -1) {
    posts[postIndex] = { title, content }; // update post
    res.redirect("/"); // go back to home page
  } else {
    res.status(404).send("Post not found");
  }
});

//Delete a Post
app.post("/delete/:postTitle", (req, res) => {
  const requestedTitle = req.params.postTitle.toLowerCase();

  posts = posts.filter(post =>
    post.title.replace(/\s+/g, '-').toLowerCase() !== requestedTitle
  );

  res.redirect("/");
});

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
