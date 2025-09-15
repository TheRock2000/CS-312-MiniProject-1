import express from 'express';
import bodyParser from 'body-parser';
import uniqid from 'uniqid';

const app = express();
const PORT = 3000;
const posts = [];
const categories = ["Lifestyle", "News", "Education", "Technology", "Entertainment", "Science", "Politics", "Health", "Sports", "Business"];

app.use(express.static('public'));
app.use(bodyParser.urlencoded({ extended: true }));
app.set('view engine', 'ejs');

app.get('/', (req, res) => {
  res.render('index.ejs', { posts });
});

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
  
  res.redirect('/');
});

app.get('/edit/:uid', (req, res) => {
  const post = posts.find(p => p.uid === req.params.uid);
  if (!post) return res.redirect('/');
  res.render('edit.ejs', { post });
});

app.post('/edit/:uid', (req, res) => {
  const post = posts.find(p => p.uid === req.params.uid);
  if (post){
    post.userName = req.body.userName.trim();
    post.title = req.body.title.trim();
    post.userInput = req.body.userInput.trim();
    post.timestamp = new Date().toLocaleString();
  }
  res.redirect('/');
});

app.get('/delete/:uid', (req, res) => {
  const index = posts.findIndex(p => p.uid === req.params.uid);
  if (index !== -1) {
    posts.splice(index, 1); 
  }
  res.redirect('/');
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});