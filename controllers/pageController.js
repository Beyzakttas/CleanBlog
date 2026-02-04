// About sayfasını render eder
exports.getAboutPage = (req, res) => {
  res.render('about');
};

// Yeni post ekleme sayfasını render eder
exports.getAddPage = (req, res) => {
  res.render('add_post');
};