// app.js
const express = require('express');
const app = express();
const port = 3001;

// Dùng EJS làm template engine
app.set('view engine', 'ejs');

// Folder public chứa CSS, JS, hình ảnh
app.use(express.static('public'));

// Dữ liệu mẫu cho list/detail
const projects = [
    {id: 1, name: 'Project 1', description: 'Description 1', image: 'demo-image-01.jpg', status: 'done'},
    {id: 2, name: 'Project 2', description: 'Description 2', image: 'demo-image-02.jpg', status: 'in progress'}
];

// ----------------------- ROUTES ----------------------- //

// Trang chủ
app.get('/', (req, res) => {
    res.render('index'); // index.ejs
});

// Trang danh sách
app.get('/list', (req, res) => {
    res.render('list', { projects }); // list.ejs nhận mảng projects
});

// Trang chi tiết động
app.get('/detail/:id', (req, res) => {
    const project = projects.find(p => p.id == req.params.id);
    if (!project) return res.send('Project not found');
    res.render('detail', { project }); // detail.ejs nhận 1 project
});

// Trang liên hệ
app.get('/contact', (req, res) => {
    res.render('contact'); // contact.ejs
});

// ----------------------- START SERVER ----------------------- //
app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});