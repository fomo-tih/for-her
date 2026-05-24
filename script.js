// DOM Elements
const homePage = document.getElementById('homePage');
const songDetailPage = document.getElementById('songDetailPage');
const playerPage = document.getElementById('playerPage');
const songListElement = document.getElementById('songList');

const backToHomeFromDetailBtn = document.getElementById('backToHomeFromDetailBtn');
const backToHomeBtn = document.getElementById('backToHomeBtn'); // Back button from player to home
const bodyElement = document.body;

const backgroundVideoContainer = document.querySelector('.video-background-container');
const backgroundVideo = document.getElementById('backgroundVideo');

// Elements for the Song Detail Page (will not be used immediately when clicking on a song, but will still be loaded)
const detailAlbumArt = document.getElementById('detailAlbumArt');
const detailTrackTitle = document.getElementById('detailTrackTitle');
const detailTrackArtist = document.getElementById('detailTrackArtist');
const detailAlbumName = document.getElementById('detailAlbumName');
const playFromDetailBtn = document.getElementById('playFromDetailBtn'); // Play button on detail page

const audioPlayer = document.getElementById('audioPlayer');
const albumArtPlayer = document.getElementById('albumArt');
const playerTrackTitle = document.getElementById('playerTrackTitle');
const playerTrackArtist = document.getElementById('playerTrackArtist');
const lyricsContainer = document.getElementById('lyricsContainer');

const playerProgressBarContainer = document.getElementById('playerProgressBarContainer');
const playerProgressBar = document.getElementById('playerProgressBar');
const playerCurrentTime = document.getElementById('playerCurrentTime');
const playerTotalDuration = document.getElementById('playerTotalDuration');

const playerPrevBtn = document.getElementById('playerPrevBtn');
const playerPlayPauseBtn = document.getElementById('playerPlayPauseBtn');
const playerNextBtn = document.getElementById('playerNextBtn');
const playerRepeatBtn = document.getElementById('playerRepeatBtn');
const playerShuffleBtn = document.getElementById('playerShuffleBtn');
const playerVolumeSlider = document.getElementById('playerVolumeSlider');
const playerSpeedSlider = document.getElementById('playerSpeedSlider'); // Add this
const currentSpeedDisplay = document.getElementById('currentSpeedDisplay'); // Add this

