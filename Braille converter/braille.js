const brailleMap = {
  'a': '⠁', 'b': '⠃', 'c': '⠉', 'd': '⠙',
  'e': '⠑', 'f': '⠋', 'g': '⠛', 'h': '⠓',
  'i': '⠊', 'j': '⠚', 'k': '⠅', 'l': '⠇',
  'm': '⠍', 'n': '⠝', 'o': '⠕', 'p': '⠏',
  'q': '⠟', 'r': '⠗', 's': '⠎', 't': '⠞',
  'u': '⠥', 'v': '⠧', 'w': '⠺', 'x': '⠭',
  'y': '⠽', 'z': '⠵', ' ': ' ',
  '0': '⠴', '1': '⠂', '2': '⠆', '3': '⠒',
  '4': '⠲', '5': '⠢', '6': '⠖', '7': '⠶',
  '8': '⠦', '9': '⠔'
};

function convertToBraille() {
  const input = document.getElementById("textInput").value.toLowerCase();
  let output = "";
  for (let char of input) {
    output += brailleMap[char] || '?';
  }
  document.getElementById("brailleOutput").textContent = output;
}

function speakBraille() {
  const output = document.getElementById("textInput").value;
  const synth = window.speechSynthesis;
  const utter = new SpeechSynthesisUtterance(output);
  synth.speak(utter);
}

function startVoiceInput() {
  if (!('webkitSpeechRecognition' in window)) {
    alert("Speech recognition not supported in this browser.");
    return;
  }

  const recognition = new webkitSpeechRecognition();
  recognition.lang = "en-US";
  recognition.onresult = function(event) {
    const speechResult = event.results[0][0].transcript;
    document.getElementById("textInput").value = speechResult;
    convertToBraille();
  };
  recognition.start();
}
