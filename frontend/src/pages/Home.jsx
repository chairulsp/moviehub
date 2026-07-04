// ============================================
// frontend/src/pages/Home.jsx
// ============================================
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FaPlay, FaStar, FaArrowRight, FaFire, FaClock, FaChartLine } from 'react-icons/fa';
import MovieCard from '../components/MovieCard';
import Loading from '../components/Loading';
import AdBanner from '../components/AdBanner';
import { fetchNowPlaying, fetchPopular, fetchTopRated, fetchUpcoming } from '../services/api';
import './Home.css';

const Home = () => {
    const [heroMovies, setHeroMovies] = useState([]);
    const [nowPlaying, setNowPlaying] = useState([]);
    const [popular, setPopular] = useState([]);
    const [topRated, setTopRated] = useState([]);
    const [upcoming, setUpcoming] = useState([]);
    const [loading, setLoading] = useState(true);
    const [currentHero, setCurrentHero] = useState(0);

    useEffect(() => {
        loadAllMovies();
    }, []);

    useEffect(() => {
        if (heroMovies.length > 0) {
            const interval = setInterval(() => {
                setCurrentHero((prev) => (prev + 1) % Math.min(heroMovies.length, 5));
            }, 5000);
            return () => clearInterval(interval);
        }
    }, [heroMovies]);

    const loadAllMovies = async () => {
        setLoading(true);
        try {
            const [nowPlayingData, popularData, topRatedData, upcomingData] = await Promise.all([
                fetchNowPlaying(),
                fetchPopular(),
                fetchTopRated(),
                fetchUpcoming()
            ]);

            const nowPlayingResults = nowPlayingData.results || [];
            setHeroMovies(nowPlayingResults);
            setNowPlaying(nowPlayingResults);
            setPopular(popularData.results || []);
            setTopRated(topRatedData.results || []);
            setUpcoming(upcomingData.results || []);
        } catch (error) {
            console.error('Error loading movies:', error);
        }
        setLoading(false);
    };

    if (loading) return <Loading />;

    const heroMovie = heroMovies[currentHero];
    const heroBackdrop = heroMovie?.backdrop_path
        ? `https://image.tmdb.org/t/p/original${heroMovie.backdrop_path}`
        : null;

    return (
        <div className="home-page">
            {/* Hero Section */}
            {heroMovie && (
                <section className="hero-section">
                    <div 
                        className="hero-background"
                        style={{ backgroundImage: `url(${heroBackdrop})` }}
                    >
                        <div className="hero-overlay" />
                        <div className="hero-content">
                            <div className="hero-info">
                                <div className="hero-badges">
                                    <span className="hero-badge">
                                        <FaFire /> Now Playing
                                    </span>
                                    <span className="hero-badge rating">
                                        <FaStar /> {heroMovie.vote_average?.toFixed(1)}
                                    </span>
                                </div>
                                <h1 className="hero-title">{heroMovie.title}</h1>
                                <p className="hero-overview">
                                    {heroMovie.overview?.substring(0, 200)}...
                                </p>
                                <div className="hero-actions">
                                    <Link to={`/movie/${heroMovie.id}`} className="btn btn-primary btn-lg">
                                        <FaPlay /> Lihat Detail
                                    </Link>
                                    <Link to="/popular" className="btn btn-secondary btn-lg">
                                        <FaArrowRight /> Jelajahi
                                    </Link>
                                </div>
                            </div>
                            
                            {/* Hero Navigation Dots */}
                            <div className="hero-nav">
                                {heroMovies.slice(0, 5).map((_, index) => (
                                    <button
                                        key={index}
                                        className={`hero-dot ${index === currentHero ? 'active' : ''}`}
                                        onClick={() => setCurrentHero(index)}
                                    />
                                ))}
                            </div>
                        </div>
                    </div>
                </section>
            )}

            <div className="container">
                {/* Ad Space */}
                <AdBanner position="content" />

                {/* Now Playing Section */}
                <section className="section">
                    <div className="section-header">
                        <h2 className="section-title">
                            <FaPlay className="section-icon" /> 
                            Sedang Tayang
                        </h2>
                        <Link to="/popular" className="see-all">
                            Lihat Semua <FaArrowRight />
                        </Link>
                    </div>
                    <div className="movies-grid">
                        {nowPlaying.slice(0, 8).map(movie => (
                            <MovieCard key={movie.id} movie={movie} />
                        ))}
                    </div>
                </section>

                {/* Popular Section */}
                <section className="section">
                    <div className="section-header">
                        <h2 className="section-title">
                            <FaFire className="section-icon" /> 
                            Populer
                        </h2>
                        <Link to="/popular" className="see-all">
                            Lihat Semua <FaArrowRight />
                        </Link>
                    </div>
                    <div className="movies-grid">
                        {popular.slice(0, 8).map(movie => (
                            <MovieCard key={movie.id} movie={movie} />
                        ))}
                    </div>
                </section>

                {/* Top Rated Section */}
                <section className="section">
                    <div className="section-header">
                        <h2 className="section-title">
                            <FaStar className="section-icon" /> 
                            Top Rated
                        </h2>
                        <Link to="/top-rated" className="see-all">
                            Lihat Semua <FaArrowRight />
                        </Link>
                    </div>
                    <div className="movies-grid">
                        {topRated.slice(0, 8).map(movie => (
                            <MovieCard key={movie.id} movie={movie} />
                        ))}
                    </div>
                </section>

                {/* Coming Soon Section */}
                <section className="section">
                    <div className="section-header">
                        <h2 className="section-title">
                            <FaClock className="section-icon" /> 
                            Coming Soon
                        </h2>
                        <Link to="/upcoming" className="see-all">
                            Lihat Semua <FaArrowRight />
                        </Link>
                    </div>
                    <div className="movies-grid">
                        {upcoming.slice(0, 8).map(movie => (
                            <MovieCard key={movie.id} movie={movie} />
                        ))}
                    </div>
                </section>

                {/* Newsletter Section */}
                <section className="newsletter-section-home">
                    <div className="newsletter-content">
                        <h3>Dapatkan Update Film Terbaru!</h3>
                        <p>Subscribe newsletter kami untuk mendapatkan rekomendasi film terbaik setiap minggu.</p>
                        <form className="newsletter-form-home">
                            <input type="email" placeholder="Masukkan email Anda..." />
                            <button type="submit">Subscribe</button>
                        </form>
                    </div>
                </section>
            </div>
        </div>
    );
};

export default Home;