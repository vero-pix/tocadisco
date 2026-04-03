// MusicPlayer.js
class MusicPlayer {
  constructor() {
    this.platter = document.querySelector('.platter');
    this.playPauseBtn = document.querySelector('.play-pause');
    this.prevBtn = document.querySelector('.prev');
    this.nextBtn = document.querySelector('.next');
    this.isPlaying = false;
  }

  togglePlayPause() {
    this.isPlaying = !this.isPlaying;
    this.playPauseBtn.querySelector('i.fa-play').style.display = this.isPlaying ? 'none' : 'inline-block';
    this.playPauseBtn.querySelector('i.fa-pause').style.display = this.isPlaying ? 'inline-block' : 'none';
    this.platter.classList.toggle('rotating', this.isPlaying);
  }

  playPrevious() {
    // Code to play previous song
  }

  playNext() {
    // Code to play next song
  }

  init() {
    this.playPauseBtn.addEventListener('click', this.togglePlayPause.bind(this));
    this.prevBtn.addEventListener('click', this.playPrevious.bind(this));
    this.nextBtn.addEventListener('click', this.playNext.bind(this));
  }
}

const musicPlayer = new MusicPlayer();
musicPlayer.init();