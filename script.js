const addButton = document.getElementById("addTask");
const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");
const taskMessage = document.getElementById("taskMessage");

if (addButton) {
    addButton.addEventListener("click", function () {

        const taskText = taskInput.value.trim();             
if (taskText === "") 
    {            
    taskMessage.textContent = "Please enter a task before adding it.";            
    taskInput.focus();            
    return;        
    }        
taskMessage.textContent = "";        
const listItem = document.createElement("li");        
const taskLabel = document.createElement("span");        
taskLabel.className = "task-text";        
taskLabel.textContent = taskText;        
const actionArea = document.createElement("div");        
actionArea.className = "task-actions";        
const doneButton = document.createElement("button");        
doneButton.type = "button";        
doneButton.className = "small-button";        
doneButton.textContent = "Done";        
doneButton.addEventListener("click", function () 
{            
    listItem.classList.toggle("completed");            
    if (listItem.classList.contains("completed")) {                
        doneButton.textContent = "Undo";            
    } 
    else {                
        doneButton.textContent = "Done";            
    }        });        
    const deleteButton = document.createElement("button");        
    deleteButton.type = "button";        
    deleteButton.className = "small-button delete-button";        
    deleteButton.textContent = "Delete";        
    deleteButton.addEventListener("click", function () {            
        listItem.remove();        });        
        actionArea.appendChild(doneButton);        
        actionArea.appendChild(deleteButton);        
        listItem.appendChild(taskLabel);        
        listItem.appendChild(actionArea);        
        taskList.appendChild(listItem);        
        taskInput.value = "";        
        taskInput.focus();    
    }); }
    let quotes=[
        "Believe in Yourself!",
        "Small Progress is still progress✨",
        "Never give up on your dreams👍",
        "You are stronger than you think✨",
        "Every expert was once a beginner!💯",
        "Keep going!You are doing great!❤️",
        "Your hard work will pay off!🎉"
    ];
    function newQuote() {
    let randomNumber=Math.floor(
        Math.random()*quotes.length
    );
    document.getElementById("quote").innerHTML
    =quotes[randomNumber];
}
// Motivational quotes
const quote= [
    "Small steps every day add up.",
    "Believe in yourself and keep going.",
    "Your hard work will pay off.",
    "Dream big and work hard.",
    "Every day is a new chance to learn.",
    "Success starts with self-discipline.",
    "Never stop learning and growing.",
    "Focus on progress, not perfection."
];

// Get the quote paragraph and button
const quoteText = document.getElementById("quote");
const newQuoteButton = document.getElementById("newQuote");

// Change quote when button is clicked
newQuoteButton.addEventListener("click", function() {
    const randomIndex = Math.floor(Math.random() * quote.length);

    quoteText.textContent = quote[randomIndex];
});
