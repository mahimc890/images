import React from 'react';
import './App.css';

function App() {
  const images = [
    'sample1.jpg',
    'sample2.jpg',
    'nature.jpg',
    'architecture.jpg'
  ];

  return (
    <div className="App">
      <header className="App-header">
        <h1>My Image Gallery</h1>
        <div className="image-gallery">
          {images.map((image, index) => (
            <img 
              key={index}
              src={`/assets/images/${image}`} 
              alt={`Gallery image ${index + 1}`} 
              className="gallery-image"
              onError={(e) => {
                e.currentTarget.src = `https://via.placeholder.com/300x200?text=Image+${index + 1}`;
              }}
            />
          ))}
        </div>
      </header>
    </div>
  );
}

export default App;
