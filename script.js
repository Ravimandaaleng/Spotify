console.log("Spotify App Loaded");

// ------------------- SONGS -------------------

let songs = [
    {
        name: "Chura Ke Dil Mera",
        artist: "Kumar Sanu",
        filePath: "song1.mp3",
        coverPath: "cover.jpg"
    },
    {
        name: "Let Me Love You",
        artist: "DJ Snake",
        filePath: "Song2.mp3",
        coverPath: "cover.jpg"
    },
    {
        name: "Shape of You",
        artist: "Ed Sheeran",
        filePath: "song1.mp3",
        coverPath: "cover.jpg"
    },
    {
        name: "Blinding Lights",
        artist: "The Weeknd",
        filePath: "Song2.mp3",
        coverPath: "cover.jpg"
    },
    {
        name: "Stay With Me",
        artist: "Sam Smith",
        filePath: "song1.mp3",
        coverPath: "cover.jpg"
    }
];

// ------------------- STATE -------------------

let songIndex = 0;
let isPlaying = false;
let isShuffle = false;
let repeatMode = 0; // 0 off, 1 repeat all, 2 repeat one

let audioElement = new Audio();
audioElement.volume = 1;

// ------------------- DOM -------------------

const masterPlay = document.getElementById("masterPlay");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const shuffleBtn = document.getElementById("shuffleBtn");
const repeatBtn = document.getElementById("repeatBtn");

const myProgressBar =
document.getElementById("myProgressBar");

const volumeBar =
document.getElementById("volumeBar");

const volumeIcon =
document.getElementById("volumeIcon");

const gif =
document.getElementById("gif");

const currentSongName =
document.getElementById("currentSongName");

const currentArtist =
document.getElementById("currentArtist");

const currentCover =
document.getElementById("currentCover");

const currentTime =
document.getElementById("currentTime");

const totalTime =
document.getElementById("totalTime");

// ------------------- HELPERS -------------------

function formatTime(seconds){

    if(isNaN(seconds)) return "0:00";

    let mins =
    Math.floor(seconds / 60);

    let secs =
    Math.floor(seconds % 60);

    if(secs < 10){
        secs = "0" + secs;
    }

    return `${mins}:${secs}`;
}

function updateSongInfo(){

    let song = songs[songIndex];

    currentSongName.innerText =
    song.name;

    currentArtist.innerText =
    song.artist;

    currentCover.src =
    song.coverPath;
}

function updatePlayUI(){

    if(isPlaying){

        masterPlay.classList.replace(
            "fa-circle-play",
            "fa-circle-pause"
        );

        gif.style.opacity = 1;

    }else{

        masterPlay.classList.replace(
            "fa-circle-pause",
            "fa-circle-play"
        );

        gif.style.opacity = 0;
    }
}

function highlightSong(){

    document
    .querySelectorAll(".songItem")
    .forEach((item, i)=>{

        item.classList.toggle(
            "active",
            i === songIndex
        );
    });

    document
    .querySelectorAll(".songPlayBtn")
    .forEach((btn, i)=>{

        if(i === songIndex && isPlaying){

            btn.classList.replace(
                "fa-circle-play",
                "fa-circle-pause"
            );

        }else{

            btn.classList.replace(
                "fa-circle-pause",
                "fa-circle-play"
            );
        }
    });
}

function loadAndPlay(index){

    songIndex = index;

    audioElement.src =
    songs[index].filePath;

    audioElement.load();

    audioElement.play();

    isPlaying = true;

    updateSongInfo();
    updatePlayUI();
    highlightSong();
}

// ------------------- SONG DURATION -------------------

document
.querySelectorAll(".songItem")
.forEach((item, i)=>{

    let tempAudio =
    new Audio(songs[i].filePath);

    tempAudio.addEventListener(
        "loadedmetadata",
        ()=>{

            let duration =
            formatTime(
                tempAudio.duration
            );

            item.querySelector(
                ".timestamp"
            ).childNodes[0]
            .textContent =
            duration + " ";
        }
    );
});

// ------------------- MASTER PLAY -------------------

masterPlay.addEventListener(
    "click",
    ()=>{

        if(!audioElement.src){

            loadAndPlay(songIndex);
            return;
        }

        if(audioElement.paused){

            audioElement.play();
            isPlaying = true;

        }else{

            audioElement.pause();
            isPlaying = false;
        }

        updatePlayUI();
        highlightSong();
    }
);

