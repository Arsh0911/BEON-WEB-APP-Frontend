import React, { useEffect, useState } from 'react';
import './Feature.css';

const images = [
  '/feature-1.jpg',
  '/feature-2.jpg',
  '/feature-3.jpg',
  '/feature-4.jpg'
];

const Feature = () => {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState('right');

  useEffect(() => {
    const interval = setInterval(() => {
      setDirection(index === images.length - 1 ? 'left' : index === 0 ? 'right' : direction);
      setIndex((prevIndex) =>
        direction === 'right'
          ? (prevIndex + 1) % images.length
          : (prevIndex - 1 + images.length) % images.length
      );
    }, 3000); // Change image every 3 seconds

    return () => clearInterval(interval);
  }, [index, direction]);

  return (
    <div className="feature-slider">
      <img
        key={index}
        src={images[index]}
        alt={`feature-${index + 1}`}
        className={`feature-image ${direction === 'right' ? 'slide-in-right' : 'slide-in-left'}`}
      />
    </div>
  );
};

export default Feature;
