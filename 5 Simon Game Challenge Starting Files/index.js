var buttonColour = ["red", "blue", "green", "yellow"];
var gamePattern = [];
var userClickedPattern = [];

var started = false ; 

var level = 0 ;

$(document).keypress(function(){
  if(!started) {
    $("#level-title").text("level-" + level)
    nextSequence();
    started = true;
  }
})



$(".btn").click(function(){
  var userchoosencolor = $(this).attr("id");
  userClickedPattern.push(userchoosencolor);

  playSound(userchoosencolor);
  animatePress(userchoosencolor);
  checkAnswer(userClickedPattern.length-1)
});


function checkAnswer(currentLevel){
  if (gamePattern[currentLevel]===userClickedPattern[currentLevel]){
    console.log("sucess")

    if(userClickedPattern.length===gamePattern.length){

      setTimeout(function() {
        nextSequence()
      }, 1000);

    }

  }else{
    console.log("wrong")

    playSound("wrong")

    $("body").addClass("game-over")
    setTimeout(function(){
      $("body").removeClass("game-over")
    },200)

    $("#level-title").text("Game Over, Press Any Key to Restart")

    startOver();
  }
}




function nextSequence() {

  userClickedPattern = [];

  level++;

  $("#level-title").text("level-" + level)


  var randomNumber = Math.floor(Math.random() * 4);
  var randomChosenColour = buttonColour[randomNumber];

  gamePattern.push(randomChosenColour);

  $("#" + randomChosenColour).fadeIn(100).fadeOut(100).fadeIn(100);
  playSound(randomChosenColour);
}

function playSound(name){
  var audio = new Audio("sounds/" + name + ".mp3");
  audio.play();
}

function animatePress(currentcolor){
  $("#" + currentcolor).addClass("pressed");
  setTimeout(function(){
    $("#" + currentcolor).removeClass("pressed");
  }, 100);
}


function startOver(){

  level = 0
  gamePattern = []
  started = false
}