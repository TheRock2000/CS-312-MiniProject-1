//This imports express, body parser, and uniqid modules for project
import express from 'express';
import bodyParser from 'body-parser';
import uniqid from 'uniqid';

//Constant Values for the app to work. Categories is not used as I got lazy
const app = express();
const PORT = 3000;
const posts = [];
const categories = ["Lifestyle", "News", "Education", "Technology", "Entertainment", "Science", "Politics", "Health", "Sports", "Business"];

//creates the instance of the express app and sets up middleware
app.use(express.static('public'));
app.use(bodyParser.urlencoded({ extended: true }));
app.set('view engine', 'ejs');

//Routes for the app
//Home route to display all posts
app.get('/', (req, res) => {
  res.render('index.ejs', { posts });
});

//Route to handle new post submissions
app.post('/submit', (req, res) => {
  const {userInput, userName, title} = req.body;
  let uid = uniqid();
  let timestamp = new Date().toLocaleString();
  if(userInput && userInput.trim() !== ''
     && userName && userName.trim() !== ''
     && title && title.trim() !== '') {
    posts.push({uid, userInput: userInput.trim() , userName: userName.trim(), title: title.trim(), timestamp});
    console.log(uid, userInput, userName, title,timestamp);
  }
  //return to home page after submission
  res.redirect('/');
});

//Routes to edit post and render the edit form
app.get('/edit/:uid', (req, res) => {
  const post = posts.find(p => p.uid === req.params.uid);
  if (!post) return res.redirect('/');
  res.render('edit.ejs', { post });
});

//Handles the editting of a post
app.post('/edit/:uid', (req, res) => {
  const post = posts.find(p => p.uid === req.params.uid);
  if (post){
    post.userName = req.body.userName.trim();
    post.title = req.body.title.trim();
    post.userInput = req.body.userInput.trim();
    post.timestamp = new Date().toLocaleString();
  }
  //return to home page after editing
  res.redirect('/');
});

//Handles deletion of a post
app.get('/delete/:uid', (req, res) => {
  const index = posts.findIndex(p => p.uid === req.params.uid);
  if (index !== -1) {
    posts.splice(index, 1); 
  }
  res.redirect('/');
});

//Starts the server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});