// ------------------- NEXT -------------------

nextBtn.addEventListener(
    "click",
    ()=>{

        if(isShuffle){

            songIndex =
            Math.floor(
                Math.random() *
                songs.length
            );

        }else{

            songIndex =
            (songIndex + 1)
            % songs.length;
        }

        loadAndPlay(songIndex);
    }
);

// ------------------- PREVIOUS -------------------

prevBtn.addEventListener(
    "click",
    ()=>{

        if(songIndex === 0){

            songIndex =
            songs.length - 1;

        }else{

            songIndex--;
        }

        loadAndPlay(songIndex);
    }
);

// ------------------- SHUFFLE -------------------

shuffleBtn.addEventListener(
    "click",
    ()=>{

        isShuffle =
        !isShuffle;

        shuffleBtn.classList.toggle(
            "active-control",
            isShuffle
        );
    }
);

// ------------------- REPEAT -------------------

repeatBtn.addEventListener(
    "click",
    ()=>{

        repeatMode =
        (repeatMode + 1) % 3;

        repeatBtn.classList.remove(
            "active-control"
        );

        if(repeatMode === 1){

            repeatBtn.classList.add(
                "active-control"
            );

            repeatBtn.title =
            "Repeat All";

        }else if(
            repeatMode === 2
        ){

            repeatBtn.classList.add(
                "active-control"
            );

            repeatBtn.title =
            "Repeat One";

        }else{

            repeatBtn.title =
            "Repeat Off";
        }
    }
);

// ------------------- SONG END -------------------

audioElement.addEventListener(
    "ended",
    ()=>{

        if(repeatMode === 2){

            audioElement.currentTime =
            0;

            audioElement.play();

        }else{

            nextBtn.click();
        }
    }
);

// ------------------- PROGRESS -------------------

audioElement.addEventListener(
    "timeupdate",
    ()=>{

        if(audioElement.duration){

            let progress =
            (
                audioElement.currentTime
                /
                audioElement.duration
            ) * 100;

            myProgressBar.value =
            progress;

            currentTime.innerText =
            formatTime(
                audioElement.currentTime
            );

            totalTime.innerText =
            formatTime(
                audioElement.duration
            );
        }
    }
);

myProgressBar.addEventListener(
    "input",
    ()=>{

        if(audioElement.duration){

            audioElement.currentTime =
            (
                myProgressBar.value
                / 100
            ) *
            audioElement.duration;
        }
    }
);

// ------------------- VOLUME -------------------

volumeBar.addEventListener(
    "input",
    ()=>{

        audioElement.volume =
        volumeBar.value / 100;

        if(volumeBar.value == 0){

            volumeIcon.className =
            "fa-solid fa-volume-xmark";

        }else if(
            volumeBar.value < 50
        ){

            volumeIcon.className =
            "fa-solid fa-volume-low";

        }else{

            volumeIcon.className =
            "fa-solid fa-volume-high";
        }
    }
);

// ------------------- MUTE -------------------

let lastVolume = 100;

volumeIcon.addEventListener(
    "click",
    ()=>{

        if(audioElement.volume > 0){

            lastVolume =
            volumeBar.value;

            audioElement.volume =
            0;

            volumeBar.value =
            0;

            volumeIcon.className =
            "fa-solid fa-volume-xmark";

        }else{

            audioElement.volume =
            lastVolume / 100;

            volumeBar.value =
            lastVolume;

            volumeIcon.className =
            "fa-solid fa-volume-high";
        }
    }
);

// ------------------- SONG LIST PLAY -------------------

document
.querySelectorAll(".songPlayBtn")
.forEach((btn)=>{

    btn.addEventListener(
        "click",
        (e)=>{

            e.stopPropagation();

            let index =
            parseInt(
                btn.getAttribute(
                    "data-index"
                )
            );

            if(
                index === songIndex
                &&
                isPlaying
            ){

                audioElement.pause();
                isPlaying = false;

            }else{

                loadAndPlay(index);
            }

            updatePlayUI();
            highlightSong();
        }
    );
});

// ------------------- SONG ROW CLICK -------------------

document
.querySelectorAll(".songItem")
.forEach((item, i)=>{

    item.addEventListener(
        "click",
        ()=>{

            if(
                i === songIndex
                &&
                isPlaying
            ){

                audioElement.pause();
                isPlaying = false;

            }else{

                loadAndPlay(i);
            }

            updatePlayUI();
            highlightSong();
        }
    );
});