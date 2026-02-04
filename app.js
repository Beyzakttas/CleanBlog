const express = require('express');
const mongoose = require('mongoose');
const methodOverride = require('method-override');
const path = require('path');

// 1. Controller Dosyalarını Dahil Et
const postController = require('./controllers/postController');
const pageController = require('./controllers/pageController');

const app = express();

// VERİTABANI BAĞLANTISI
mongoose.connect('mongodb://127.0.0.1:27017/cleanblog-test-db');

// EJS AYARI
app.set('view engine', 'ejs');

// MIDDLEWARES
app.use(express.static('public'));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(methodOverride('_method', {
  methods: ['POST', 'GET']
}));

// ROUTES - POST İŞLEMLERİ (postController)
app.get('/', postController.getAllPosts);
app.get('/posts/:id', postController.getPost);
app.get('/posts/edit/:id', postController.getEditPage);
app.post('/posts', postController.createPost);
app.put('/posts/:id', postController.updatePost);
app.delete('/posts/:id', postController.deletePost);

// ROUTES - SAYFA YÖNLENDİRMELERİ (pageController)
app.get('/about', pageController.getAboutPage);
app.get('/add_post', pageController.getAddPage);

// SUNUCU BAŞLATMA
const port = 3000;
app.listen(port, () => {
  console.log(`Sunucu ${port} portunda başlatıldı...`);
});