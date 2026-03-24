import React, { useState, useEffect } from "react";

interface SurpriseModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const SurpriseModal: React.FC<SurpriseModalProps> = ({ isOpen, onClose }) => {
  const [sparkles, setSparkles] = useState<
    Array<{ id: number; x: number; y: number; delay: number }>
  >([]);
  const [showLetter, setShowLetter] = useState(false);

  useEffect(() => {
    if (isOpen) {
      // Create sparkles
      const sparklesData = Array.from({ length: 20 }, (_, i) => ({
        id: i,
        x: Math.random() * 100,
        y: Math.random() * 100,
        delay: Math.random() * 2,
      }));
      setSparkles(sparklesData);

      // Show letter after sparkles animation
      setTimeout(() => setShowLetter(true), 1000);
    } else {
      setShowLetter(false);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="surprise-modal-overlay" onClick={onClose}>
      <div className="surprise-modal" onClick={(e) => e.stopPropagation()}>
        {/* Sparkles Animation */}
        <div className="modal-sparkles">
          {sparkles.map((sparkle) => (
            <div
              key={sparkle.id}
              className="modal-sparkle"
              style={{
                left: `${sparkle.x}%`,
                top: `${sparkle.y}%`,
                animationDelay: `${sparkle.delay}s`,
              }}
            >
              ✨
            </div>
          ))}
        </div>

        {/* Handwritten Love Letter */}
        <div className={`handwritten-letter ${showLetter ? "show" : ""}`}>
          <div className="letter-paper">
            <div className="letter-header">
              <h2 className="handwritten-title">My Dearest Love</h2>
            </div>
            <div className="handwritten-content">
              <p className="handwritten-line">
                Every moment with you feels like magic...
              </p>
              <p className="handwritten-line">
                You are the light that brightens my darkest days,
              </p>
              <p className="handwritten-line">
                the melody that makes my heart sing,
              </p>
              <p className="handwritten-line">
                and the dream I never want to wake up from.
              </p>
              <p className="handwritten-line">
                I love you more than words can express.
              </p>
              <p className="handwritten-line">
                You are my everything, my forever, my always.
              </p>
              <p className="handwritten-line">
                I promise to love you endlessly, to cherish you always,
              </p>
              <p className="handwritten-line">
                and to be by your side through every adventure life brings us.
              </p> 
              <p className="handwritten-line">
                You are my heart, my soul, my one and only REAL lOVE IN MY LIFE.
              </p>
              <p className="handwritten-line">
                I LOVE U SO MUCH, ME TUMSE BOHOT PEAR MOHABBAT KARTA HUU 💕
              </p>
              <p className="handwritten-line">
                WILL YOU BE MY GIRLFRIEND AND NOT JUST GF WILL YOU BE MY WIFE IN THE FUTURE? ^^💕
              </p>
              <p className="handwritten-line">
                SO MERA SAHAZADI KEA APP MERA BACCO KI MA BANNEGII ^^💕
              </p>
              <p className="handwritten-line">
                I PROMISE TO LOVE YOU FOREVER AND ALWAYS, AND TO MAKE YOU THE HAPPIEST GIRL IN THE WORLD 💕
              </p>                                                                                   
              <div className="handwritten-signature">
                Forever yours,
                <br />
                <span className="signature-name">YOUR SAM</span>
              </div>
            </div>
          </div>
        </div>

        <button className="close-modal" onClick={onClose}>
          ×
        </button>
      </div>
    </div>
  );
};

export default SurpriseModal;