// App State
let songs = [
    {
        id: 1,
        title: "Yellow",
        artist: "Coldplay",
        album: "Parachutes",
        albumArtUrl: "Images/yellow - coldplay.jpg",
        audioSrc: "audio/Yellow.mp3",
        videoBgSrc: "videos/Yellow.mp4", // Path video background specifically for this song
        // Lyrics with timestamp in seconds
        lyrics: [
            { time: 33, text: "Look at the stars"},
            { time: 40, text: "Look how they shine for you" },
            { time: 41, text: "And everything you do" },
            { time: 47, text: "Yeah, they were all yellow" },
            { time: 50, text: "I came along" },
            { time: 53, text: "I wrote a song for you" },
            { time: 58, text: "And all the things you do"},
            { time: 64, text: "And it was called, 'Yellow'"},
            { time: 69, text: "So, then i took my turn" },
            { time: 75, text: "Oh, what a thing to have done" },
            { time: 80, text: "And it was all yellow" },
            { time: 85, text: " ♪ " },
            { time: 88, text: "(Ah) your skin, oh yeah, your skin, and bones" },
            { time: 93, text: "(Ooh) turn into something beautiful" },
            { time: 99, text: "(Ah) and you know, you know I love you so" },
            { time: 104, text: " ♪ " },
            { time: 108, text: "You know I love you so" },
            { time: 113, text: " ♪ " },
            { time: 133, text: "I swam across" },
            { time: 136, text: " I jumped across for you " },
            { time: 141, text: "Oh, what a thing to do" },
            { time: 147, text: "'Cause you were all yellow" },
            { time: 150, text: "I drew a line" },
            { time: 152, text: "I drew a line for you" },
            { time: 157, text: "Oh, what a thing to do" },
            { time: 163, text: "And it was all yellow" },
            { time: 168, text: " ♪ " },
            { time: 171, text: "(Ah) and your skin, oh yeah, your skin, and bones" },
            { time: 177, text: "(Ooh) turn into something beautiful" },
            { time: 182, text: "(Ah) and you know, for you, I'd bleed myself dry" },
            { time: 191, text: "For you, I'd bleed myself dry" },
            { time: 195, text: " ♪ " },
            { time: 215, text: "It's true" },
            { time: 219, text: "Look how they shine for you" },
            { time: 224, text: "Look how they shine for you" },
            { time: 230, text: "Look how they shine for~" },
            { time: 236, text: "Look how they shine for you" },
            { time: 241, text: "Look how they shine for you" },
            { time: 246, text: "Look how they shine" },
            { time: 249, text: "Look at the stars" },
            { time: 252, text: "Look how they shine for you" },
            { time: 257, text: "And all the things that you do" },
        ]
    },
    {
        id: 2,
        title: "Soft Spot",
        artist: "Keshi",
        album: "Requiem",
        albumArtUrl: "Images/softspot - keshi.jpg",
        audioSrc: "audio/softspot.mp3",
        videoBgSrc: "videos/snowfun.mp4", // Path video background specifically for this song
        // Lyrics with timestamp in seconds
        lyrics: [
            { time: 19, text: "I don't go out, but I'll do it for you" },
            { time: 24, text: "You never liked it when I drink too much" },
            { time: 28, text: "I hate to dance, but I'd dance with you" },
            { time: 33, text: "'Cause I'd do anything to feel your touch" },
            { time: 36, text: "Don't like anybody, tell me why it's different with you" },
            { time: 41, text: "Don't believe in love, but no one makes me feel like you do" },
            { time: 45, text: "I don't say it much 'cause I just always thought" },
            { time: 49, text: "That you knew, oh" },
            { time: 54, text: "It's what you do to me" },
            { time: 57, text: "I'm wrapped around your finger and I can't stop" },
            { time: 62, text: "You know I got a soft spot for you" },
            { time: 67, text: "You know I got a soft spot for you" },
            { time: 73, text: "Baby, can't you see?" },
            { time: 75, text: "I need you 'cause you're everything that I'm not" },
            { time: 80, text: "You know I got a soft spot for you" },
            { time: 84, text: "You know I got a soft spot for you" },
            { time: 91, text: "Too late, don't wanna fall, baby, I just" },
            { time: 95, text: "Don't need somebody else to throw me aside" },
            { time: 99, text: "But I'm up all night, thinkin' 'bout how" },
            { time: 103, text: "It could be you to change my heart, but I" },
            { time: 109, text: "Don't Like anybody, tell me why it's different with you" },
            { time: 114, text: "Don't believe in love, but no one makes me feel like you do" },
            { time: 118, text: "I don't say it much 'cause I just always thought that" },
            { time: 122, text: "You knew, oh" },
            { time: 127, text: "It's what you do to me" },
            { time: 130, text: "I'm wrapped aound your finger and I can't stop" },
            { time: 134, text: "You know I got a soft spot for you" },
            { time: 139, text: "You know I got a soft spot for you" },
            { time: 145, text: "Baby, can't you see?" },
            { time: 148, text: "I need you 'cause you're everything that I'm not" },
            { time: 152, text: "You know I got a soft spot for you" },
            { time: 157, text: "You know I got a spoft spot for you" },
            { time: 161, text: "For you" },
            { time: 166, text: "For you" },
            { time: 170, text: "For you" },
            { time: 175, text: "You know I got a soft spot for you" },
            { time: 181, text: "It's what you do to me" },
            { time: 184, text: "I'm wrapped around your finger and I can't stop" },
            { time: 188, text: "You know I got a soft spot for you" },
            { time: 193, text: "You know I got a soft spot for you" },
        ]
    },    
    {
        id: 3,
        title: "Path to Isolation",
        artist: "Jeff Williams, Casey Lee Williams",
        album: "Rwby,Vol.5",
        albumArtUrl: "Images/path to isolation.webp",
        audioSrc: "audio/Path to isolation.mp3",
        videoBgSrc: "videos/Heat Waves - Glass Animals.mp4", // Path video background specifically for this song
        // Lyrics with timestamp in seconds
        lyrics: [
            { time: 0  ,  text: "It starts" },
            { time: 4  ,  text: "With the unexpected loss" },
            { time: 7  ,  text: "Of something dear" },
            { time: 12 , text: " ♪ " },
            { time: 15  ,  text: "The warmth" },
            { time: 19  ,  text: "That comforted and cradled" },
            { time: 23  ,  text: "Just disappears" },
            { time: 27  , text: " ♪ " },
            { time: 31  ,  text: "And in its place there's nothing" },
            { time: 35  ,  text: "Just an endless empty hole" },
            { time: 39  ,  text: "The light that showed the way is gone" },
            { time: 43  ,  text: "And darkness takes control" },
            { time: 47  ,  text: "Bitterness and anger" },
            { time: 51  ,  text: "Are quick to fill the void" },
            { time: 55  ,  text: "The path to isolation" },
            { time: 59  ,  text: "Is littered with the dreams that lay destroyed" },
            { time: 67  , text: " ♪ " },
            { time: 75  ,  text: "The cold" },
            { time: 76  ,  text: "Seems to grow in my soul" },
            { time: 78  ,  text: "It's consuming me" },
            { time: 81  ,  text: "Confused" },
            { time: 83  ,  text: "And I'm losing myself" },
            { time: 84  ,  text: "In the storm" },
            { time: 87  ,  text: "Growing jaded" },
            { time: 89  ,  text: "Being pushed being pulled" },
            { time: 91  ,  text: "I'm unraveling" },
            { time: 94  ,  text: "Can't find myself when I'm" },
            { time: 96  ,  text: "Constantly forced to conform" },
            { time: 101  ,  text: "Enemies surround me but" },
            { time: 103  ,  text: "The worst appear as friends" },
            { time: 107  ,  text: "Liars and pretenders" },
            { time: 110  ,  text: "Only seek to reach their ends" },
            { time: 114  ,  text: "Everything is breaking" },
            { time: 117  ,  text: "Right before my eyes" },
            { time: 120  ,  text: "Looking in the mirror" },
            { time: 123  ,  text: "I see someone that I don't recognize" },
            { time: 131  , text: " ♪ " },
            { time: 143  ,  text: "The joy" },
            { time: 144  ,  text: "That my heart used to know" },
            { time: 146  ,  text: "Is eluding me" },
            { time: 149  ,  text: "Removed" },
            { time: 150  ,  text: "And the one thing I feel is alone" },
            { time: 155  ,  text: "Smile's faded" },
            { time: 157  ,  text: "And I'm spinning and sinking" },
            { time: 158  ,  text: "I'm weakening" },
            { time: 162  ,  text: "Frozen in solitude" },
            { time: 164  ,  text: "Loneliness chills to the bone" },
            { time: 168  ,  text: "Memories escaping" },
            { time: 171  ,  text: "As my heart begins to drain" },
            { time: 175  ,  text: "Scars that cover wounds" },
            { time: 177  ,  text: "Can't hide the self-inflicted pain" },
            { time: 181  ,  text: "Everything my mind wants" },
            { time: 184  ,  text: "In conflict with my heart" },
            { time: 188  ,  text: "Fighting back surrender" },
            { time: 191  ,  text: "But every day I'm falling more apart" },
            { time: 199  , text: " ♪ " },
            { time: 207  ,  text: "Mirror what's this thing I see?" },
            { time: 210  ,  text: "Who is staring back at me?" },
            { time: 213  ,  text: "A stranger to my heart has filled my mind" },
            { time: 220  ,  text: "Mirror" },
            { time: 223  ,  text: "Help me" },
            { time: 226  ,  text: "Who am I?" },
        ]
    },
    {
        id: 4,
        title: "11:11",
        artist: "TAEYEON",
        album: "My Voice",
        albumArtUrl: "Images/11 - Taeyon.jpg",
        audioSrc: "audio/1111.mp3",
        videoBgSrc: "videos/storm2.mp4",
        lyrics: [
            { time: 8  ,  text: "It's 11:11" },
            { time: 11  ,  text: "오늘이 한 칸이 채 안 남은 그런 시간" },
            { time: 15  ,  text: "우리 소원을 빌며 웃던 그 시간" },
            { time: 21  ,  text: "별게 다 널 떠오르게 하지" },
            { time: 25  ,  text: "니 맘 끝자락처럼 차가운 바람" },
            { time: 30  ,  text: "창을 열면 온통 니가 불어와" },
            { time: 35  ,  text: "이 시간이 전부 지나고 나면" },
            { time: 39  ,  text: "이별이 끝나있을까? Yeah" },
            { time: 43  ,  text: "널 다 잊었을까?" },
            { time: 46  ,  text: "모든 게 자릴 찾아서 떠나가고" },
            { time: 51  ,  text: "넌 내 모든 걸 갖고서 떠나도" },
            { time: 56  ,  text: "내 맘은 시계 속의 두 바늘처럼" },
            { time: 60  ,  text: "같은 곳을 두고 맴돌기만 해" },
            { time: 66  ,  text: "Na-na-na, na-na, na-na-na" },
            { time: 71  ,  text: "Na-na-na, na-na, oh" },
            { time: 75  ,  text: "Na-na-na, na-na, na-na-na" },
            { time: 79  ,  text: "I believe I'll be over you" },
            { time: 84  ,  text: "달력 안에 있는" },
            { time: 86  ,  text: "오래전에 약속했던 몇 월의 며칠" },
            { time: 91  ,  text: "너에겐 다 잊혀져 있었다면" },
            { time: 96  ,  text: "내가 지워야지 뭐" },
            { time: 98  ,  text: "지나고 나면 별거 아니겠지 뭐" },
            { time: 102  ,  text: "모든 게 자릴 찾아서 떠나가고" },
            { time: 107  ,  text: "너 내 모든 걸 갖고서 떠나도" },
            { time: 112  ,  text: "내 맘은 시계 속의 두 바늘처럼" },
            { time: 117  ,  text: "같은 곳을 두고 맴돌기만 해" },
            { time: 122  ,  text: "Na-na-na, na-na, na-na-na" },
            { time: 127  ,  text: "Na-na-na, na-na, oh" },
            { time: 132  ,  text: "Na-na-na, na-na, na-na-na" },
            { time: 136  ,  text: "I believe I'll be over you" },
            { time: 141  ,  text: "계절 틈에 잠시 피는 낯선 꽃처럼" },
            { time: 146  ,  text: "하루 틈에 걸려있는 새벽별처럼" },
            { time: 151  ,  text: "이 모든 건 언젠가는 다" },
            { time: 161  ,  text: "모든 게 자릴 찾아서 돌아오고" },
            { time: 166  ,  text: "내가 아무 일 없는 듯이 웃게 되면" },
            { time: 171  ,  text: "너의 이름 한 번쯤 부르는 게" },
            { time: 175  ,  text: "지금처럼 아프지 않을 거야" },
            { time: 181  ,  text: "Na-na-na, na-na, na-na-na" },
            { time: 186  ,  text: "Na-na-na, na-na, oh" },
            { time: 191  ,  text: "Na-na-na, na-na, na-na-na" },
            { time: 194  ,  text: "I believe I'll be over you" },
            { time: 200  ,  text: "Na-na-na, na-na, na-na-na" },
            { time: 205  ,  text: "Na-na-na, na-na, oh" },
            { time: 210  ,  text: "Na-na-na, na-na, na-na-na" },
            { time: 213  ,  text: "I believe I'll be over you" },         
        ]
    },
    {
        id: 5,
        title: "My Soul, Your Beats",
        artist: "Lia, Visual Arts/Key",
        album: "Key + Lia",
        albumArtUrl: "Images/my soul, your beats - lia.jpg",
        audioSrc: "audio/mysoul.mp3",
        videoBgSrc: "videos/Beauty And A Beat - Justin Bieber, Nicki Minaj.mp4",
        lyrics: [
            { time: 20  ,  text: "目覚めては繰り返す　眠い朝は" },
            { time: 26  ,  text: "襟のタイをきつく締め" },
            { time: 33  ,  text: "教室のドアくぐるとほんの少し胸を張って歩き出せる" },
            { time: 46  ,  text: "そんな日常に吹き抜ける風" },
            { time: 53  ,  text: "聞こえた気がした" },
            { time: 57  ,  text: "感じた気がしたんだ" },
            { time: 63  ,  text: "震え出す今この胸で" },
            { time: 67  ,  text: "もう来る気がした" },
            { time: 70  ,  text: "幾億の星が消え去ってくのを" },
            { time: 78  ,  text: "見送った" },
            { time: 81  ,  text: "手を振った" },   
            { time: 84  ,  text: "よかったね、と" },
            { time: 89  ,  text: "廊下の隅見下ろす　掃除の途中" },
            { time: 96  ,  text: "おかしなものだと思う" },
            { time: 103  ,  text: "あたしの中の時は止まってるのに" },
            { time: 109  ,  text: "違う日々を生きてるように" },
            { time: 116  ,  text: "埃は雪のように降り積む" },
            { time: 123  ,  text: "待ってる気がした" },
            { time: 126  ,  text: "呼んでる気がしたんだ" },
            { time: 132  ,  text: "震え出す今この時が" },
            { time: 136  ,  text: "見つけた気がした" },
            { time: 139  ,  text: "失われた記憶が呼び覚ました" },   
            { time: 147  ,  text: "物語" },
            { time: 151  ,  text: "永遠の" },
            { time: 154  ,  text: "その終わり" },
            { time: 159  ,  text: "いつの間にか駆けだしてた" },
            { time: 166  ,  text: "あなたに手を引かれてた" },
            { time: 172  ,  text: "昨日は遠く　明日はすぐ" },
            { time: 178  ,  text: "そんな当たり前に心が踊った" },
            { time: 190  ,  text: "聞こえた気がした" },
            { time: 194  ,  text: "感じた気がしたんだ" },
            { time: 200  ,  text: "震え出す今この胸で" },
            { time: 204  ,  text: "もう来る気がした" },   
            { time: 207  ,  text: "幾千の朝を越え　新しい陽が" },
            { time: 217  ,  text: "待ってる気がした" },
            { time: 220  ,  text: "呼んでる気がしたんだ" },
            { time: 226  ,  text: "震えてるこの魂が" },   
            { time: 230  ,  text: "見つけた気がした" },
            { time: 234  ,  text: "幾億の夢のように消え去れる日を" },
            { time: 242  ,  text: "見送った" },
            { time: 245  ,  text: "手を振った" },   
            { time: 248  ,  text: "ありがとう、と" },
        ]
    },
];

