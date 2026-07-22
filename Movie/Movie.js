import mongoose from 'mongoose'
const mongoURL = process.env.MONGODB_URL || 'mongodb://localhost:27017/streamwave';

mongoose.connect(mongoURL);

const movieSchema = mongoose.Schema({
    id:{
        type:Number,
        required:true
    },
    title:{
        type:String,
        required:true
    },
    description:{
        type:String
    },
    videoURL:{
        type:String
    },
    isPremium:{
        type:Boolean
    }
});

const Movie = mongoose.model('Movie',movieSchema);
export default Movie