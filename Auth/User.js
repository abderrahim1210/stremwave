const mongoose = require('mongoose');
const mongoURL = process.env.MONGODB_URL || 'mongodb://localhost:27017/streamwave';

mongoose.connect(mongoURL);

const userSchema = mongoose.Schema({
    id:{
        type:Number,
        required:true,
    },
    username:{
        type:String,
        required:true
    },
    email:{
        type:String,
        required:true
    },
    password:{
      type:String,
      required:true
    },
    role:{
        type:String,
        enum:['user','admin'],
        default:'user'
    },
    // created_at:{
    //     // type:mongoose.now
    // }
});

module.exports = User = mongoose.model('User',userSchema);