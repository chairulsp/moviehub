// ============================================
// backend/routes/blog.js
// ============================================
const express = require('express');
const pool = require('../config/database');
const { authenticateToken, isAdmin } = require('../middleware/auth');

const router = express.Router();

// Get all published blog posts
router.get('/', async (req, res) => {
    try {
        const { page = 1, limit = 10, category } = req.query;
        const offset = (page - 1) * limit;
        
        let query = `SELECT b.*, u.username as author_name 
                     FROM blog_posts b 
                     LEFT JOIN users u ON b.author_id = u.id 
                     WHERE b.status = 'published'`;
        let countQuery = `SELECT COUNT(*) as total FROM blog_posts WHERE status = 'published'`;
        const params = [];

        if (category) {
            query += ' AND b.category = ?';
            countQuery += ' AND category = ?';
            params.push(category);
        }

        query += ' ORDER BY b.published_at DESC LIMIT ? OFFSET ?';
        
        const [posts] = await pool.execute(query, [...params, parseInt(limit), offset]);
        const [count] = await pool.execute(countQuery, params);

        res.json({
            posts,
            pagination: {
                currentPage: parseInt(page),
                totalPages: Math.ceil(count[0].total / limit),
                totalPosts: count[0].total
            }
        });
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch blog posts' });
    }
});

// Get single blog post by slug
router.get('/:slug', async (req, res) => {
    try {
        const [posts] = await pool.execute(
            `SELECT b.*, u.username as author_name 
             FROM blog_posts b 
             LEFT JOIN users u ON b.author_id = u.id 
             WHERE b.slug = ? AND b.status = 'published'`,
            [req.params.slug]
        );

        if (posts.length === 0) {
            return res.status(404).json({ error: 'Post not found' });
        }

        // Increment views
        await pool.execute(
            'UPDATE blog_posts SET views = views + 1 WHERE id = ?',
            [posts[0].id]
        );

        // Get related posts
        const [related] = await pool.execute(
            `SELECT id, title, slug, image_url, excerpt 
             FROM blog_posts 
             WHERE category = ? AND id != ? AND status = 'published' 
             LIMIT 3`,
            [posts[0].category, posts[0].id]
        );

        res.json({
            post: posts[0],
            relatedPosts: related
        });
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch blog post' });
    }
});

module.exports = router;