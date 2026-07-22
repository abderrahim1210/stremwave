const express = require('express');
const app = express();
app.use(express.json());
const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');
const PORT = process.env.PORT || 4000;
const mongodbURL = process.env.MONGODB_URL || 'mongodb://localhost:27017/streamwave';
const SECRET_KEY = process.env.SECRET_KEY || 'STREAMWAVE';
const User = require('./User');
async function run() {

    app.post('/signup', async (req, res) => {
        const { username, email, password } = req.body;
        if (!username || !email || !password) return res.status(404).json({ 'message': 'All fields is obligatory' });
        const users = await User.find();
        const ids = await users.map(u => u.id);
        const last_id = ids.length > 0 ? Math.max(...ids) : 0;
        const id = last_id + 1;
        const hashedPass = await bcrypt.hash(password, 5);
        const payload = { id:id, username:username, email:email, password:hashedPass };
        const user = await User.create(payload);
        user.save();
        return res.status(201).json({ 'message': 'User created successfully', user });
    });

    app.post('/login', async (req,res) => {
        const { email, password } = req.body;
        const users = await User.find();
        const user = users.find(u => u.email === email);
        if (!user) return res.status(404).json({'message':'User not found'});
        const restorePass = await bcrypt.compare(password,user.password);
        if (!restorePass) return res.status(403).json({'message':'Password not correct'});
        const token = jwt.sign(user.toObject(),SECRET_KEY,{expiresIn:'24h'});
        return res.status(200).json({'message':'You are logged successfully',token});
    });
}

run();

app.listen(PORT, () => {
    console.log(`Server started ${PORT}`);
});