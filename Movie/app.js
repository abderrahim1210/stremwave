import express from 'express'
import Movie from './Movie.js'
import authenticate from "../middleware/authenticate.js";
const app = express();
app.use(express.json());
const PORT = process.env.PORT || 5000;

async function run() {
    app.post('/movie', authenticate, async (req, res) => {
        const { title, description, videoURL, isPremium } = req.body;
        if (!title || !videoURL) return res.status(404).json({ 'message': 'Title, videoURL fields is obligatory' });
        const movies = await Movie.find();
        const ids = movies.map(m => m.id);
        const last_id = ids.length > 0 ? Math.max(...ids) : 0;
        const id = last_id + 1;
        const payload = { id: id, title: title, description: description, videoURL: videoURL, isPremium: isPremium };
        const movie = Movie.create(payload);
        movie.save();
        return res.status(201).json({ 'meesage': 'Movie added successfully', movie });
    });
}

run();

app.listen(PORT, () => {
    console.log(`Movie server started at ${PORT}`);
});