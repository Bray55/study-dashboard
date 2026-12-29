const ALARM_URL =
  "https://actions.google.com/sounds/v1/alarms/beep_short.ogg";

  //global timer variables
   const alarm = new Audio(ALARM_URL);
   var timeRemaining = null;

//this will get the elements created in index.html and elements created later in this program

const elements = {
  timerButton: document.getElementById("timerBtn"),
  timerSection: document.getElementById("timerSection"),
  minuteInput: document.getElementById("minuteInput"),
  startTimerButton: document.getElementById("startTimerBtn"),
  timerDisplay: document.getElementById("timerDisplay"),

  musicButton: document.getElementById("musicBtn"),
  musicSection: document.getElementById("musicSection"),
  lofiButton: document.getElementById("lofiBtn"),
  lofiPlayer: document.getElementById("lofiMusic"),
  whiteNoiseButton: document.getElementById("whiteNoiseBtn"),
  whiteNoisePlayer: document.getElementById("whiteNoise"),
  toDoButton: document.getElementById("toDoBtn"),
  toDoSection: document.getElementById("toDoSection"),
  addTaskBtn: document.getElementById("addTaskBtn"),
  quickNotesBtn: document.getElementById("quickNotesBtn"),
  quickNotesSection: document.getElementById("quickNotesSection"),
  addNoteBtn: document.getElementById("addNoteBtn"),
  pauseTimerBtn: document.getElementById("pauseTimerBtn"),
  resumeTimerBtn: document.getElementById("resumeTimerBtn"),

};

var timerId = null;
//this function will show the timer when the button is clicked
function showTimer() {
  elements.timerSection.style.display = "block";
}
//this function powers the timer and will play a sound when the timer is done
function startTimer() {
  const minutes = Number(elements.minuteInput.value);

  if (!Number.isFinite(minutes) || minutes <= 0) {
    elements.timerDisplay.textContent = "Enter a number greater than 0";
    return;
  }

  if (timerId !== null) {
    clearInterval(timerId);
  }
   timeRemaining = minutes * 60 * 1000;
   runTimer();
  
  
}

//this function runs the timer

function runTimer(){
  elements.timerDisplay.textContent = timeRemaining / 1000;

  timerId = setInterval(() => {
    timeRemaining -= 1000;
    var secondsRemaining = Math.floor(timeRemaining / 1000) % 60;
    var minutesRemaining = Math.floor((timeRemaining / 1000) / 60) ;
    var seconds = String(secondsRemaining).padStart(2, "0");
    var min = String(minutesRemaining).padStart(2, "0");
    elements.timerDisplay.textContent = `${min}:${seconds}`;
    console.log("countdown tick");

    if (timeRemaining <= 0) {
      clearInterval(timerId);
      timerId = null;
      alarm.play();
    }
  }, 1000);
}



//this function will pause the timer

function pauseTimer(){
if(timerId !==null){
clearInterval(timerId);
timerId = null;
  }
  
}

//this function will resume the timer


function resumeTimer(){
  if(timerId === null){
    runTimer();
  }
}

//this function will show the music section when clicked
function showMusic() {
  elements.musicSection.style.display = "block";
}
//this function grabs the Lofi Music from Youtube
function playLofi() {
  elements.lofiPlayer.src =
    "https://www.youtube.com/embed/JCKBaJDRMw4";
  elements.lofiPlayer.style.display = "block";
}
//this function grabs white noise from Youtube
function playWhiteNoise() {
  elements.whiteNoisePlayer.src =
    "https://www.youtube.com/embed/Og40mpl8VNc";
  elements.whiteNoisePlayer.style.display = "block";
}
//this function adds event listeners to the elements created
function setupEventListeners() {
  elements.timerButton.addEventListener("click", showTimer);
  elements.startTimerButton.addEventListener("click", startTimer);
  elements.musicButton.addEventListener("click", showMusic);
  elements.lofiButton.addEventListener("click", playLofi);
  elements.whiteNoiseButton.addEventListener("click", playWhiteNoise);
  elements.toDoButton.addEventListener("click", unhideToDoSection);
  elements.addTaskBtn.addEventListener("click", addToDoItem);
  elements.quickNotesBtn.addEventListener("click", unhideQuickNotesSection);
  elements.addNoteBtn.addEventListener("click", addQuickNote);
  elements.pauseTimerBtn.addEventListener("click", pauseTimer);
  elements.resumeTimerBtn.addEventListener("click", resumeTimer);
}
//this function will show the To Do List section when the button is clicked
function unhideToDoSection() {
  elements.toDoSection.style.display = "block";
}

//this stores the to do items in an array
const toDoItems = [];



//this function adds the to do items to the array and calls the createToDoItem function
function addToDoItem(){
  const taskInput = document.getElementById("taskInput");
  const listName = taskInput.value.trim();
   if(!listName) return;
   taskInput.value ="";
  toDoItems.push(listName);
  storeToDoItems();
  createToDoItems(listName);
  
  
 


}


//this function creates the list element for each to do item.

function createToDoItems(listName){
const taskList = document.getElementById("taskList");
const  listedTask = document.createElement("li");
listedTask.textContent = listName;
taskList.appendChild(listedTask);
const checkbox = document.createElement("input"); 
  listedTask.appendChild(checkbox);
  
  checkbox.type = "checkbox";

 
  }
















function unhideQuickNotesSection(){
  elements.quickNotesSection.style.display = "block";
}



 const quickNotes =[];

function addQuickNote(){
 const notesText = document.getElementById("notesInput").value.trim();
 if(notesText === ""){
  return;
 }else {
  const listedNotes = document.createElement("li");
  const noteList = document.getElementById("noteList");
  noteList.appendChild(listedNotes);
  listedNotes.textContent = notesText;
  quickNotes.push(notesText);
 }
  
  
  







}



















setupEventListeners();

