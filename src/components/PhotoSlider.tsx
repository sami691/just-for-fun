
import React, { useState, useEffect } from 'react';

const PhotoSlider = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  
  // Placeholder images - replace with your actual photos
  const photos = [
  "/ZUNU 1.jpg", // couple holding hands

  "/ZUNU2.jpg", // couple in sunset

  "/ZUNU3.jpg", // hugging moment

  "/ZUNU4.jpg", // walking in nature
  
  "/ZUNU5.jpg",  // cozy in the snow

  "/ZUNU6.jpg",

  "/ZUNU7.jpg",

  "/ZUNU8.jpg",

  "/ZUNU9.jpg"
  
];


  const captions = [
    "UR 1ST PIC SEND FOR ME",
    "UR 2ND PIC SEND FOR ME",
    "UR 3RD PIC SEND FOR ME",
    "UR 4TH PIC SEND FOR ME",
    "UR 5TH PIC SEND FOR ME",
    "UR 6TH PIC SEND FOR ME",
    "UR 7TH PIC SEND FOR ME",
    "UR 8TH PIC SEND FOR ME",
    "AND THIS IS UR LAST PIC SEND FOR ME"
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % photos.length);
    }, 4000);

    return () => clearInterval(timer);
  }, [photos.length]);

  return (
    <div className="photo-slider-container">
      <h2 className="slider-title">Our Beautiful Memories</h2>
      <div className="slider-wrapper">
        <div className="slider-content">
          <div className="photo-frame">
            <img 
              src={photos[currentSlide]} 
              alt={captions[currentSlide]}
              className="slider-image slider-image-animated"
              key={currentSlide}
            />
            <div className="photo-overlay">
              <p className="photo-caption">{captions[currentSlide]}</p>
            </div>
          </div>
        </div>
        
        <div className="slider-dots">
          {photos.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`slider-dot ${currentSlide === index ? 'active' : ''}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default PhotoSlider;
