/*
  PERSONALIZE THIS FILE:
  1. Change recipient, sender, songTitle and letterParagraphs.
  2. Paste the YouTube video ID into youtubeVideoId.
     Example URL: https://www.youtube.com/watch?v=dQw4w9WgXcQ
     Video ID: dQw4w9WgXcQ
     https://youtu.be/LFudRzNe0c8?si=ZfDYBi9yYhr7wh1C
*/
const CONFIG = {
  recipient: "Mayi",
  sender: "Seven",
  songTitle: "Lagu yang mengingatkanku kepadamu.",
  youtubeVideoId: "LFudRzNe0c8",
  letterParagraphs: [
    "Semalam, waktu mengerjakan tugas, lagu ini muncul di shuffle. Kamu sering bilang kalau kamu bahagia saat kita bersama, tapi sayang, aku berharap kamu juga bisa melihat kalau aku sama bahagianya. Aku berterima kasih ke Tuhan setiap harinya karena aku milikmu, sayang. Kamu cantik, tapi hal pertama yang aku lihat darimu adalah kebaikan hatimu. Aku tidak akan bosan mengingatkanmu kalau kamu dicintai karena dirimu apa adanya, bukan karena syarat apa pun. Seperti liriknya 'Oh baby you're just too loveable,' mencintaimu tidak pernah sulit karena kamu sendiri begitu penuh cinta."
  ]
};

let player;
let playerReady = false;
let letterOpened = false;

const openButton = document.getElementById("openLetter");
const intro = document.getElementById("intro");
const letterStage = document.getElementById("letterStage");
const musicSection = document.getElementById("musicSection");
const footer = document.getElementById("footer");
const musicHelp = document.getElementById("musicHelp");

document.getElementById("recipientHeading").textContent = CONFIG.recipient;
document.getElementById("senderSignature").textContent = CONFIG.sender;
document.getElementById("songTitle").textContent = CONFIG.songTitle;
document.getElementById("todayLabel").textContent = new Intl.DateTimeFormat("en", {
  month: "long", year: "numeric"
}).format(new Date());

const body = document.getElementById("letterBody");
body.replaceChildren(...CONFIG.letterParagraphs.map((paragraph) => {
  const p = document.createElement("p");
  p.textContent = paragraph;
  return p;
}));

// Called by the YouTube IFrame API after its script loads.
window.onYouTubeIframeAPIReady = function () {
  player = new YT.Player("youtubePlayer", {
    width: "560",
    height: "315",
    videoId: CONFIG.youtubeVideoId,
    playerVars: {
      playsinline: 1,
      controls: 1,
      rel: 0
    },
    events: {
      onReady: function () {
        playerReady = true;
        if (letterOpened) startMusic();
      },
      onError: function () {
        musicHelp.textContent = "This video can't be played here. Check the YouTube video ID or choose another video.";
      }
    }
  });
};

function startMusic() {
  if (!playerReady || !player) {
    musicHelp.textContent = "Your letter is open. The music player is loading — press play when it appears.";
    return;
  }
  try {
    player.playVideo();
    musicHelp.textContent = "Enjoy the letter and the song. You can pause or adjust the volume in the player.";
  } catch (error) {
    musicHelp.textContent = "The player is ready. Press play to start your song.";
  }
}

openButton.addEventListener("click", () => {
  if (letterOpened) return;
  letterOpened = true;
  intro.classList.add("hidden");
  letterStage.classList.remove("hidden");
  musicSection.classList.remove("hidden");
  footer.classList.remove("hidden");
  startMusic();
  window.setTimeout(() => {
    letterStage.scrollIntoView({ behavior: "smooth", block: "start" });
  }, 80);
});
