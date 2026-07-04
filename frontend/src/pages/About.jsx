// ============================================
// frontend/src/pages/About.jsx
// ============================================
import React from 'react';
import { FaFilm, FaUsers, FaStar, FaGlobeAsia, FaHandshake, FaShieldAlt } from 'react-icons/fa';
import './About.css';

const About = () => {
    return (
        <div className="about-page">
            {/* Hero */}
            <section className="about-hero">
                <div className="about-hero-content">
                    <FaFilm className="about-hero-icon" />
                    <h1>Tentang MovieHub</h1>
                    <p>Platform informasi film terpercaya untuk Anda</p>
                </div>
            </section>

            {/* Mission */}
            <section className="about-section">
                <div className="about-mission">
                    <h2>Misi Kami</h2>
                    <p>
                        MovieHub hadir untuk memberikan informasi film terlengkap, akurat, dan terpercaya 
                        kepada masyarakat Indonesia. Kami berkomitmen untuk menjadi sumber referensi utama 
                        bagi para pencinta film di seluruh Indonesia.
                    </p>
                </div>
            </section>

            {/* Features */}
            <section className="about-features">
                <h2>Mengapa MovieHub?</h2>
                <div className="features-grid">
                    <div className="feature-card">
                        <FaFilm className="feature-icon" />
                        <h3>10,000+ Film</h3>
                        <p>Database film terlengkap dari berbagai genre dan negara</p>
                    </div>
                    <div className="feature-card">
                        <FaStar className="feature-icon" />
                        <h3>Rating Akurat</h3>
                        <p>Sistem rating dari komunitas dan kritikus film terpercaya</p>
                    </div>
                    <div className="feature-card">
                        <FaUsers className="feature-icon" />
                        <h3>Komunitas Aktif</h3>
                        <p>Bergabung dengan ribuan pencinta film dan bagikan review Anda</p>
                    </div>
                    <div className="feature-card">
                        <FaGlobeAsia className="feature-icon" />
                        <h3>Konten Lokal</h3>
                        <p>Informasi film dalam Bahasa Indonesia dengan sentuhan lokal</p>
                    </div>
                    <div className="feature-card">
                        <FaHandshake className="feature-icon" />
                        <h3>Rekomendasi Personal</h3>
                        <p>Dapatkan rekomendasi film sesuai selera Anda</p>
                    </div>
                    <div className="feature-card">
                        <FaShieldAlt className="feature-icon" />
                        <h3>Legal & Terpercaya</h3>
                        <p>Konten legal dari sumber resmi dan terpercaya</p>
                    </div>
                </div>
            </section>

            {/* Team */}
            <section className="about-team">
                <h2>Tim Kami</h2>
                <p className="team-description">
                    Dibangun oleh tim passionate yang mencintai film dan teknologi
                </p>
                <div className="team-grid">
                    {[
                        { name: 'Ahmad Fauzi', role: 'Founder & CEO', avatar: '👨‍💻' },
                        { name: 'Siti Nurhaliza', role: 'Content Manager', avatar: '👩‍💼' },
                        { name: 'Budi Santoso', role: 'Lead Developer', avatar: '👨‍💻' },
                        { name: 'Dewi Lestari', role: 'Community Manager', avatar: '👩‍🎨' }
                    ].map((member, index) => (
                        <div key={index} className="team-card">
                            <div className="team-avatar">{member.avatar}</div>
                            <h3>{member.name}</h3>
                            <p>{member.role}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* Stats */}
            <section className="about-stats">
                <div className="stats-grid">
                    <div className="stat-item">
                        <span className="stat-number">10K+</span>
                        <span className="stat-label">Film</span>
                    </div>
                    <div className="stat-item">
                        <span className="stat-number">50K+</span>
                        <span className="stat-label">Pengguna</span>
                    </div>
                    <div className="stat-item">
                        <span className="stat-number">100K+</span>
                        <span className="stat-label">Review</span>
                    </div>
                    <div className="stat-item">
                        <span className="stat-number">4.8</span>
                        <span className="stat-label">Rating</span>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default About;