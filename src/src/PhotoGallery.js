// PhotoGallery.js
class PhotoGallery {
  constructor() {
    this.galleryContainer = document.querySelector('.gallery-container');
    this.prevBtn = document.querySelector('.prev');
    this.nextBtn = document.querySelector('.next');
    this.currentIndex = 0;
    this.photos = [
      'photo1.jpg',
      'photo2.jpg',
      'photo3.jpg',
      // Add more photo paths as needed
    ];
  }

  navigateToPrev() {
    this.currentIndex = (this.currentIndex - 1 + this.photos.length) % this.photos.length;
    this.updateGallery();
  }

  navigateToNext() {
    this.currentIndex = (this.currentIndex + 1) % this.photos.length;
    this.updateGallery();
  }

  updateGallery() {
    this.galleryContainer.innerHTML = '';
    for (let i = 0; i < this.photos.length; i++) {
      const photoItem = document.createElement('div');
      photoItem.classList.add('photo-item');
      const img = document.createElement('img');
      img.src = this.photos[i];
      img.alt = `Photo ${i + 1}`;
      photoItem.appendChild(img);
      this.galleryContainer.appendChild(photoItem);
    }
    this.galleryContainer.scrollTo({
      left: this.currentIndex * this.galleryContainer.offsetWidth,
      behavior: 'smooth'
    });
  }

  init() {
    this.prevBtn.addEventListener('click', this.navigateToPrev.bind(this));
    this.nextBtn.addEventListener('click', this.navigateToNext.bind(this));
    this.updateGallery();
  }
}

const photoGallery = new PhotoGallery();
photoGallery.init();