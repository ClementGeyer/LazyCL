import React, { useState } from 'react';
import './PromotionStrip.css';

const PromotionStrip = () => {
  const [showStrip, setShowStrip] = useState(true);

  const handleDismiss = () => {
    setShowStrip(false);
  };

  if (!showStrip) {
    return null;
  }

  return (
    <div className="promotion-strip">
      <p>
        Launch promotion: $0.99 per cover letter.
      </p>
      <button onClick={handleDismiss} className="dismiss-button">&times;</button>
    </div>
  );
};

export default PromotionStrip;
