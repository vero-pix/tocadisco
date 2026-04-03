// index.js
const musicPlayerContainer = document.getElementById('music-player');
const photoGalleryContainer = document.getElementById('photo-gallery');

const musicPlayer = new MusicPlayer();
musicPlayer.init();
musicPlayerContainer.appendChild(musicPlayer.container);

const photoGallery = new PhotoGallery();
photoGallery.init();
photoGalleryContainer.appendChild(photoGallery.container);