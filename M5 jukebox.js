var keyboard = require("keyboard");
var audio = require("audio");
var display = require("display");

var sprite = display.createSprite();

function wait(ms) {
    var start = Date.now();
    while (Date.now() - start < ms) {}
}

function playSong(song) {
    for (var i = 0; i < song.length; i++) {
        var freq = song[i][0];
        var dur = song[i][1];

        if (freq > 0) {
            audio.tone(freq, dur);
        }

        wait(dur);
    }
}

/*  MARIO */
var mario_original = [
  [659, 80], [0, 80],   // E5
  [659, 80], [0, 160],  // E5
  [659, 80], [0, 160],  // E5
  [523, 80], [0, 50],   // C5
  [659, 80], [0, 160],  // E5
  [784, 80], [0, 320],  // G5
  [392, 80], [0, 350],  // G4

  [523, 100], [0, 150], // C5
  [392, 100], [0, 150], // G4
  [330, 100], [0, 150], // E4
  [440, 100], [0, 100], // A4
  [494, 100], [0, 100], // B4
  [466, 100], [0, 50],  // Bb4
  [440, 100], [0, 100], // A4

  [392, 100], [0, 80],  // G4
  [659, 100], [0, 80],  // E5
  [784, 100], [0, 80],  // G5
  [880, 100], [0, 100], // A5
  [698, 100], [0, 50],  // F5
  [784, 100], [0, 100], // G5

  [659, 100], [0, 150], // E5
  [523, 100], [0, 50],  // C5
  [587, 100], [0, 50],  // D5
  [494, 100], [0, 200], // B4

  [523, 100], [0, 150], // C5
  [392, 100], [0, 150], // G4
  [330, 100], [0, 150], // E4
  [440, 100], [0, 100], // A4
  [494, 100], [0, 100], // B4
  [466, 100], [0, 50],  // Bb4
  [440, 100], [0, 100], // A4

  [392, 100], [0, 80],  // G4
  [659, 100], [0, 80],  // E5
  [784, 100], [0, 80],  // G5
  [880, 100], [0, 100], // A5
  [698, 100], [0, 50],  // F5
  [784, 100], [0, 100], // G5

  [659, 100], [0, 150], // E5
  [523, 100], [0, 50],  // C5
  [587, 100], [0, 50],  // D5
  [494, 100], [0, 200]  // B4
];

/*  LA CUCARACHA */
var cucaracha = [
  [261, 160], [0, 40], 
  [261, 160], [0, 40], 
  [261, 160], [0, 40], 
  [349, 300], [0, 50], 
  [440, 300], [0, 100], 

  [261, 160], [0, 40], 
  [261, 160], [0, 40], 
  [261, 160], [0, 40], 
  [349, 300], [0, 50], 
  [440, 500], [0, 200],

  [349, 250], [0, 30], 
  [349, 120], [0, 30], 
  [330, 250], [0, 30], 
  [330, 120], [0, 30], 
  [294, 250], [0, 30], 
  [294, 120], [0, 30], 
  [261, 500], [0, 100]  
];

/*  MEGALOVANIA */
var megalovania = [
  [294, 125], [294, 125], [587, 250], [440, 375], 
  [415, 250], [392, 250], [349, 250], [294, 125], 
  [349, 125], [392, 125], 
  [261, 125], [261, 125], [587, 250], [440, 375], 
  [415, 250], [392, 250], [349, 250], [294, 125], 
  [349, 125], [392, 125]
];

var songs = [mario_original, cucaracha, megalovania];
var names = ["Mario", "Cucaracha", "Megalovania"];
var index = 0;

while (true) {

    if (keyboard.getEscPress(true)) break;

    if (keyboard.getNextPress(true)) {
        index++;
        if (index >= songs.length) index = 0;
    }

    if (keyboard.getPrevPress(true)) {
        index--;
        if (index < 0) index = songs.length - 1;
    }

    sprite.fill(0);
    sprite.setTextColor(255, 255, 255);
    sprite.setTextSize(2);
    sprite.setTextAlign(1);
    sprite.drawText("M5 Jukebox", display.width() / 2, 20);
    sprite.setTextSize(1);
    sprite.drawText(names[index], display.width() / 2, 60);
    sprite.drawText("NEXT/PREV", display.width() / 2, 80);
    sprite.drawText("SELECT = Play", display.width() / 2, 95);
    sprite.pushSprite();

    if (keyboard.getSelPress(true)) {
        playSong(songs[index]);
    }
}