let currentSongIndex = 0;
let isPlaying = false;
let isShuffle = false;
let repeatMode = 0; // 0: no repeat, 1: repeat one, 2: repeat all

// --- Page Navigation ---
function showHomePage() {
    playerPage.classList.remove('active');
    songDetailPage.classList.remove('active'); // Make sure the page details are hidden
    homePage.classList.add('active');

    bodyElement.classList.remove('player-active-bg');
    bodyElement.classList.remove('detail-active-bg');
    backgroundVideoContainer.classList.remove('active'); // Hide background video
    backgroundVideo.pause(); // Pause background video
    backgroundVideo.src = ""; // Empty video src
    backgroundVideo.load();
    pauseTrack(); // Pause music when returning home
}

// Function to display the song detail page (still maintained, but not called from song list click)
function showSongDetailPage(song) {
    homePage.classList.remove('active');
    playerPage.classList.remove('active');
    songDetailPage.classList.add('active');

    detailAlbumArt.src = song.albumArtUrl;
    detailTrackTitle.textContent = song.title;
    detailTrackArtist.textContent = song.artist;
    detailAlbumName.textContent = song.album || "Unknown Album";

    bodyElement.classList.remove('player-active-bg');
    bodyElement.classList.add('detail-active-bg');
    backgroundVideoContainer.classList.remove('active');
    backgroundVideo.pause(); // Pause background video
    backgroundVideo.src = ""; // Empty video src
    backgroundVideo.load();
}

