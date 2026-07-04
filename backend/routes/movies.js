// ============================================
// backend/routes/movies.js
// ============================================
const express = require('express');
const axios = require('axios');
const router = express.Router();

const TMDB_API_KEY = process.env.TMDB_API_KEY;
const TMDB_BASE_URL = 'https://api.themoviedb.org/3';

// Now Playing
router.get('/now-playing', async (req, res) => {
    try {
        const { page = 1, language = 'id-ID' } = req.query;
        const response = await axios.get(`${TMDB_BASE_URL}/movie/now_playing`, {
            params: {
                api_key: TMDB_API_KEY,
                language,
                page,
                region: 'ID'
            }
        });
        res.json(response.data);
    } catch (error) {
        console.error('Error fetching now playing:', error.message);
        res.status(500).json({ error: 'Failed to fetch movies' });
    }
});

// Popular
router.get('/popular', async (req, res) => {
    try {
        const { page = 1, language = 'id-ID' } = req.query;
        const response = await axios.get(`${TMDB_BASE_URL}/movie/popular`, {
            params: {
                api_key: TMDB_API_KEY,
                language,
                page
            }
        });
        res.json(response.data);
    } catch (error) {
        console.error('Error fetching popular:', error.message);
        res.status(500).json({ error: 'Failed to fetch popular movies' });
    }
});

// Top Rated
router.get('/top-rated', async (req, res) => {
    try {
        const { page = 1, language = 'id-ID' } = req.query;
        const response = await axios.get(`${TMDB_BASE_URL}/movie/top_rated`, {
            params: {
                api_key: TMDB_API_KEY,
                language,
                page
            }
        });
        res.json(response.data);
    } catch (error) {
        console.error('Error fetching top rated:', error.message);
        res.status(500).json({ error: 'Failed to fetch top rated movies' });
    }
});

// Upcoming
router.get('/upcoming', async (req, res) => {
    try {
        const { page = 1, language = 'id-ID' } = req.query;
        const response = await axios.get(`${TMDB_BASE_URL}/movie/upcoming`, {
            params: {
                api_key: TMDB_API_KEY,
                language,
                page
            }
        });
        res.json(response.data);
    } catch (error) {
        console.error('Error fetching upcoming:', error.message);
        res.status(500).json({ error: 'Failed to fetch upcoming movies' });
    }
});

// Search Movies
router.get('/search', async (req, res) => {
    try {
        const { query, page = 1, language = 'id-ID' } = req.query;
        if (!query) {
            return res.status(400).json({ error: 'Query parameter required' });
        }

        const response = await axios.get(`${TMDB_BASE_URL}/search/movie`, {
            params: {
                api_key: TMDB_API_KEY,
                query,
                language,
                page
            }
        });
        res.json(response.data);
    } catch (error) {
        console.error('Error searching movies:', error.message);
        res.status(500).json({ error: 'Failed to search movies' });
    }
});

// Movie Detail
router.get('/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const { language = 'id-ID' } = req.query;

        const response = await axios.get(`${TMDB_BASE_URL}/movie/${id}`, {
            params: {
                api_key: TMDB_API_KEY,
                language,
                append_to_response: 'credits,videos,recommendations,similar,images'
            }
        });
        res.json(response.data);
    } catch (error) {
        console.error('Error fetching movie detail:', error.message);
        if (error.response && error.response.status === 404) {
            return res.status(404).json({ error: 'Movie not found' });
        }
        res.status(500).json({ error: 'Failed to fetch movie detail' });
    }
});

// Movie Trailers
router.get('/:id/videos', async (req, res) => {
    try {
        const { id } = req.params;
        const response = await axios.get(`${TMDB_BASE_URL}/movie/${id}/videos`, {
            params: {
                api_key: TMDB_API_KEY
            }
        });
        res.json(response.data);
    } catch (error) {
        console.error('Error fetching videos:', error.message);
        res.status(500).json({ error: 'Failed to fetch videos' });
    }
});

// Similar Movies
router.get('/:id/similar', async (req, res) => {
    try {
        const { id } = req.params;
        const { language = 'id-ID' } = req.query;
        const response = await axios.get(`${TMDB_BASE_URL}/movie/${id}/similar`, {
            params: {
                api_key: TMDB_API_KEY,
                language
            }
        });
        res.json(response.data);
    } catch (error) {
        console.error('Error fetching similar movies:', error.message);
        res.status(500).json({ error: 'Failed to fetch similar movies' });
    }
});

// Genres
router.get('/genre/list', async (req, res) => {
    try {
        const { language = 'id-ID' } = req.query;
        const response = await axios.get(`${TMDB_BASE_URL}/genre/movie/list`, {
            params: {
                api_key: TMDB_API_KEY,
                language
            }
        });
        res.json(response.data);
    } catch (error) {
        console.error('Error fetching genres:', error.message);
        res.status(500).json({ error: 'Failed to fetch genres' });
    }
});

module.exports = router;