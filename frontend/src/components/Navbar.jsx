// ============================================
// frontend/src/components/Navbar.jsx
// ============================================
import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaFilm, FaSearch, FaHeart, FaBookmark, FaUser, FaSignOutAlt, FaBars, FaTimes, FaSun, FaMoon } from 'react-icons/fa';
import { useAuth } from '../context/AuthContext';
import './Navbar.css';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');
    const [showDropdown, setShowDropdown] = useState(false);
    const { user, isAuthenticated, logout } = useAuth();
    const navigate = useNavigate();

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const handleSearch = (e) => {
        e.preventDefault();
        if (searchQuery.trim()) {
            navigate(`/search?query=${encodeURIComponent(searchQuery)}`);
            setSearchQuery('');
            setIsOpen(false);
        }
    };

    const handleLogout = () => {
        logout();
        setShowDropdown(false);
        navigate('/');
    };

    return (
        <nav className={`navbar ${scrolled ? 'navbar-scrolled' : ''}`}>
            <div className="navbar-container">
                <Link to="/" className="navbar-brand">
                    <FaFilm className="brand-icon" />
                    <span>MovieHub</span>
                </Link>

                {/* Search Bar - Desktop */}
                <form className="search-form desktop-search" onSubmit={handleSearch}>
                    <div className="search-input-group">
                        <FaSearch className="search-icon" />
                        <input
                            type="text"
                            placeholder="Cari film..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="search-input"
                        />
                    </div>
                </form>

                {/* Hamburger Menu */}
                <button className="hamburger" onClick={() => setIsOpen(!isOpen)}>
                    {isOpen ? <FaTimes /> : <FaBars />}
                </button>

                {/* Navigation Links */}
                <div className={`navbar-menu ${isOpen ? 'active' : ''}`}>
                    {/* Search Bar - Mobile */}
                    <form className="search-form mobile-search" onSubmit={handleSearch}>
                        <div className="search-input-group">
                            <FaSearch className="search-icon" />
                            <input
                                type="text"
                                placeholder="Cari film..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="search-input"
                            />
                        </div>
                    </form>

                    <ul className="navbar-nav">
                        <li className="nav-item">
                            <Link to="/" className="nav-link" onClick={() => setIsOpen(false)}>
                                Beranda
                            </Link>
                        </li>
                        <li className="nav-item">
                            <Link to="/popular" className="nav-link" onClick={() => setIsOpen(false)}>
                                Populer
                            </Link>
                        </li>
                        <li className="nav-item">
                            <Link to="/top-rated" className="nav-link" onClick={() => setIsOpen(false)}>
                                Top Rated
                            </Link>
                        </li>
                        <li className="nav-item">
                            <Link to="/upcoming" className="nav-link" onClick={() => setIsOpen(false)}>
                                Coming Soon
                            </Link>
                        </li>
                    </ul>

                    <div className="navbar-actions">
                        {isAuthenticated ? (
                            <div className="user-menu">
                                <Link to="/favorites" className="icon-link" title="Favorites">
                                    <FaHeart />
                                    <span className="badge">3</span>
                                </Link>
                                <Link to="/watchlist" className="icon-link" title="Watchlist">
                                    <FaBookmark />
                                    <span className="badge">5</span>
                                </Link>
                                
                                <div 
                                    className="user-dropdown"
                                    onMouseEnter={() => setShowDropdown(true)}
                                    onMouseLeave={() => setShowDropdown(false)}
                                >
                                    <button className="user-avatar-btn">
                                        <img 
                                            src={user?.avatar_url || '/default-avatar.png'} 
                                            alt={user?.username}
                                            className="user-avatar"
                                        />
                                        <span className="username">{user?.username}</span>
                                    </button>
                                    
                                    {showDropdown && (
                                        <div className="dropdown-menu">
                                            <Link to="/profile" className="dropdown-item">
                                                <FaUser /> Profil Saya
                                            </Link>
                                            <Link to="/favorites" className="dropdown-item">
                                                <FaHeart /> Favorites
                                            </Link>
                                            <Link to="/watchlist" className="dropdown-item">
                                                <FaBookmark /> Watchlist
                                            </Link>
                                            <hr className="dropdown-divider" />
                                            <button onClick={handleLogout} className="dropdown-item logout-btn">
                                                <FaSignOutAlt /> Logout
                                            </button>
                                        </div>
                                    )}
                                </div>
                            </div>
                        ) : (
                            <div className="auth-buttons">
                                <Link to="/login" className="btn btn-secondary btn-sm">
                                    Masuk
                                </Link>
                                <Link to="/register" className="btn btn-primary btn-sm">
                                    Daftar
                                </Link>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;