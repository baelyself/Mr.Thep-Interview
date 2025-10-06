const audio = document.getElementById('interviewAudio');
const muteBtn = document.getElementById('muteBtn');

muteBtn.addEventListener('click', () => {
    audio.muted = !audio.muted;
    muteBtn.textContent = audio.muted ? '🔇 Unmute' : '🔊 Mute';
});