const ALARM_URL =
  "https://actions.google.com/sounds/v1/alarms/beep_short.ogg";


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
  clearlocalStorageBtn: document.getElementById("clearLocalStorageBtn"),

};

let timerId = null;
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

  let timeRemaining = minutes * 60 * 1000;
  const alarm = new Audio(ALARM_URL);

  elements.timerDisplay.textContent = timeRemaining / 1000;

  timerId = setInterval(() => {
    timeRemaining -= 1000;
    elements.timerDisplay.textContent = Math.max(0, timeRemaining / 1000);

    if (timeRemaining <= 0) {
      clearInterval(timerId);
      timerId = null;
      alarm.play();
    }
  }, 1000);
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
  elements.clearlocalStorageBtn.addEventListener("click", clearLocalStorage);
  
  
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

  const removeBtn = document.createElement("button");
  listedTask.appendChild(removeBtn);
  removeBtn.textContent = "remove button";
  removeBtn.addEventListener("click", () =>{
    removeOneTask(listedTask);
  });

}
//this function stores the strings for the to do items in a JSON
function storeToDoItems(){
    localStorage.setItem("listName", JSON.stringify(toDoItems));
  }


/*this function will check if not loaded items then parse the items in the JSON
* and finally push the items back into the array and call the createToDoItems function
*/
function loadToDoItems(){
  const loadedItems = localStorage.getItem("listName");

if(!loadedItems) return;
  
const taskNames = JSON.parse(loadedItems);


taskNames.forEach((taskName) =>{
toDoItems.push(taskName);
createToDoItems(taskName);
});


}


//this function will remove ALL items from the to do items and quick notes array and clear the JSON and refresh

function clearLocalStorage(){
  toDoItems.length = 0;
  quickNotes.length =0;
  localStorage.clear();
  location.reload();
  
}


function removeOneTask(listedTask){
  const taskList = document.getElementById("taskList");
  const index = Array.from(taskList.children).indexOf(listedTask);

  if(index === -1) return;

  toDoItems.splice(index, 1);
  storeToDoItems();
  listedTask.remove();
  
}








function unhideQuickNotesSection(){
  elements.quickNotesSection.style.display = "block";
}



 const quickNotes =[];

function addQuickNote(){
 const notesText = document.getElementById("notesInput").value.trim();
  const listedNotes = document.createElement("li");
  const noteList = document.getElementById("noteList");
  noteList.appendChild(listedNotes);
  listedNotes.textContent = notesText;
  quickNotes.push(notesText);
  
  




 storeQuickNote();


}







function storeQuickNote(){
  localStorage.setItem("listedNotes", JSON.stringify(quickNotes));
}


function loadQuickNote(){
  const loadedNotes =  localStorage.getItem("listedNotes");

  if(!loadedNotes)  return;

  const parsedLoadedNotes = JSON.parse(loadedNotes);
  const noteListElement = document.getElementById("noteList");
  parsedLoadedNotes.forEach((noteText) => {
const listedNote = document.createElement("li");


listedNote.textContent = noteText;

noteListElement.appendChild(listedNote);


quickNotes.push(noteText);

  });



}











setupEventListeners();
document.addEventListener("DOMContentLoaded", loadToDoItems);
document.addEventListener("DOMContentLoaded", loadQuickNote);