function showPlayerPage() {
    homePage.classList.remove('active');
    songDetailPage.classList.remove('active');
    playerPage.classList.add('active');

    bodyElement.classList.remove('detail-active-bg');
    bodyElement.classList.add('player-active-bg');
    backgroundVideoContainer.classList.add('active'); // Show background video

    const currentSong = songs[currentSongIndex];
    if (currentSong && currentSong.videoBgSrc) {
        backgroundVideo.src = currentSong.videoBgSrc;
        backgroundVideo.load();
        backgroundVideo.play().catch(e => console.error("Error playing video background:", e));
    } else {
        backgroundVideo.src = "";
        backgroundVideo.load(); // Empty src if there is no custom video
    }
}

// --- Home Page Logic ---
function renderSongList() {
    songListElement.innerHTML = '';
    if (songs.length === 0) {
        songListElement.innerHTML = '<li class="loading-songs">Tidak ada lagu tersedia.</li>';
        return;
    }
    songs.forEach((song, index) => {
        const listItem = document.createElement('li');
        listItem.setAttribute('data-id', song.id);
        listItem.innerHTML = `
            <img src="${song.albumArtUrl}" alt="${song.title}" class="song-art-list">
            <div class="song-info-list">
                <h3>${song.title}</h3>
                <p>${song.artist}</p>
            </div>
        `;
        // --- Important Changes here ---
        // When a song item is clicked, immediately load & play the song then display the player page
        listItem.addEventListener('click', () => {
            currentSongIndex = index;
            loadSong(songs[currentSongIndex]);
            playTrack();
            showPlayerPage(); // Jump to the music player page
        });

        // Event listener for hover
        listItem.addEventListener('mouseenter', () => {
            // Only enable background video if we are on the home page
            if (homePage.classList.contains('active') && song.videoBgSrc) {
                backgroundVideo.src = song.videoBgSrc;
                backgroundVideo.load();
                backgroundVideoContainer.classList.add('active');
                backgroundVideo.play().catch(e => console.error("Error playing video on hover:", e));
                bodyElement.classList.add('player-active-bg'); // Add class for body background color
            }
        });
        listItem.addEventListener('mouseleave', () => {
            // Hide background video only if we are on home page
            if (homePage.classList.contains('active')) {
                backgroundVideoContainer.classList.remove('active');
                backgroundVideo.pause(); // Pause video when mouse leaves
                backgroundVideo.src = ""; // Empty src to prevent playing in the background
                backgroundVideo.load();
                bodyElement.classList.remove('player-active-bg'); // Remove body background color class
            }
        });

        songListElement.appendChild(listItem);
    });
}

