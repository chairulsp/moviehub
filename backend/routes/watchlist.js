// ============================================
// backend/routes/watchlist.js
// ============================================
const express = require('express');
const pool = require('../config/database');
const { authenticateToken } = require('../middleware/auth');

const router = express.Router();

router.use(authenticateToken);

// Get watchlist
router.get('/', async (req, res) => {
    try {
        const [items] = await pool.execute(
            'SELECT * FROM watchlist WHERE user_id = ? ORDER BY added_at DESC',
            [req.user.id]
        );
        res.json({ watchlist: items });
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch watchlist' });
    }
});

// Add to watchlist
router.post('/', async (req, res) => {
    try {
        const { movie_id, movie_title, poster_path, vote_average, release_date } = req.body;
        
        const [existing] = await pool.execute(
            'SELECT id FROM watchlist WHERE user_id = ? AND movie_id = ?',
            [req.user.id, movie_id]
        );

        if (existing.length > 0) {
            return res.status(400).json({ error: 'Already in watchlist' });
        }

        await pool.execute(
            `INSERT INTO watchlist (user_id, movie_id, movie_title, poster_path, vote_average, release_date)
             VALUES (?, ?, ?, ?, ?, ?)`,
            [req.user.id, movie_id, movie_title, poster_path, vote_average, release_date]
        );

        res.status(201).json({ success: true, message: 'Added to watchlist' });
    } catch (error) {
        res.status(500).json({ error: 'Failed to add to watchlist' });
    }
});

// Toggle watched status
router.put('/:movieId/toggle-watched', async (req, res) => {
    try {
        await pool.execute(
            'UPDATE watchlist SET watched = NOT watched WHERE user_id = ? AND movie_id = ?',
            [req.user.id, req.params.movieId]
        );
        res.json({ success: true });
    } catch (error) {
        res.status(500).json({ error: 'Failed to update watchlist' });
    }
});

// Remove from watchlist
router.delete('/:movieId', async (req, res) => {
    try {
        await pool.execute(
            'DELETE FROM watchlist WHERE user_id = ? AND movie_id = ?',
            [req.user.id, req.params.movieId]
        );
        res.json({ success: true });
    } catch (error) {
        res.status(500).json({ error: 'Failed to remove from watchlist' });
    }
});

module.exports = router;