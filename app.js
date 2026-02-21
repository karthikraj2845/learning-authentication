const cookieParser = require('cookie-parser');
const express = require('express');
const app = express();
const path = require('path');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const userModel = require('./models/user');
app.set('view engine', 'ejs');
app.use(cookieParser());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));
// const bcrypt = require('bcrypt');
// app.get("/", (req, res) => {
//     let token = jwt.sign({email:"karthik@gmail.com"},"secret");
//     res.cookie("token",token);
//     console.log(token);
//     res.send("done")
//     // res.cookie("name","karthik");
//     // res.send("done");
//     // bcrypt.genSalt(10, function(err, salt) {
//     // bcrypt.hash("pololololoo", salt, function(err, hash) {
//     //     console.log(salt)
//     //     console.log(hash);
//     // });
//     // });
//     // bcrypt.compare("pololololoo", "$2b$10$ru4Nsrghhntw7jnDxk4vVu7evIKxtMfPZ54z7OcCOLVGQSOKTEeZ.", function (err, result) {
//     //     console.log(result);

//     // })
// })    
//     // app.get("/read",  (req,res) => {
//     //     res.send("read page");
//     //     // console.log(req.cookies);
//     // })
//     // bcrypt.genSalt(saltRounds, function(err, salt) {
//     //     bcrypt.hash(myPlaintextPassword, salt, function(err, hash) {
//     //         // Store hash in your password DB.
//     //     });
//     // });
// app.get("/read",(req,res) =>{
//     let data = jwt.verify(req.cookies.token,"secret");
//     console.log(data);
// })   
app.get("/", (req, res) => {
    res.render('index');
})
app.post('/create', async (req, res) => {
    let { username, email, password, age } = req.body;
    bcrypt.genSalt(10, (err, salt) => {
        bcrypt.hash(password, salt, async (err, hash) => {
            let createdUser = await userModel.create({
                username,
                email,
                password:hash,
                age
            })
            let token = jwt.sign({email},"shhhhhhhh");
            res.cookie("token",token);
            res.send(createdUser);
            // console.log(hash);
        })
    })
});
app.get('/login',(req,res) =>{
    res.render('login');
})
app.post('/login',async (req,res) => {
    let user = await userModel.findOne({email:req.body.email});
    if (!user) return res.send("something went wrong");
    bcrypt.compare(req.body.password,user.password,(err,result) =>{
        console.log(req.body.password,user.password)
        if (result) { 
            let token = jwt.sign({email:user.email},"shhhhhhhh");
            res.cookie("token",token);
            res.send("yes,you can login...")

        }else res.send("No,you can't login")
    })

})
app.get('/logout',(req,res) =>{
    res.cookie("token","")
    res.redirect('/')
})
app.listen(3000);