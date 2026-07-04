// ============================================
// backend/routes/reviews.js
// ============================================
const express = require('express');
const pool = require('../config/database');
const { authenticateToken } = require('../middleware/auth');

const router = express.Router();

// Get reviews for movie (public)
router.get('/movie/:movieId', async (req, res) => {
    try {
        const [reviews] = await pool.execute(
            `SELECT r.*, u.username, u.avatar_url
             FROM reviews r
             JOIN users u ON r.user_id = u.id
             WHERE r.movie_id = ?
             ORDER BY r.created_at DESC`,
            [req.params.movieId]
        );
        res.json({ reviews });
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch reviews' });
    }
});

// Add review (authenticated)
router.post('/', authenticateToken, async (req, res) => {
    try {
        const { movie_id, rating, comment, contains_spoiler } = req.body;
        
        // Check if already reviewed
        const [existing] = await pool.execute(
            'SELECT id FROM reviews WHERE user_id = ? AND movie_id = ?',
            [req.user.id, movie_id]
        );

        if (existing.length > 0) {
            return res.status(400).json({ error: 'You already reviewed this movie' });
        }

        const [result] = await pool.execute(
            `INSERT INTO reviews (user_id, movie_id, rating, comment, contains_spoiler)
             VALUES (?, ?, ?, ?, ?)`,
            [req.user.id, movie_id, rating, comment, contains_spoiler || false]
        );

        res.status(201).json({
            success: true,
            review: {
                id: result.insertId,
                username: req.user.username,
                rating,
                comment
            }
        });
    } catch (error) {
        res.status(500).json({ error: 'Failed to add review' });
    }
});

// Update review
router.put('/:id', authenticateToken, async (req, res) => {
    try {
        const { rating, comment } = req.body;
        await pool.execute(
            'UPDATE reviews SET rating = ?, comment = ? WHERE id = ? AND user_id = ?',
            [rating, comment, req.params.id, req.user.id]
        );
        res.json({ success: true });
    } catch (error) {
        res.status(500).json({ error: 'Failed to update review' });
    }
});

// Delete review
router.delete('/:id', authenticateToken, async (req, res) => {
    try {
        await pool.execute(
            'DELETE FROM reviews WHERE id = ? AND user_id = ?',
            [req.params.id, req.user.id]
        );
        res.json({ success: true });
    } catch (error) {
        res.status(500).json({ error: 'Failed to delete review' });
    }
});

// Like review
router.post('/:id/like', authenticateToken, async (req, res) => {
    try {
        await pool.execute(
            'UPDATE reviews SET likes = likes + 1 WHERE id = ?',
            [req.params.id]
        );
        res.json({ success: true });
    } catch (error) {
        res.status(500).json({ error: 'Failed to like review' });
    }
});

module.exports = router;