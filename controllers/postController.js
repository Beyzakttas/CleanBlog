const Post = require('../models/Post'); // Veritabanı modelimizi bağladık

// Ana sayfa: Tüm postları listeler
exports.getAllPosts = async (req, res) => {
  const posts = await Post.find({}).sort('-dateCreated');
  res.render('index', { posts });
};

// Tekil Post sayfası
exports.getPost = async (req, res) => {
  const post = await Post.findById(req.params.id);
  res.render('post', { post });
};

// Yeni Post oluşturma işlemi
exports.createPost = async (req, res) => {
  await Post.create(req.body);
  res.redirect('/');
};

// Post güncelleme işlemi
exports.updatePost = async (req, res) => {
  const post = await Post.findById(req.params.id);
  post.title = req.body.title;
  post.detail = req.body.detail;
  await post.save();
  res.redirect('/');
};

// Post silme işlemi
exports.deletePost = async (req, res) => {
  await Post.findByIdAndDelete(req.params.id);
  res.redirect('/');
};

// Düzenleme (edit) sayfasını açar
exports.getEditPage = async (req, res) => {
  const post = await Post.findById(req.params.id);
  res.render('edit_post', { post });
};