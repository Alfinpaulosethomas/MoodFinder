const moodData = {
  happy: {
    color: "#FFFACD",
    quote: "This time shall also pass"
  },
  sad: {
    color: "#ADD8E6",
    quote: "This time shall also pass"
  },
  angry: {
    color: "#FF7F7F",
    quote: "Take a deep breath and let it go."
  },
  tired: {
    color: "#D3D3D3",
    quote: "Rest if you must, but don’t quit."
  },
  excited: {
    color: "#7ae257ff",
    quote: "Let your excitement be louder than your fears."
  }
};

function setMood(mood) {
  const moodInfo = moodData[mood];
  document.body.style.backgroundColor = moodInfo.color;
  document.getElementById("current-mood").textContent = `You're feeling ${mood}!`;
  document.getElementById("quote").textContent = moodInfo.quote;

  // Save mood to localStorage
  localStorage.setItem("lastMood", mood);
}

// Load saved mood on page load
window.onload = () => {
  const savedMood = localStorage.getItem("lastMood");
  if (savedMood && moodData[savedMood]) {
    setMood(savedMood);
  }
};