// --- Player Logic ---
function loadSong(song) {
    if (!song) {
        console.error("Song not found!");
        albumArtPlayer.src = "https://placehold.co/100x100/3a3a4e/e0e0e0?text=Error";
        playerTrackTitle.textContent = "Song Not Available";
        playerTrackArtist.textContent = "-";
        lyricsContainer.innerHTML = "<p>Lyrics are not available.</p>"; // Replace text Content with inner HTML
        audioPlayer.src = "";
        playerCurrentTime.textContent = "0:00";
        playerTotalDuration.textContent = "0:00";
        playerProgressBar.style.width = "0%";
        return;
    }
    albumArtPlayer.src = song.albumArtUrl;
    playerTrackTitle.textContent = song.title;
    playerTrackArtist.textContent = song.artist;
    
    renderLyrics(song.lyrics); // Call the render Lyrics function
    
    audioPlayer.src = song.audioSrc;

    audioPlayer.onloadedmetadata = () => {
        playerTotalDuration.textContent = formatTime(audioPlayer.duration);
    };
    audioPlayer.load();
    updatePlayPauseIcon();
}

// New function to render lyrics
function renderLyrics(lyrics) {
    lyricsContainer.innerHTML = ''; // Clean the lyrics container
    if (!lyrics || lyrics.length === 0) {
        lyricsContainer.innerHTML = "<p>Lyrics are not available for this song.</p>";
        return;
    }

    lyrics.forEach(line => {
        const span = document.createElement('span');
        span.textContent = line.text;
        span.setAttribute('data-time', line.time); // Store timestamp in data-attribute
        span.classList.add('lyric-line'); // Add class for styling
        lyricsContainer.appendChild(span);
        // Remove the added <br> manually, using CSS display:block or flexbox
        // lyrics Container.appendChild(document.createElement('br'));
    });
}


