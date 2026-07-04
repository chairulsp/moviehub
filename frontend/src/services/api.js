// ============================================
// frontend/src/services/api.js
// ============================================
import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const api = axios.create({
    baseURL: API_URL,
    headers: {
        'Content-Type': 'application/json'
    }
});

// Add token to requests
api.interceptors.request.use(config => {
    const token = localStorage.getItem('token');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

// Handle response errors
api.interceptors.response.use(
    response => response,
    error => {
        if (error.response?.status === 401) {
            localStorage.removeItem('token');
            localStorage.removeItem('user');
            window.location.href = '/login';
        }
        return Promise.reject(error);
    }
);

// Auth APIs
export const login = async (email, password) => {
    const response = await api.post('/auth/login', { email, password });
    return response.data;
};

export const register = async (userData) => {
    const response = await api.post('/auth/register', userData);
    return response.data;
};

export const getProfile = async () => {
    const response = await api.get('/auth/profile');
    return response.data;
};

// Movie APIs
export const fetchNowPlaying = async (page = 1) => {
    const response = await api.get(`/movies/now-playing?page=${page}`);
    return response.data;
};

export const fetchPopular = async (page = 1) => {
    const response = await api.get(`/movies/popular?page=${page}`);
    return response.data;
};

export const fetchTopRated = async (page = 1) => {
    const response = await api.get(`/movies/top-rated?page=${page}`);
    return response.data;
};

export const fetchUpcoming = async (page = 1) => {
    const response = await api.get(`/movies/upcoming?page=${page}`);
    return response.data;
};

export const searchMovies = async (query, page = 1) => {
    const response = await api.get(`/movies/search?query=${query}&page=${page}`);
    return response.data;
};

export const fetchMovieDetail = async (movieId) => {
    const response = await api.get(`/movies/${movieId}`);
    return response.data;
};

// Favorites APIs
export const fetchFavorites = async () => {
    const response = await api.get('/favorites');
    return response.data;
};

export const addToFavorites = async (movieData) => {
    const response = await api.post('/favorites', movieData);
    return response.data;
};

export const removeFromFavorites = async (movieId) => {
    const response = await api.delete(`/favorites/${movieId}`);
    return response.data;
};

export const checkFavorite = async (movieId) => {
    const response = await api.get(`/favorites/check/${movieId}`);
    return response.data;
};

// Watchlist APIs
export const fetchWatchlist = async () => {
    const response = await api.get('/watchlist');
    return response.data;
};

export const addToWatchlist = async (movieData) => {
    const response = await api.post('/watchlist', movieData);
    return response.data;
};

export const removeFromWatchlist = async (movieId) => {
    const response = await api.delete(`/watchlist/${movieId}`);
    return response.data;
};

// Review APIs
export const fetchReviews = async (movieId) => {
    const response = await api.get(`/reviews/movie/${movieId}`);
    return response.data;
};

export const addReview = async (reviewData) => {
    const response = await api.post('/reviews', reviewData);
    return response.data;
};

export const updateReview = async (reviewId, data) => {
    const response = await api.put(`/reviews/${reviewId}`, data);
    return response.data;
};

export const deleteReview = async (reviewId) => {
    const response = await api.delete(`/reviews/${reviewId}`);
    return response.data;
};

// Ads API
export const fetchAds = async (position) => {
    const response = await api.get(`/ads?position=${position || ''}`);
    return response.data;
};

export const trackAdClick = async (adId) => {
    const response = await api.post(`/ads/click/${adId}`);
    return response.data;
};

export const trackAdImpression = async (adId) => {
    const response = await api.post(`/ads/impression/${adId}`);
    return response.data;
};

// Blog API
export const fetchBlogPosts = async (page = 1, category = '') => {
    const response = await api.get(`/blog?page=${page}&category=${category}`);
    return response.data;
};

export const fetchBlogPost = async (slug) => {
    const response = await api.get(`/blog/${slug}`);
    return response.data;
};

// Contact API
export const sendContactMessage = async (data) => {
    const response = await api.post('/contact', data);
    return response.data;
};

export default api;