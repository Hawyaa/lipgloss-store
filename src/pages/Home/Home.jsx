import React from 'react';
import CarouselEffect from '../../components/Carousel/Carousel';
import './Home.css';

const Home = () => {
  const additionalContent = [
    {
      id: 1,
      src: "https://i.pinimg.com/1200x/03/cf/bf/03cfbfa12ad772cd8d67702e8b7bc47e.jpg",
      alt: "Alora Glossy Pink"
    },
    {
      id: 2,
      type: "video",
      embedCode: `<iframe width="560" height="315" src="https://www.youtube.com/embed/5qEPH8Kt2uM?si=IMPdAPDXVnpLJTfK" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>`
    }
  ];

  return (
    <div className="home">
      {/* Carousel Section */}
      <div className="carousel-section">
        <CarouselEffect />
      </div>
      
      {/* Additional Content Section */}
      <div className="images-section">
        {/* First image - Alora Glossy Pink with text overlay */}
        <div className="image-item">
          <img src={additionalContent[0].src} alt={additionalContent[0].alt} />
          <div className="text-overlay">
            <h2 className="overlay-title">Be Bold, Be All In</h2>
            <p className="overlay-subtitle">Lip care and body care handmade with love!</p>
            <button className="shop-button">Shop all</button>
          </div>
        </div>
        
        {/* YouTube video for Alora */}
        <div className="video-item">
          <iframe 
            width="560" 
            height="315" 
            src="https://www.youtube.com/embed/5qEPH8Kt2uM?si=IMPdAPDXVnpLJTfK" 
            title="Alora Product Video" 
            frameborder="0" 
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
            referrerpolicy="strict-origin-when-cross-origin" 
            allowfullscreen>
          </iframe>
        </div>
      </div>
    </div>
  );
};

export default Home;