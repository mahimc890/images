import React from 'react';
import './App.css';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <h1>Image Gallery</h1>
        <div className="image-gallery">
          <img 
            src="/assets/images/sample1.jpg" 
            alt="Sample 1" 
            className="gallery-image"
            onError={(e) => {
              e.currentTarget.src = 'https://via.placeholder.com/300x200?text=Image+1';
            }}
          />
          <img 
            src="/assets/images/sample2.jpg" 
            alt="Sample 2" 
            className="gallery-image"
            onError={(e) => {
              e.currentTarget.src = 'https://via.placeholder.com/300x200?text=Image+2';
            }}
          />
        </div>
      </header>
    </div>
  );
}

export default App;
