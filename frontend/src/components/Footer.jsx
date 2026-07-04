// ============================================
// frontend/src/components/Footer.jsx
// ============================================
import React from 'react';
import { Link } from 'react-router-dom';
import { FaFilm, FaFacebook, FaTwitter, FaInstagram, FaYoutube, FaTelegram, FaHeart } from 'react-icons/fa';
import './Footer.css';

const Footer = () => {
    return (
        <footer className="footer">
            <div className="footer-content">
                <div className="footer-grid">
                    {/* About Section */}
                    <div className="footer-section">
                        <div className="footer-brand">
                            <FaFilm className="footer-brand-icon" />
                            <h3>MovieHub</h3>
                        </div>
                        <p className="footer-description">
                            Temukan film terbaru, review, dan rekomendasi terbaik. 
                            Website informasi film terlengkap di Indonesia.
                        </p>
                        <div className="social-links">
                            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="social-link">
                                <FaFacebook />
                            </a>
                            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="social-link">
                                <FaTwitter />
                            </a>
                            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="social-link">
                                <FaInstagram />
                            </a>
                            <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="social-link">
                                <FaYoutube />
                            </a>
                            <a href="https://t.me" target="_blank" rel="noopener noreferrer" className="social-link">
                                <FaTelegram />
                            </a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div className="footer-section">
                        <h4>Menu Cepat</h4>
                        <ul className="footer-links">
                            <li><Link to="/">Beranda</Link></li>
                            <li><Link to="/popular">Film Populer</Link></li>
                            <li><Link to="/top-rated">Top Rated</Link></li>
                            <li><Link to="/upcoming">Coming Soon</Link></li>
                            <li><Link to="/search">Cari Film</Link></li>
                        </ul>
                    </div>

                    {/* Categories */}
                    <div className="footer-section">
                        <h4>Kategori</h4>
                        <ul className="footer-links">
                            <li><Link to="/popular">Action</Link></li>
                            <li><Link to="/popular">Comedy</Link></li>
                            <li><Link to="/popular">Drama</Link></li>
                            <li><Link to="/popular">Horror</Link></li>
                            <li><Link to="/popular">Sci-Fi</Link></li>
                        </ul>
                    </div>

                    {/* Support */}
                    <div className="footer-section">
                        <h4>Bantuan</h4>
                        <ul className="footer-links">
                            <li><Link to="/about">Tentang Kami</Link></li>
                            <li><Link to="/contact">Hubungi Kami</Link></li>
                            <li><Link to="/privacy">Kebijakan Privasi</Link></li>
                            <li><Link to="/terms">Syarat & Ketentuan</Link></li>
                            <li><Link to="/faq">FAQ</Link></li>
                        </ul>
                    </div>

                    {/* Newsletter */}
                    <div className="footer-section newsletter-section">
                        <h4>Newsletter</h4>
                        <p>Dapatkan update film terbaru langsung ke email Anda!</p>
                        <form className="newsletter-form" onSubmit={(e) => e.preventDefault()}>
                            <div className="newsletter-input-group">
                                <input 
                                    type="email" 
                                    placeholder="Email address..." 
                                    className="newsletter-input"
                                    required
                                />
                                <button type="submit" className="newsletter-btn">
                                    Subscribe
                                </button>
                            </div>
                        </form>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="footer-bottom">
                    <div className="footer-bottom-content">
                        <p>&copy; {new Date().getFullYear()} MovieHub. All rights reserved.</p>
                        <p className="made-with">
                            Made with <FaHeart className="heart-icon" /> in Indonesia
                        </p>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;