function playTrack() {
    if (!audioPlayer.src || audioPlayer.src === window.location.href) {
        if (songs.length > 0) {
            loadSong(songs[currentSongIndex]);
        } else {
            console.log("There are no songs to play.");
            return;
        }
    }
    isPlaying = true;
    audioPlayer.play().catch(error => console.error("Error while playing:", error));
    updatePlayPauseIcon();
}

function pauseTrack() {
    isPlaying = false;
    audioPlayer.pause();
    updatePlayPauseIcon();
}

function updatePlayPauseIcon() {
    if (isPlaying) {
        playerPlayPauseBtn.innerHTML = '<i class="fas fa-pause"></i>';
    } else {
        playerPlayPauseBtn.innerHTML = '<i class="fas fa-play"></i>';
    }
}

function prevTrack() {
    if (songs.length === 0) return;
    if (isShuffle) {
        playRandomTrack();
    } else {
        currentSongIndex = (currentSongIndex - 1 + songs.length) % songs.length;
    }
    loadSong(songs[currentSongIndex]);
    playTrack();
    showPlayerPage(); // Update background video
}

function nextTrackLogic() {
    if (songs.length === 0) return;
    if (isShuffle) {
        playRandomTrack();
    } else {
        currentSongIndex = (currentSongIndex + 1) % songs.length;
    }
    loadSong(songs[currentSongIndex]);
    playTrack();
    showPlayerPage(); // Update background video
}

