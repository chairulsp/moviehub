// ============================================
// frontend/src/components/AdBanner.jsx
// ============================================
import React, { useState, useEffect } from 'react';
import { fetchAds, trackAdClick, trackAdImpression } from '../services/api';
import './AdBanner.css';

const AdBanner = ({ position }) => {
    const [ads, setAds] = useState([]);
    const [currentAd, setCurrentAd] = useState(null);

    useEffect(() => {
        loadAds();
    }, [position]);

    const loadAds = async () => {
        try {
            const data = await fetchAds(position);
            if (data.ads && data.ads.length > 0) {
                setAds(data.ads);
                setCurrentAd(0);
                // Track impression
                data.ads.forEach(ad => trackAdImpression(ad.id));
            }
        } catch (error) {
            console.error('Error loading ads:', error);
        }
    };

    // Rotate ads every 5 seconds
    useEffect(() => {
        if (ads.length > 1) {
            const interval = setInterval(() => {
                setCurrentAd(prev => (prev + 1) % ads.length);
            }, 5000);
            return () => clearInterval(interval);
        }
    }, [ads]);

    const handleAdClick = async (ad) => {
        await trackAdClick(ad.id);
        window.open(ad.link_url, '_blank');
    };

    if (!ads.length || currentAd === null) return null;

    const ad = ads[currentAd];

    return (
        <div className={`ad-banner ad-${position}`}>
            <div className="ad-container">
                <span className="ad-label">Advertisement</span>
                <div 
                    className="ad-content"
                    onClick={() => handleAdClick(ad)}
                    style={{ cursor: 'pointer' }}
                >
                    {ad.image_url ? (
                        <img 
                            src={ad.image_url} 
                            alt={ad.title}
                            className="ad-image"
                        />
                    ) : (
                        <div className="ad-placeholder">
                            <p>Your Ad Here</p>
                            <small>Contact us for advertising</small>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default AdBanner;