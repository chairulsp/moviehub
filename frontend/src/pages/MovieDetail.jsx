// ============================================
// frontend/src/pages/MovieDetail.jsx
// ============================================
import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { FaStar, FaHeart, FaBookmark, FaPlay, FaCalendarAlt, FaClock, FaMoneyBillWave, FaGlobe, FaImdb, FaShare, FaChevronLeft } from 'react-icons/fa';
import { useAuth } from '../context/AuthContext';
import { fetchMovieDetail, fetchReviews, addToFavorites, removeFromFavorites, addToWatchlist, addReview, checkFavorite } from '../services/api';
import { toast } from 'react-toastify';
import MovieCard from '../components/MovieCard';
import Loading from '../components/Loading';
import './MovieDetail.css';

const MovieDetail = () => {
    const { id } = useParams();
    const { isAuthenticated, user } = useAuth();
    const [movie, setMovie] = useState(null);
    const [reviews, setReviews] = useState([]);
    const [loading, setLoading] = useState(true);
    const [isFav, setIsFav] = useState(false);
    const [userReview, setUserReview] = useState({ rating: 0, comment: '' });
    const [showTrailer, setShowTrailer] = useState(false);

    useEffect(() => {
        loadMovieDetail();
        window.scrollTo(0, 0);
    }, [id]);

    const loadMovieDetail = async () => {
        setLoading(true);
        try {
            const [movieData, reviewsData] = await Promise.all([
                fetchMovieDetail(id),
                fetchReviews(id)
            ]);

            setMovie(movieData);
            setReviews(reviewsData.reviews || []);

            if (isAuthenticated) {
                const favData = await checkFavorite(id);
                setIsFav(favData.isFavorited);
            }
        } catch (error) {
            console.error('Error loading movie:', error);
            toast.error('Gagal memuat detail film');
        }
        setLoading(false);
    };

    const handleFavorite = async () => {
        if (!isAuthenticated) {
            toast.info('Silakan login terlebih dahulu');
            return;
        }

        try {
            if (isFav) {
                await removeFromFavorites(id);
                setIsFav(false);
                toast.success('Dihapus dari favorites');
            } else {
                await addToFavorites({
                    movie_id: movie.id,
                    movie_title: movie.title,
                    poster_path: movie.poster_path,
                    vote_average: movie.vote_average,
                    release_date: movie.release_date,
                    overview: movie.overview
                });
                setIsFav(true);
                toast.success('Ditambahkan ke favorites! ❤️');
            }
        } catch (error) {
            toast.error('Gagal, coba lagi');
        }
    };

    const handleWatchlist = async () => {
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

    const handleSubmitReview = async (e) => {
        e.preventDefault();
        if (!isAuthenticated) {
            toast.info('Silakan login terlebih dahulu');
            return;
        }

        try {
            await addReview({
                movie_id: id,
                rating: userReview.rating,
                comment: userReview.comment
            });
            toast.success('Review berhasil ditambahkan!');
            setUserReview({ rating: 0, comment: '' });
            loadMovieDetail(); // Reload reviews
        } catch (error) {
            toast.error('Gagal menambahkan review');
        }
    };

    const handleShare = async () => {
        try {
            await navigator.share({
                title: movie.title,
                text: `Cek film ${movie.title} di MovieHub!`,
                url: window.location.href
            });
        } catch (error) {
            // Fallback copy to clipboard
            navigator.clipboard.writeText(window.location.href);
            toast.success('Link disalin ke clipboard!');
        }
    };

    if (loading) return <Loading />;
    if (!movie) return <div className="error">Film tidak ditemukan</div>;

    const backdropUrl = movie.backdrop_path
        ? `https://image.tmdb.org/t/p/original${movie.backdrop_path}`
        : null;

    const posterUrl = movie.poster_path
        ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
        : null;

    const trailer = movie.videos?.results?.find(v => v.type === 'Trailer' && v.site === 'YouTube');

    return (
        <div className="movie-detail-page">
            {/* Back Button */}
            <Link to="/" className="back-button">
                <FaChevronLeft /> Kembali
            </Link>

            {/* Hero Section */}
            <section 
                className="detail-hero"
                style={{ backgroundImage: backdropUrl ? `url(${backdropUrl})` : 'none' }}
            >
                <div className="detail-hero-overlay" />
                <div className="detail-hero-content">
                    <div className="detail-poster-wrapper">
                        <img 
                            src={posterUrl || '/no-poster.png'} 
                            alt={movie.title}
                            className="detail-poster"
                        />
                    </div>
                    <div className="detail-info">
                        <h1 className="detail-title">{movie.title}</h1>
                        {movie.tagline && (
                            <p className="detail-tagline">"{movie.tagline}"</p>
                        )}
                        
                        <div className="detail-meta">
                            <span className="meta-item">
                                <FaCalendarAlt /> {movie.release_date}
                            </span>
                            <span className="meta-item">
                                <FaClock /> {movie.runtime} min
                            </span>
                            <span className="meta-item rating">
                                <FaStar /> {movie.vote_average?.toFixed(1)} / 10
                            </span>
                            {movie.budget > 0 && (
                                <span className="meta-item">
                                    <FaMoneyBillWave /> ${(movie.budget / 1000000).toFixed(0)}M
                                </span>
                            )}
                        </div>

                        <div className="detail-genres">
                            {movie.genres?.map(genre => (
                                <span key={genre.id} className="genre-tag">{genre.name}</span>
                            ))}
                        </div>

                        <div className="detail-actions">
                            {trailer && (
                                <button 
                                    className="btn btn-primary"
                                    onClick={() => setShowTrailer(true)}
                                >
                                    <FaPlay /> Trailer
                                </button>
                            )}
                            <button 
                                className={`btn ${isFav ? 'btn-primary' : 'btn-secondary'}`}
                                onClick={handleFavorite}
                            >
                                <FaHeart /> {isFav ? 'Saved' : 'Favorite'}
                            </button>
                            <button className="btn btn-secondary" onClick={handleWatchlist}>
                                <FaBookmark /> Watchlist
                            </button>
                            <button className="btn btn-secondary" onClick={handleShare}>
                                <FaShare /> Share
                            </button>
                        </div>

                        <div className="detail-overview">
                            <h3>Sinopsis</h3>
                            <p>{movie.overview || 'Tidak ada sinopsis tersedia.'}</p>
                        </div>

                        <div className="detail-additional">
                            {movie.production_companies?.length > 0 && (
                                <div className="info-block">
                                    <h4>Produksi</h4>
                                    <p>{movie.production_companies.slice(0, 3).map(c => c.name).join(', ')}</p>
                                </div>
                            )}
                            {movie.homepage && (
                                <div className="info-block">
                                    <h4>Website</h4>
                                    <a href={movie.homepage} target="_blank" rel="noopener noreferrer">
                                        <FaGlobe /> Website Resmi
                                    </a>
                                </div>
                            )}
                            {movie.imdb_id && (
                                <div className="info-block">
                                    <h4>IMDb</h4>
                                    <a href={`https://www.imdb.com/title/${movie.imdb_id}`} target="_blank" rel="noopener noreferrer">
                                        <FaImdb /> IMDb Page
                                    </a>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </section>

            {/* Trailer Modal */}
            {showTrailer && trailer && (
                <div className="trailer-modal" onClick={() => setShowTrailer(false)}>
                    <div className="trailer-content" onClick={e => e.stopPropagation()}>
                        <button className="close-trailer" onClick={() => setShowTrailer(false)}>✕</button>
                        <iframe
                            src={`https://www.youtube.com/embed/${trailer.key}?autoplay=1`}
                            title={trailer.name}
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            allowFullScreen
                        />
                    </div>
                </div>
            )}

            <div className="detail-content">
                {/* Cast Section */}
                {movie.credits?.cast?.length > 0 && (
                    <section className="section">
                        <h2 className="section-title">Pemeran</h2>
                        <div className="cast-grid">
                            {movie.credits.cast.slice(0, 12).map(actor => (
                                <div key={actor.id} className="cast-card">
                                    <img
                                        src={actor.profile_path 
                                            ? `https://image.tmdb.org/t/p/w185${actor.profile_path}`
                                            : '/no-avatar.png'
                                        }
                                        alt={actor.name}
                                        className="cast-photo"
                                    />
                                    <p className="cast-name">{actor.name}</p>
                                    <p className="cast-character">{actor.character}</p>
                                </div>
                            ))}
                        </div>
                    </section>
                )}

                {/* Reviews Section */}
                <section className="section">
                    <h2 className="section-title">Reviews ({reviews.length})</h2>
                    
                    {isAuthenticated && (
                        <form className="review-form" onSubmit={handleSubmitReview}>
                            <h3>Tulis Review</h3>
                            <div className="rating-input">
                                <label>Rating:</label>
                                <div className="stars-input">
                                    {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(star => (
                                        <button
                                            key={star}
                                            type="button"
                                            className={`star-btn ${star <= userReview.rating ? 'active' : ''}`}
                                            onClick={() => setUserReview(prev => ({ ...prev, rating: star }))}
                                        >
                                            <FaStar />
                                        </button>
                                    ))}
                                    <span className="rating-value">
                                        {userReview.rating > 0 ? `${userReview.rating}/10` : 'Pilih rating'}
                                    </span>
                                </div>
                            </div>
                            <textarea
                                placeholder="Tulis komentar Anda..."
                                value={userReview.comment}
                                onChange={(e) => setUserReview(prev => ({ ...prev, comment: e.target.value }))}
                                required
                            />
                            <button type="submit" className="btn btn-primary">
                                Kirim Review
                            </button>
                        </form>
                    )}

                    <div className="reviews-list">
                        {reviews.length === 0 ? (
                            <p className="no-reviews">Belum ada review. Jadilah yang pertama!</p>
                        ) : (
                            reviews.map(review => (
                                <div key={review.id} className="review-card">
                                    <div className="review-header">
                                        <div className="review-user">
                                            <img 
                                                src={review.avatar_url || '/default-avatar.png'} 
                                                alt={review.username}
                                                className="review-avatar"
                                            />
                                            <div>
                                                <p className="review-username">{review.username}</p>
                                                <p className="review-date">
                                                    {new Date(review.created_at).toLocaleDateString('id-ID')}
                                                </p>
                                            </div>
                                        </div>
                                        <div className="review-rating">
                                            <FaStar />
                                            <span>{review.rating}/10</span>
                                        </div>
                                    </div>
                                    <p className="review-comment">{review.comment}</p>
                                    <div className="review-actions">
                                        <button className="review-like-btn">
                                            👍 {review.likes || 0} Helpful
                                        </button>
                                    </div>
                                </div>
                            ))
                        )}
                    </div>
                </section>

                {/* Recommendations */}
                {movie.recommendations?.results?.length > 0 && (
                    <section className="section">
                        <h2 className="section-title">Rekomendasi</h2>
                        <div className="movies-grid">
                            {movie.recommendations.results.slice(0, 6).map(rec => (
                                <MovieCard key={rec.id} movie={rec} />
                            ))}
                        </div>
                    </section>
                )}
            </div>
        </div>
    );
};

export default MovieDetail;