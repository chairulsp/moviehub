// ============================================
// frontend/src/components/MovieCard.jsx
// ============================================
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FaStar, FaHeart, FaBookmark, FaPlay, FaCalendarAlt } from 'react-icons/fa';
import { useAuth } from '../context/AuthContext';
import { addToFavorites, removeFromFavorites, addToWatchlist } from '../services/api';
import { toast } from 'react-toastify';
import './MovieCard.css';

const MovieCard = ({ movie, isFavorite, onFavoriteToggle }) => {
    const [isHovered, setIsHovered] = useState(false);
    const [imageLoaded, setImageLoaded] = useState(false);
    const [isFav, setIsFav] = useState(isFavorite || false);
    const { isAuthenticated } = useAuth();

    const posterUrl = movie.poster_path
        ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
        : 'https://via.placeholder.com/500x750/1a1a2e/e94560?text=No+Poster';

    const backdropUrl = movie.backdrop_path
        ? `https://image.tmdb.org/t/p/w780${movie.backdrop_path}`
        : null;

    const ratingColor = movie.vote_average >= 7 ? '#00c851' 
                       : movie.vote_average >= 5 ? '#ffd700' 
                       : '#e94560';

    const handleFavoriteClick = async (e) => {
        e.preventDefault();
        if (!isAuthenticated) {
            toast.info('Silakan login terlebih dahulu');
            return;
        }

        try {
            if (isFav) {
                await removeFromFavorites(movie.id);
                setIsFav(false);
                toast.success('Dihapus dari favorites');
            } else {
                await addToFavorites({
                    movie_id: movie.id,
                    movie_title: movie.title,
                    poster_path: movie.poster_path,
                    vote_average: movie.vote_average,
                    release_date: movie.release_date,
                    overview: movie.overview?.substring(0, 200)
                });
                setIsFav(true);
                toast.success('Ditambahkan ke favorites! ❤️');
            }
            if (onFavoriteToggle) onFavoriteToggle(movie.id);
        } catch (error) {
            toast.error('Gagal, coba lagi nanti');
        }
    };

    const handleWatchlistClick = async (e) => {
        e.preventDefault();
        if (!isAuthenticated) {
            toast.info('Silakan login terlebih dahulu');
            return;
        }

        try {
            await addToWatchlist({
                movie_id: movie.id,
                movie_title: movie.title,
                poster_path: movie.poster_path,
                vote_average: movie.vote_average,
                release_date: movie.release_date
            });
            toast.success('Ditambahkan ke watchlist! 📚');
        } catch (error) {
            toast.error('Gagal menambahkan ke watchlist');
        }
    };

    return (
        <div 
            className="movie-card"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
        >
            <Link to={`/movie/${movie.id}`} className="movie-card-link">
                <div className="movie-card-image-wrapper">
                    {!imageLoaded && (
                        <div className="image-placeholder">
                            <FaPlay className="placeholder-icon" />
                        </div>
                    )}
                    <img
                        src={posterUrl}
                        alt={movie.title}
                        className={`movie-poster ${imageLoaded ? 'loaded' : ''}`}
                        onLoad={() => setImageLoaded(true)}
                        loading="lazy"
                    />
                    
                    {isHovered && backdropUrl && (
                        <img
                            src={backdropUrl}
                            alt={movie.title}
                            className="movie-backdrop"
                        />
                    )}

                    <div className="movie-card-overlay">
                        <div className="overlay-actions">
                            <button 
                                className="overlay-btn play-btn"
                                title="Lihat Detail"
                            >
                                <FaPlay />
                            </button>
                            <button 
                                className={`overlay-btn fav-btn ${isFav ? 'active' : ''}`}
                                onClick={handleFavoriteClick}
                                title={isFav ? 'Hapus dari Favorites' : 'Tambah ke Favorites'}
                            >
                                <FaHeart />
                            </button>
                            <button 
                                className="overlay-btn watchlist-btn"
                                onClick={handleWatchlistClick}
                                title="Tambah ke Watchlist"
                            >
                                <FaBookmark />
                            </button>
                        </div>
                    </div>

                    <div className="movie-rating-badge" style={{ background: ratingColor }}>
                        <FaStar />
                        <span>{movie.vote_average?.toFixed(1)}</span>
                    </div>

                    {movie.adult && (
                        <div className="adult-badge">18+</div>
                    )}
                </div>

                <div className="movie-card-info">
                    <h3 className="movie-title">{movie.title}</h3>
                    <div className="movie-meta">
                        <span className="release-date">
                            <FaCalendarAlt />
                            {movie.release_date ? new Date(movie.release_date).getFullYear() : 'TBA'}
                        </span>
                    </div>
                    {movie.genre_ids && (
                        <div className="movie-genres">
                            {/* Genre will be mapped from parent */}
                        </div>
                    )}
                </div>
            </Link>
        </div>
    );
};

export default MovieCard;