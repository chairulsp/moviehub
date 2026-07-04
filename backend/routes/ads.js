// ============================================
// backend/routes/ads.js
// ============================================
const express = require('express');
const pool = require('../config/database');
const router = express.Router();

// Get active ads
router.get('/', async (req, res) => {
    try {
        const { position } = req.query;
        let query = `SELECT * FROM ads WHERE is_active = true 
                     AND CURDATE() BETWEEN start_date AND end_date`;
        const params = [];

        if (position) {
            query += ' AND position = ?';
            params.push(position);
        }

        query += ' ORDER BY RAND() LIMIT 3';

        const [ads] = await pool.execute(query, params);
        res.json({ ads });
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch ads' });
    }
});

// Track ad click
router.post('/click/:id', async (req, res) => {
    try {
        await pool.execute(
            'UPDATE ads SET clicks = clicks + 1 WHERE id = ?',
            [req.params.id]
        );
        res.json({ success: true });
    } catch (error) {
        res.status(500).json({ error: 'Failed to track click' });
    }
});

// Track ad impression
router.post('/impression/:id', async (req, res) => {
    try {
        await pool.execute(
            'UPDATE ads SET impressions = impressions + 1 WHERE id = ?',
            [req.params.id]
        );
        res.json({ success: true });
    } catch (error) {
        res.status(500).json({ error: 'Failed to track impression' });
    }
});

module.exports = router;