function nextTrack() {
    if (songs.length === 0) return;

    if (repeatMode === 1 && audioPlayer.ended) {
        // Handled by audio.loop = true
    } else if (isShuffle) {
        playRandomTrack();
    } else {
        currentSongIndex++;
        if (currentSongIndex >= songs.length) {
            if (repeatMode === 2) {
                currentSongIndex = 0;
            } else {
                currentSongIndex = songs.length - 1;
                loadSong(songs[currentSongIndex]);
                pauseTrack();
                audioPlayer.currentTime = audioPlayer.duration;
                return;
            }
        }
        loadSong(songs[currentSongIndex]);
        playTrack();
    }
    showPlayerPage(); // Update background video
}

function playRandomTrack() {
    if (songs.length <= 1) {
        currentSongIndex = 0;
    } else {
        let randomIndex;
        do {
            randomIndex = Math.floor(Math.random() * songs.length);
        } while (randomIndex === currentSongIndex);
        currentSongIndex = randomIndex;
    }
    loadSong(songs[currentSongIndex]);
    playTrack();
    showPlayerPage(); // Update background video
}


audioPlayer.addEventListener('timeupdate', () => {
    if (audioPlayer.duration) {
        const progressPercent = (audioPlayer.currentTime / audioPlayer.duration) * 100;
        playerProgressBar.style.width = `${progressPercent}%`;
        playerCurrentTime.textContent = formatTime(audioPlayer.currentTime);
        
       // --- Logic highlight lyrics ---
        const currentTime = audioPlayer.currentTime;
        const lyricLines = lyricsContainer.querySelectorAll('.lyric-line');
        let highlightedLine = null;

        lyricLines.forEach((line, index) => {
            const lineTime = parseFloat(line.getAttribute('data-time'));
            // Determine when this line of lyrics ends. If this is the last line, assume it ends at the end of the song.
            // Or, better, assume it ends just before the next line starts.
            let nextLineTime = Infinity; 
            if (index + 1 < lyricLines.length) {
                nextLineTime = parseFloat(lyricLines[index + 1].getAttribute('data-time'));
            }

            if (currentTime >= lineTime && currentTime < nextLineTime) {
                line.classList.add('highlight');
                highlightedLine = line;
            } else {
                line.classList.remove('highlight');
            }
        });

        // --- Auto-scroll lyrics only if highlighted line is not visible ---
        if (highlightedLine) {
            const containerRect = lyricsContainer.getBoundingClientRect();
            const lineRect = highlightedLine.getBoundingClientRect();

            // Check if the row is outside the container viewport
            const isOutsideTop = lineRect.top < containerRect.top;
            const isOutsideBottom = lineRect.bottom > containerRect.bottom;

            if (isOutsideTop || isOutsideBottom) {
                // Scroll so that the nearest row appears in the viewport, with a smooth animation
                highlightedLine.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
            }
        }
    }
});

