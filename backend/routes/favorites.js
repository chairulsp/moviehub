// ============================================
// backend/routes/favorites.js
// ============================================
const express = require('express');
const pool = require('../config/database');
const { authenticateToken } = require('../middleware/auth');

const router = express.Router();

// All favorites routes require authentication
router.use(authenticateToken);

// Get all favorites for user
router.get('/', async (req, res) => {
    try {
        const userId = req.user.id;
        const [favorites] = await pool.execute(
            'SELECT * FROM favorites WHERE user_id = ? ORDER BY added_at DESC',
            [userId]
        );
        res.json({ favorites });
    } catch (error) {
        console.error('Error fetching favorites:', error);
        res.status(500).json({ error: 'Failed to fetch favorites' });
    }
});

// Check if movie is favorited
router.get('/check/:movieId', async (req, res) => {
    try {
        const userId = req.user.id;
        const movieId = req.params.movieId;

        const [rows] = await pool.execute(
            'SELECT id FROM favorites WHERE user_id = ? AND movie_id = ?',
            [userId, movieId]
        );

        res.json({ isFavorited: rows.length > 0 });
    } catch (error) {
        console.error('Error checking favorite:', error);
        res.status(500).json({ error: 'Failed to check favorite' });
    }
});

// Add to favorites
router.post('/', async (req, res) => {
    try {
        const userId = req.user.id;
        const { movie_id, movie_title, poster_path, vote_average, release_date, overview } = req.body;

        // Check if already exists
        const [existing] = await pool.execute(
            'SELECT id FROM favorites WHERE user_id = ? AND movie_id = ?',
            [userId, movie_id]
        );

        if (existing.length > 0) {
            return res.status(400).json({ error: 'Movie already in favorites' });
        }

        const [result] = await pool.execute(
            `INSERT INTO favorites 
            (user_id, movie_id, movie_title, poster_path, vote_average, release_date, overview) 
            VALUES (?, ?, ?, ?, ?, ?, ?)`,
            [userId, movie_id, movie_title, poster_path, vote_average, release_date, overview]
        );

        res.status(201).json({
            success: true,
            message: 'Added to favorites',
            favorite: { id: result.insertId, movie_id, movie_title }
        });
    } catch (error) {
        console.error('Error adding to favorites:', error);
        res.status(500).json({ error: 'Failed to add to favorites' });
    }
});

// Remove from favorites
router.delete('/:movieId', async (req, res) => {
    try {
        const userId = req.user.id;
        const movieId = req.params.movieId;

        const [result] = await pool.execute(
            'DELETE FROM favorites WHERE user_id = ? AND movie_id = ?',
            [userId, movieId]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({ error: 'Favorite not found' });
        }

        res.json({ success: true, message: 'Removed from favorites' });
    } catch (error) {
        console.error('Error removing favorite:', error);
        res.status(500).json({ error: 'Failed to remove favorite' });
    }
});

// Get favorites count
router.get('/count', async (req, res) => {
    try {
        const userId = req.user.id;
        const [rows] = await pool.execute(
            'SELECT COUNT(*) as count FROM favorites WHERE user_id = ?',
            [userId]
        );
        res.json({ count: rows[0].count });
    } catch (error) {
        console.error('Error counting favorites:', error);
        res.status(500).json({ error: 'Failed to count favorites' });
    }
});

module.exports = router;