// ============================================
// frontend/src/pages/Login.jsx
// ============================================
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaFilm, FaEnvelope, FaLock, FaEye, FaEyeSlash, FaGoogle, FaFacebook } from 'react-icons/fa';
import { useAuth } from '../context/AuthContext';
import { toast } from 'react-toastify';
import './Login.css';

const Login = () => {
    const [formData, setFormData] = useState({
        email: '',
        password: ''
    });
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const [errors, setErrors] = useState({});
    const { login } = useAuth();
    const navigate = useNavigate();

    const validateForm = () => {
        const newErrors = {};
        if (!formData.email) {
            newErrors.email = 'Email wajib diisi';
        } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
            newErrors.email = 'Format email tidak valid';
        }
        if (!formData.password) {
            newErrors.password = 'Password wajib diisi';
        } else if (formData.password.length < 6) {
            newErrors.password = 'Password minimal 6 karakter';
        }
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!validateForm()) return;

        setLoading(true);
        try {
            const result = await login(formData.email, formData.password);
            if (result.success) {
                toast.success('Login berhasil! Selamat datang kembali! 🎉');
                navigate('/');
            } else {
                toast.error(result.error || 'Email atau password salah');
            }
        } catch (error) {
            toast.error('Gagal login, coba lagi nanti');
        }
        setLoading(false);
    };

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
        // Clear error when typing
        if (errors[e.target.name]) {
            setErrors({
                ...errors,
                [e.target.name]: ''
            });
        }
    };

    return (
        <div className="auth-page">
            <div className="auth-container">
                <div className="auth-card">
                    <div className="auth-header">
                        <Link to="/" className="auth-logo">
                            <FaFilm />
                            <span>MovieHub</span>
                        </Link>
                        <h2>Welcome Back! 👋</h2>
                        <p>Masuk untuk melanjutkan ke MovieHub</p>
                    </div>

                    <form onSubmit={handleSubmit} className="auth-form">
                        <div className="form-group">
                            <label className="form-label">Email</label>
                            <div className="input-group">
                                <FaEnvelope className="input-icon" />
                                <input
                                    type="email"
                                    name="email"
                                    placeholder="Masukkan email Anda"
                                    value={formData.email}
                                    onChange={handleChange}
                                    className={`form-control ${errors.email ? 'error' : ''}`}
                                />
                            </div>
                            {errors.email && <span className="error-message">{errors.email}</span>}
                        </div>

                        <div className="form-group">
                            <label className="form-label">Password</label>
                            <div className="input-group">
                                <FaLock className="input-icon" />
                                <input
                                    type={showPassword ? 'text' : 'password'}
                                    name="password"
                                    placeholder="Masukkan password"
                                    value={formData.password}
                                    onChange={handleChange}
                                    className={`form-control ${errors.password ? 'error' : ''}`}
                                />
                                <button
                                    type="button"
                                    className="password-toggle"
                                    onClick={() => setShowPassword(!showPassword)}
                                >
                                    {showPassword ? <FaEyeSlash /> : <FaEye />}
                                </button>
                            </div>
                            {errors.password && <span className="error-message">{errors.password}</span>}
                        </div>

                        <div className="form-options">
                            <label className="remember-me">
                                <input type="checkbox" /> Ingat saya
                            </label>
                            <Link to="/forgot-password" className="forgot-password">
                                Lupa password?
                            </Link>
                        </div>

                        <button 
                            type="submit" 
                            className="btn btn-primary btn-block"
                            disabled={loading}
                        >
                            {loading ? (
                                <span className="loading-spinner"></span>
                            ) : (
                                'Masuk'
                            )}
                        </button>

                        <div className="auth-divider">
                            <span>atau masuk dengan</span>
                        </div>

                        <div className="social-buttons">
                            <button type="button" className="social-btn google">
                                <FaGoogle /> Google
                            </button>
                            <button type="button" className="social-btn facebook">
                                <FaFacebook /> Facebook
                            </button>
                        </div>
                    </form>

                    <p className="auth-footer">
                        Belum punya akun?{' '}
                        <Link to="/register" className="auth-link">
                            Daftar sekarang
                        </Link>
                    </p>
                </div>

                <div className="auth-banner">
                    <div className="banner-content">
                        <FaFilm className="banner-icon" />
                        <h1>MovieHub</h1>
                        <p>Temukan ribuan film terbaik dari seluruh dunia. Review, rating, dan rekomendasi khusus untuk Anda.</p>
                        <div className="banner-features">
                            <div className="feature-item">
                                <span>🎬</span> 10,000+ Film
                            </div>
                            <div className="feature-item">
                                <span>⭐</span> Review Komunitas
                            </div>
                            <div className="feature-item">
                                <span>📱</span> Akses Dimana Saja
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Login;