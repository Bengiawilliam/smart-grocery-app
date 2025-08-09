const express = require("express");
require('dotenv').config();

const app = express();

const {Product} = require('./models');
const {User} = require('./models')

app.get('/', (req, res)=> {
    res.send("Smart Grocery API Running...");
});

app.get('/products', async(req, res) => {
    const products = await Product.findAll();
    res.json(products);
});

const PORT = process.env.PORT;

app.post('/create', async (req, res)=>{
    try{
        const user = await User.create(req.body); 
        res.json({ message: "user registered successfuly", user});
     
    }
    catch(err){
        res.status(500).json({error : err.message});
    }
});
app.post('/login', async (req, res) =>{
    try{
        const user = await user.findOne({where: {username: req.body.username}});
        if (!user || user.validPassword(req.body.password)){
            return res.status(401).json({error: 'invalid credintials'});
        }
        const payload = { id: user.id, username: user.username};

        const token = jwt.sign(payload, process.env.JWT_SECRET, {expiresIn : '1h'});

        res.json({message: "login successful", token});
    }
    catch(err){
        res.status(500).json({error : err.message});
    }
});


app.listen(PORT, async () =>{
    console.log(`server running on PORT ${PORT}`);
});