function formatTime(seconds) {
    const minutes = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${minutes}:${secs < 10 ? '0' : ''}${secs}`;
}

playerProgressBarContainer.addEventListener('click', (e) => {
    if (!audioPlayer.duration || songs.length === 0) return;
    const width = playerProgressBarContainer.clientWidth;
    const clickX = e.offsetX;
    audioPlayer.currentTime = (clickX / width) * audioPlayer.duration;
});

playerVolumeSlider.addEventListener('input', (e) => {
    audioPlayer.volume = e.target.value;
});

// Event Listener for speed slider
playerSpeedSlider.addEventListener('input', (e) => {
    audioPlayer.playbackRate = parseFloat(e.target.value);
    currentSpeedDisplay.textContent = `${audioPlayer.playbackRate.toFixed(2)}x`;
});


playerShuffleBtn.addEventListener('click', () => {
    isShuffle = !isShuffle;
    playerShuffleBtn.classList.toggle('active-feature', isShuffle);
    console.log("Shuffle: " + isShuffle);
});

playerRepeatBtn.addEventListener('click', () => {
    repeatMode = (repeatMode + 1) % 3;
    updateRepeatButtonUI();
    console.log("Repeat Mode: " + repeatMode);
});

function updateRepeatButtonUI() {
    playerRepeatBtn.classList.remove('active-feature');
    audioPlayer.loop = false;

    if (repeatMode === 0) {
        playerRepeatBtn.innerHTML = '<i class="fas fa-repeat"></i>';
    } else if (repeatMode === 1) {
        playerRepeatBtn.innerHTML = '<i class="fas fa-repeat-1"></i>';
        playerRepeatBtn.classList.add('active-feature');
        audioPlayer.loop = true;
    } else {
        playerRepeatBtn.innerHTML = '<i class="fas fa-repeat"></i>';
        playerRepeatBtn.classList.add('active-feature');
    }
}

playerPlayPauseBtn.addEventListener('click', () => {
    if (isPlaying) {
        pauseTrack();
    } else {
        playTrack();
    }
});
playerPrevBtn.addEventListener('click', prevTrack);
playerNextBtn.addEventListener('click', nextTrackLogic);

audioPlayer.addEventListener('ended', () => {
    if (repeatMode === 1) {
        // Handled by audio.loop = true
    } else {
        nextTrack();
    }
});

// Event Listeners for navigation buttons
backToHomeFromDetailBtn.addEventListener('click', showHomePage); // From detail page to home
backToHomeBtn.addEventListener('click', showHomePage); // From the landing page to the home page

// Event Listener for the play button from the details page (if you want to use it)
playFromDetailBtn.addEventListener('click', () => {
    loadSong(songs[currentSongIndex]);
    playTrack();
    showPlayerPage();
});

// --- Initialization ---
function init() {
    console.log("Initializing..."); // Add log for initialization
    console.log("Songs array length:", songs.length); // Check the number of songs
    console.log("songListElement:", songListElement); // Check if song List Element is found

    renderSongList(); // This is what renders the track list
    
    if (songs.length > 0) {
        loadSong(songs[currentSongIndex]);
    } else {
        // This will be displayed if the songs array is empty
        albumArtPlayer.src = "https://placehold.co/100x100/3a3a4e/e0e0e0?text=Musik";
        playerTrackTitle.textContent = "No Songs";
        playerTrackArtist.textContent = "Add songs";
        lyricsContainer.innerHTML = "<p>Please add songs from the list.</p>";
    }
    audioPlayer.volume = playerVolumeSlider.value;
    audioPlayer.playbackRate = playerSpeedSlider.value; // Set the initial speed
    currentSpeedDisplay.textContent = `${audioPlayer.playbackRate.toFixed(2)}x`; // Update speed display
    updatePlayPauseIcon();
    updateRepeatButtonUI();
    showHomePage(); // Start from the playlist page
    console.log("Initialization complete."); // Log completed initialization
}

init();
