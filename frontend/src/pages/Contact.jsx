// ============================================
// frontend/src/pages/Contact.jsx
// ============================================
import React, { useState } from 'react';
import { FaEnvelope, FaPhone, FaMapMarkerAlt, FaPaperPlane, FaClock } from 'react-icons/fa';
import { sendContactMessage } from '../services/api';
import { toast } from 'react-toastify';
import './Contact.css';

const Contact = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        subject: '',
        message: ''
    });
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            const response = await sendContactMessage(formData);
            if (response.success) {
                toast.success('Pesan berhasil dikirim! Kami akan menghubungi Anda segera.');
                setFormData({ name: '', email: '', subject: '', message: '' });
            }
        } catch (error) {
            toast.error('Gagal mengirim pesan, coba lagi nanti.');
        }
        setLoading(false);
    };

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    return (
        <div className="contact-page">
            <div className="contact-header">
                <h1>Hubungi Kami</h1>
                <p>Punya pertanyaan, saran, atau kerjasama? Jangan ragu untuk menghubungi kami!</p>
            </div>

            <div className="contact-container">
                <div className="contact-info">
                    <div className="contact-info-card">
                        <FaEnvelope className="contact-icon" />
                        <h3>Email</h3>
                        <p>support@moviehub.com</p>
                        <p>business@moviehub.com</p>
                    </div>

                    <div className="contact-info-card">
                        <FaPhone className="contact-icon" />
                        <h3>Telepon</h3>
                        <p>+62 812 3456 7890</p>
                        <p>Senin - Jumat, 09:00 - 17:00 WIB</p>
                    </div>

                    <div className="contact-info-card">
                        <FaMapMarkerAlt className="contact-icon" />
                        <h3>Alamat</h3>
                        <p>Jl. Sudirman No. 123</p>
                        <p>Jakarta Pusat, DKI Jakarta 10220</p>
                    </div>

                    <div className="contact-info-card">
                        <FaClock className="contact-icon" />
                        <h3>Jam Operasional</h3>
                        <p>Senin - Jumat: 09:00 - 17:00</p>
                        <p>Sabtu: 09:00 - 14:00</p>
                        <p>Minggu: Tutup</p>
                    </div>
                </div>

                <form className="contact-form" onSubmit={handleSubmit}>
                    <div className="form-row">
                        <div className="form-group">
                            <label className="form-label">Nama Lengkap *</label>
                            <input
                                type="text"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                className="form-control"
                                placeholder="Masukkan nama Anda"
                                required
                            />
                        </div>
                        <div className="form-group">
                            <label className="form-label">Email *</label>
                            <input
                                type="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                className="form-control"
                                placeholder="Masukkan email Anda"
                                required
                            />
                        </div>
                    </div>

                    <div className="form-group">
                        <label className="form-label">Subjek *</label>
                        <input
                            type="text"
                            name="subject"
                            value={formData.subject}
                            onChange={handleChange}
                            className="form-control"
                            placeholder="Subjek pesan"
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label className="form-label">Pesan *</label>
                        <textarea
                            name="message"
                            value={formData.message}
                            onChange={handleChange}
                            className="form-control"
                            placeholder="Tulis pesan Anda di sini..."
                            rows="6"
                            required
                        />
                    </div>

                    <button 
                        type="submit" 
                        className="btn btn-primary btn-lg"
                        disabled={loading}
                    >
                        <FaPaperPlane />
                        {loading ? 'Mengirim...' : 'Kirim Pesan'}
                    </button>
                </form>
            </div>

            {/* Map Section */}
            <div className="map-section">
                <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.0!2d106.8!3d-6.2!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNsKwMTInMDAuMCJTIDEwNsKwNDgnMDAuMCJF!5e0!3m2!1sen!2sid!4v1234567890"
                    width="100%"
                    height="400"
                    style={{ border: 0, borderRadius: '12px' }}
                    allowFullScreen=""
                    loading="lazy"
                    title="MovieHub Location"
                />
            </div>
        </div>
    );
};

export default Contact;