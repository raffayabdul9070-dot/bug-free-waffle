import React, { useState, useEffect } from 'react';
import './AnnouncementStrip.css';

const AnnouncementStrip = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const announcements = [
    {
      id: 1,
      text: '🎉 Weekend Special: 20% OFF on orders above Rs. 2000!',
      color: '#FF6B6B'
    },
    {
      id: 2,
      text: '🚚 FREE Delivery on orders above Rs. 1500',
      color: '#4ECDC4'
    },
    {
      id: 3,
      text: '✅ 100% Halal Certified - Farm Fresh Daily',
      color: '#2ECC71'
    },
    {
      id: 4,
      text: '⚡ Same Day Delivery in Rawalpindi & Islamabad',
      color: '#F39C12'
    },
    {
      id: 5,
      text: '🔥 Hot Deal: Family Pack - Save Rs. 300!',
      color: '#E74C3C'
    }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % announcements.length);
    }, 4000); // Change every 4 seconds

    return () => clearInterval(interval);
  }, [announcements.length]);

  return (
    <div className="announcement-strip" style={{ backgroundColor: announcements[currentIndex].color }}>
      <div className="announcement-content">
        {announcements.map((announcement, index) => (
          <div
            key={announcement.id}
            className={`announcement-text ${index === currentIndex ? 'active' : ''}`}
          >
            {announcement.text}
          </div>
        ))}
      </div>
    </div>
  );
};

export default AnnouncementStrip;
