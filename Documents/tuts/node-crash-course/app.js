const express = require('express');
const morgan = require('morgan');
//const mongoose = require('mongoose');
const blogRoutes = require('./routes/blogRoutes');

// express app
const app = express();

// Dummy blog data
const blogs = [
  { title: 'First Blog Post', snippet: 'This is a short intro to the first blog.' },
  { title: 'Second Blog Post', snippet: 'Here’s a glimpse of the second blog.' },
  { title: 'Third Blog Post', snippet: 'Another quick preview of blog number three.' }
];

// connect to mongodb & listen for requests
//const dbURI = "mongodb+srv://nurlanDevW:Dd040701mdb@blog-db.fkhqmaj.mongodb.net/blog-db?retryWrites=true&w=majority";

/*mongoose.connect(dbURI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => {
    console.log("✅ Connected to MongoDB");
    app.listen(3000, () => {
      console.log("🚀 Server running on port 3000");
    });
  })
  .catch(err => console.error("❌ MongoDB connection error:", err));*/

// start server directly (runs without MongoDB)
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT} (MongoDB disabled)`);
});


// register view engine
app.set('view engine', 'ejs');

// middleware & static files
app.use(express.static('public'));
app.use(express.urlencoded({ extended: true }));
app.use(morgan('dev'));
app.use((req, res, next) => {
  res.locals.path = req.path;
  next();
});

// routes
app.get('/', (req, res) => {
  res.redirect('/blogs');
});

app.get('/about', (req, res) => {
  res.render('about', { title: 'About' });
});

// blog routes
app.use('/blogs', blogRoutes);

// 404 page
app.use((req, res) => {
  res.status(404).render('404', { title: '404' });
});
