const video = document.getElementById('player1');

video.autoplay = false
video.loop = false

const value = document.getElementById('volume');
const slider = document.getElementById('slider');

window.addEventListener("load", function() {
	console.log("Good job opening the window")

});

// play
document.querySelector("#play").addEventListener("click", function() {
	console.log("Play Video");
	video.play();
	value.textContent = slider.value + '%';
});

// pause
document.querySelector("#pause").addEventListener("click", function() {
	console.log("Pause Video");
	video.pause();
});

// slow down
document.querySelector('#slower').addEventListener("click", function () {
	video.playbackRate *= 0.9;
	console.log("Speed is", video.playbackRate);
})

// speed up - CHECK
document.querySelector('#faster').addEventListener("click", function () {
	video.playbackRate /= 0.9;
	console.log("Playback rate is", video.playbackRate);
})

// skip ahead
document.querySelector('#skip').addEventListener("click", function () {
	if ((video.currentTime + 10) > video.duration) {
		video.currentTime = 0;
	} else {
		video.currentTime += 10;
	}
	console.log("Video current time is", video.currentTime);
})

// mute
document.querySelector('#mute').addEventListener("click", function (event) {
	if (video.muted) {
		video.muted = false;
		event.currentTarget.textContent = 'Mute';
		console.log('Unmute');
	} else {
		video.muted = true;
		event.currentTarget.textContent = 'Unmute';
		console.log('Mute');
	}
})

// volumn slider - CHECK
document.querySelector('#slider').addEventListener("input", (event) => {
	video.volume = event.currentTarget.value / 100;
	value.textContent = event.currentTarget.value + '%';
	console.log('Video volume is', event.currentTarget.value);
})

//old school
document.querySelector('#vintage').addEventListener("click", () => {
	video.classList.add('oldSchool');
})

// original
document.querySelector('#orig').addEventListener("click", () => {
	video.classList.remove('oldSchool');
})