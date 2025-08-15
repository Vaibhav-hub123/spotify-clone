import { songs ,playList} from "../data/songs.js";


let playlistList='';

playList.forEach((list)=>{
     playlistList+=
    `<div class="lib-list" data-id="${list.id}">
        <div class="lib-list-image-container">
            <img src="${list.playlist_image}" class="lib-list-image">
        </div>
        <div class="name-info-container">
            <div class="lib-playlist-name">${list.playList_name}</div>
            <div class="lib-playlist-info">Playlist <strong>&#183;</strong> VAIBHAV AGRAHARI</div>
        </div>
    </div>
    `
});

console.log(playlistList);
document.querySelector(`.lib-playlists`).innerHTML=playlistList;



function renderSongs(playlistId) {
    const selectedSongs = songs[playlistId];
    let songlist = '';
    selectedSongs.forEach((song) => {
        songlist +=
        `<div class="song" data-audio="${song.audio}">
            <div class="index-number">
                ${song.index}
            </div>
            <div class="song-title">
                <div>
                    <img src="${song.image}" class="logo-image">
                </div>
                <div class="song-name">
                    ${song.name}
                </div>
            </div>
            <div class="song-album">
                ${song.album}
            </div>
            <div class="song-duration">
                ${song.duration}
            </div>
        </div>`;
    });
    document.querySelector(`.songs`).innerHTML = songlist;


    const audioPlayer = document.getElementById('audio-player');
    const playBtn=document.getElementById('play-button');
    const pauseBtn=document.getElementById('pause-button');
    const progressBar = document.getElementById('progress-bar');
    const currentTimeDisplay = document.getElementById('current-time');
    const totalDurationDisplay = document.getElementById('total-duration');


    function updateButton(){
        if (audioPlayer.paused) {
            playBtn.style.display = 'inline';
            pauseBtn.style.display = 'none';
        } 
        else {
            playBtn.style.display = 'none';
            pauseBtn.style.display = 'inline';
        }
    }
    let currentAudio = null;
    document.querySelectorAll(`.song`).forEach((item)=>{
    item.addEventListener('click',()=>{
        const playSRC= item.getAttribute('data-audio');
        
        if(currentAudio===playSRC){
            if (audioPlayer.paused) {
                audioPlayer.play();
            } else {
                audioPlayer.pause();
            }
        }
        else{
            audioPlayer.src=playSRC;
            currentAudio=playSRC;
            audioPlayer.play();
        }
       updateButton();
    });

    playBtn.addEventListener('click', () => {
        audioPlayer.play();
        updateButton();
    });

    // Handle Pause button click
    pauseBtn.addEventListener('click', () => {
        audioPlayer.pause();
        updateButton();
    });

    audioPlayer.addEventListener('play', updateButton);
    audioPlayer.addEventListener('pause', updateButton);

      function formatTime(seconds) {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
    }

    // Update progress bar while playing
    audioPlayer.addEventListener('timeupdate', () => {
        progressBar.value = Math.floor(audioPlayer.currentTime);
        currentTimeDisplay.textContent = formatTime(audioPlayer.currentTime);
    });

    // Set max value when metadata is loaded
    audioPlayer.addEventListener('loadedmetadata', () => {
        progressBar.max = Math.floor(audioPlayer.duration);
        totalDurationDisplay.textContent = formatTime(audioPlayer.duration);
    });

    // Seeking with progress bar
    progressBar.addEventListener('input', () => {
        audioPlayer.currentTime = progressBar.value;
    });

    
});
}

document.querySelectorAll('.lib-list').forEach(item => {
    item.addEventListener('click', () => {
        const playlistId = item.getAttribute('data-id');
        renderSongs(playlistId);
    });
});


renderSongs(playList[0].id);



