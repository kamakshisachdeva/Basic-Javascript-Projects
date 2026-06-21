//==================Number counter=====================================
/*
let count_number =document.getElementById("count").textContent;
count_number=Number(count_number);

document.getElementById("dec-button").onclick=function (){
  count_number--;
  document.getElementById("count").textContent= count_number;
}

document.getElementById("inc-button").onclick=function (){
  count_number++;
  document.getElementById("count").textContent= count_number;
}

document.getElementById("reset-button").onclick=function(){
  count_number=0;
  document.getElementById("count").textContent= count_number;
}
*/

const decButton=document.getElementById("dec-button");
const incButton=document.getElementById("inc-button");
const resetButton=document.getElementById("reset-button");
const countNum=document.getElementById("count");
let count_number=countNum.textContent;

decButton.onclick=function (){
  count_number--;
  countNum.textContent=count_number;
}

incButton.onclick=function (){
  count_number++;
  countNum.textContent=count_number;
}

resetButton.onclick=function(){
  count_number=0;
  countNum.textContent=count_number;
}

//==================Random Number Generator=====================================
const rollButton=document.getElementById("roll-button");
const numLabel1=document.getElementById("num-label-1");
const numLabel2=document.getElementById("num-label-2");
const min=1;
const max=6;
let randomNum1;
let randomNum2;

rollButton.onclick= function (){
  randomNum1=Math.floor((Math.random() * max)+min);
  numLabel1.innerHTML=`<p class="dice-color">Dice 1:</p> ${randomNum1}`;

  randomNum2=Math.floor((Math.random() * max)+min);
  numLabel2.innerHTML=`<p class="dice-color">Dice 2:</p> ${randomNum2}`; //if we use innerText or textContent it assumes <p><span > also plain text not html elements

  if(randomNum1===randomNum2){
    document.getElementById("roll-result").textContent="Same numbers obtained";
  }else{
    document.getElementById("roll-result").textContent="Different numbers obtained";
  }
}
//===================Subscription payment btn=================================
const subButton=document.getElementById("sub-button");
const visaButton=document.getElementById("radio-button-visa");
const masterButton=document.getElementById("radio-button-master-card");
const payButton=document.getElementById("radio-button-paypal");
const submitButton=document.getElementById("submit-button");
const subResult=document.getElementById("sub-result");
const payResult=document.getElementById("pay-result");

submitButton.onclick =function (){
  if(subButton.checked){
    subResult.textContent=`You are subscribed!`;
  }else{
    subResult.textContent=`You are NOT subscribed!`
  }

  if(visaButton.checked){
    payResult.textContent=`You are paying with Visa`;
  }else if(masterButton.checked){
    payResult.textContent=`You are paying with Master Card`;
  }else if(payButton.checked){
    payResult.textContent=`You are paying with Pay Pal`;
  }else{
    payResult.textContent=`You must select a payment type`;
  }
}
//====================Number guessing game================================
const minNum = 1;
  const maxNum = 100;
  const answer = Math.floor(Math.random() * (maxNum - minNum +1 ) + minNum);
  //console.log(answer);

  let attempts = 0;
  let guess;
  let running = true;

  const userGuessInput = document.getElementById("guess-number-input");
  const userGuess = Number(userGuessInput.value);

  const resultP = document.createElement("h1");
  resultP.textContent = "";
  document.getElementById("number-enter-form").append(resultP);

  function compareAnswer(){

    let userGuess = Number(userGuessInput.value);

    while(running){
      
      if(isNaN(userGuess)){
        resultP.textContent = "Please enter a valid number";
        break;
      }else if(userGuess < minNum || userGuess > maxNum){
        resultP.textContent = "Please enter a valid number";
        break;
      }else{
        attempts++;
        if(userGuess > answer) {
          userGuessInput.value = "";
          resultP.textContent = "Too HIGH! Try Again";
          break;
        }else if(userGuess < answer) {
          userGuessInput.value = "";
          resultP.textContent = "Too LOW! try again";
          break;
        }else{
          resultP.innerHTML = `<span style="color: tomato; font-size: 2rem;">CORRECT!</span> <br>
<span style="font-size: 1.5rem">The answer was ${answer} <br>
You took ${attempts} attempts.</span>`;
          running = false;
        }
      }

     }

  }
/*
  while(running){
    guess = window.prompt(`Guess a number between ${minNum} - ${maxNum}`);
    guess =  Number(guess);
    if(isNaN(guess)){
      window.alert("Please enter a valid number");
    }else if(guess < minNum || guess > maxNum){
      window.alert("Please enter a valid number");
    }else{
      attempts++;
      if(guess < answer){
        window.alert("Too LOW! Try Again");
      }else if(guess > answer){
        window.alert("Too HIGH! Try Again");
      }else{
        window.alert(`CORRECT! The answer was ${answer}
You took ${attempts} attempts`);
          running = false;;
      }
    }
  }
    */

//======================TEMPERATURE CONVERTER===========================

const tempResult = document.getElementById("temp-result");
const textBox = document.getElementById("text-box");
const toF = document.getElementById("to-F");
const toC = document.getElementById("to-C");

let temp;

function convertTemp(){
  if(toF.checked){
    temp = Number(textBox.value);
    temp = temp * 9 / 5 + 32;
    tempResult.textContent = temp.toFixed(1) + "\u00B0F";
  }else if(toC.checked){
    temp = Number(textBox.value);
    temp = (temp-32) * (5/9);
    tempResult.textContent = temp.toFixed(1) + "\u00B0C";
  }else{
    tempResult.innerHTML = `<span style="color: rgba(165, 20, 20, 0.8);  text-shadow: 2px 2px 4px rgba(1, 1, 1, 0.06);">Select a unit first<span>`;
  }
}

//==================DICE ROLLER===================

function rollDice(){

  const numOfDice = document.getElementById("roll-input").value;
  const diceResult = document.getElementById("dice-roll-result");
  const diceImages = document.getElementById("dice-images");
  const values = []; //store all the dice rolls
  const images= [];

  for(let i=0;i<numOfDice;i++){ // if number of dice = 4 generate 4 random number hence iterate loop that number of times
    const value = Math.floor(Math.random() * 6)+1;
    values.push(value);
    images.push(`<img style="width: 140px;" src="images/dice_images/${value}.png" alt="Dice ${value}">`);
  }
  diceResult.textContent = `Dice: ${values.join(', ')}`;
  diceImages.innerHTML = images.join('');
}
//=========PASSWORD GENERATOR======================
function generatePassword(){
  const lowercaseChars = "abcdefghijklmnopqrstuvwxyz";
  const uppercaseChars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  const numberChars = "0123456789";
  const symbolChars = "!@#$*&_^";

  const length = passwordLength.value;

  let allowedChars = "";
  let password = ""; 

  allowedChars += includeLowercase.checked ? lowercaseChars : "";
  allowedChars += includeUppercase.checked ? uppercaseChars : "";
  allowedChars += includeNumbers.checked ? numberChars : "";
  allowedChars += includeSymbols.checked ? symbolChars : "";

  if(length <= 0){
    return `(password length must be atleast 1)`;
  }
  if(allowedChars.length === 0){
    return `(At least 1 set of chararter needs to be selected)`;
  }
  for(let i = 0; i< length ; i++){
    const randomIndex = Math.floor(Math.random() *allowedChars.length);
    password += allowedChars[randomIndex];
  }
  return password;
};

const submitPassword = document.getElementById("password-preference-submit");
const passwordLength = document.getElementById("password-length-input");
const includeUppercase = document.getElementById("input-box-1");
const includeLowercase = document.getElementById("input-box-2");
const includeNumbers = document.getElementById("input-box-3");
const includeSymbols = document.getElementById("input-box-4");
const generatedPasswordText = document.getElementById("generated-password");

const generatedPassword = submitPassword
.onclick= function (){
  const genPasswordis = generatePassword();
  generatedPasswordText.innerHTML = `Password : <span style="color: rgb(68, 91, 9); font-weight: bold;"> ${genPasswordis}</span>`;
}
//==============DIGITAL CLOCK====================

/* THIS IS MILLIATRY SYSTEM (24 HOURS)
function updateClock(){

  const now = new Date();
  const hours = now.getHours().toString().padStart(2, 0);
  const minutes = now.getMinutes().toString().padStart(2, 0);
  const seconds = now.getSeconds().toString().padStart(2, 0);
  const timeString = `${hours}:${minutes}:${seconds}`;
  document.getElementById("clock").textContent = timeString;
}
*/

// ADD AM PM 12HOURS SYSTEM
function updateClock(){

  const now = new Date();
  let hours = now.getHours();
  const meridiem = hours >= 12 ? "PM" : "AM";
  hours = hours % 12 || 12;
  hours = hours.toString().padStart(2, 0);
  const minutes = now.getMinutes().toString().padStart(2, 0);
  const seconds = now.getSeconds().toString().padStart(2, 0);
  const timeString = `${hours}:${minutes}:${seconds} ${meridiem}`;
  document.getElementById("clock").textContent = timeString;
}

updateClock();
setInterval(updateClock, 1000); // classes function continuously

//=======STOP WATCH====================

const display = document.getElementById("display-timer");
let timer = null;
let startTime = 0;
let elapsedTime= 0;
let isRunning = false;

function start(){

  if(!isRunning){
    startTime = Date.now() - elapsedTime;
    timer = setInterval(update, 10);
    isRunning = true;
  }
}

function stop(){

  if(isRunning){
    clearInterval(timer);
    elapsedTime = Date.now() - startTime;
    isRunning = false;
  }
}

function reset(){

  clearInterval(timer);
  startTime = 0;
  elapsedTime= 0;
  isRunning = false;
  display.textContent = "00:00:00:00";
}

function update(){
  const currentTime = Date.now();
  elapsedTime = currentTime - startTime; // in milliseconds

  let hours = Math.floor(elapsedTime / (1000 * 60 * 60));
  let minutes = Math.floor(elapsedTime / (1000 * 60)% 60);
  let seconds = Math.floor(elapsedTime / 1000 % 60);
  let milliseconds = Math.floor(elapsedTime % 1000 / 10); // divide 10 because we need only first two digits

  //converting h m s and ms into a string before displaying it
  hours = String(hours).padStart(2, "0");
  minutes = String(minutes).padStart(2, "0");
  seconds = String(seconds).padStart(2, "0");
  milliseconds = String(milliseconds).padStart(2, "0");

  display.textContent = `${hours}:${minutes}:${seconds}:${milliseconds}`;
}

//============================CALCULATOR PROGRAM===================

const displayNumber = document.getElementById("display-number");

function appendToDisplay(input){
  displayNumber.value += input;
}

function clearDisplay(){
  displayNumber.value = '';
}

function calculate(){
  // build in calculator
  // do not handle errors
  // eg 7+ = console>>syntax error
  try{
    displayNumber.value = eval(displayNumber.value);
  }
  catch(error){
    displayNumber.value = "Error"
  }
}
//==================Event listner (emoji box)=================================
const emojiBox = document.getElementById("click-me-container");
/*
function changeColor(event){
  // event provided automatically by web browser
  event.target.style.backgroundColor = "tomato";
  event.target.textContent = "Hey there 🤩";
}

emojiBox.addEventListener("click", changeColor);
emojiBox.addEventListener("click", function(event){});
*/
emojiBox.addEventListener("click", event => {
  event.target.style.backgroundColor = "tomato";
  event.target.textContent = "Hey there 🤩";
});
// if one parammeter no need to put in () in arrow function

emojiBox.addEventListener("mouseover",  event => {
  event.target.style.backgroundColor = "yellow";
  event.target.textContent = "Awesome 😍";
});

emojiBox.addEventListener("mouseout",  event => {
  event.target.style.backgroundColor = "lightgreen";
  event.target.textContent = "Click Me 😃";
});

//interaction with button
// to update using button
// btn. addEventLis...{ clickmebox.style not event . target because event is btn here}

//===================Event listner key movement (motion box)=================================
//have fun
const keyBox = document.getElementById("event-keys-container");
const moveAmount = 10;
let x = 0;
let y = 0;

document.addEventListener("keydown", event =>{
  if(event.key.startsWith("Arrow")){

    event.preventDefault(); // box move out of screen

    switch(event.key){
      case "ArrowUp":
        y -= moveAmount;
        break;

      case "ArrowDown":
        y += moveAmount;
        break;

      case "ArrowLeft":
        x -= moveAmount;
        break;

      case "ArrowRight":
        x += moveAmount;
        break;
    }

    keyBox.style.top = `${y}px`;
    keyBox.style.left = `${x}px`;
  }
});

document.addEventListener("keydown", event =>{
  keyBox.textContent = "😮";
  keyBox.style.backgroundColor= "tomato";
});

document.addEventListener("keyup", event =>{
  keyBox.textContent = "😃";
  keyBox.style.backgroundColor= "lightblue";
});

//====================Show image================================
const imgBtn = document.getElementById("img-btn");
const cardImg = document.getElementById("card-img");

imgBtn.addEventListener("click", event => {
  //cardImg.style.display = "none" or "block"; but display do not reserve any space for image >> use visibility property
  if(cardImg.style.visibility === "hidden"){
    cardImg.style.visibility = "visible";
    imgBtn.textContent = "Hide";
  }else{
    cardImg.style.visibility = "hidden";
    imgBtn.textContent = "Show";
  }
});

//=============Rock Paper Scissors Game================

const choices = ["rock", "paper", "scissors"];
const playerDisplay = document.getElementById("player-display-container");
const computerDisplay = document.getElementById("computer-display-container");
const resultDisplay = document.getElementById("result-display-container");
const playerScoreDisplay = document.getElementById("player-score-display");
const computerScoreDisplay = document.getElementById("computer-score-display");
let playerScore = 0;
let computerScore = 0;

function playGame(playerChoice){

  //generate random number 0, 1, 2
  const computerChoice = choices[Math.floor(Math.random() * 3)];
  let result = "";

  if(playerChoice === computerChoice){
    result = "IT'S A TIE!";
  }else{
    switch(playerChoice){
      case "rock":
        result = (computerChoice === "scissors") ? "YOU WIN!" : "YOU LOSE!";
        break;
      case "paper":
        result = (computerChoice === "rock") ? "YOU WIN!" : "YOU LOSE!";
        break;
      case "scissors":
        result = (computerChoice === "paper") ? "YOU WIN!" : "YOU LOSE!";
        break;
    }
  }

  playerDisplay.textContent = `PLAYER: ${playerChoice}`;
  computerDisplay.textContent = `COMPUTER: ${computerChoice}`;
  resultDisplay.textContent = result;

  resultDisplay.classList.remove("greenText", "redText");
  switch(result){
    case "YOU WIN!":
      resultDisplay.classList.add("greenText");
      playerScore++;
      playerScoreDisplay.textContent = playerScore;
      break;
    case "YOU LOSE!":
      resultDisplay.classList.add("redText");
      computerScore++;
      computerScoreDisplay.textContent = computerScore;
      break;
  }
}
//==================IMAGE SLIDER====================

const slides = document.querySelectorAll(".image-slides img");
let slideIndex = 0;
let intervalId = null;

//initailizeSlide(); instead of calling directly call after all DOM Content loaded
document.addEventListener("DOMContentLoaded", initailizeSlide);

function initailizeSlide(){
  
  if(slides.length>0){
    slides[slideIndex].classList.add("displaySlide");
    intervalId = setInterval(nextSlide, 5000);
  }
}

function showSlide(index){

  if(index >= slides.length){
    slideIndex = 0;
  }else if(index < 0 ){
    slideIndex = slides.length - 1;
  }

  slides.forEach(slide =>{
    slide.classList.remove("displaySlide");
  });
  
  slides[slideIndex].classList.add("displaySlide");
}

function prevSlide(){
  clearInterval(intervalId);
  slideIndex--;
  showSlide(slideIndex);
}

function nextSlide(){
  slideIndex++;
  showSlide(slideIndex);
}
//==================POKEMON IMAGE FETCH====================
async function fetchData(){

  try{

    const pokemonName = document.getElementById("pokemon-name").value.toLowerCase();

    const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${pokemonName}`);

    if(!response.ok){
      throw new Error("Could not fetch image");
    }

    const data = await response.json();
    const pokemonCharacter = data.sprites.front_default;
    const pokemonCharaterImg = document.getElementById("pokemon-character");

    pokemonCharaterImg.src = pokemonCharacter;
    pokemonCharaterImg.style.display = "block";
  }
  catch(error){
    console.error(error);
  }
}
//==================WEATHER APP====================

const weatherForm = document.querySelector(".weather-form");
const cityInput = document.querySelector(".city-input");
const weatherCard = document.querySelector(".weather-card");
const apiKey = "0b8f929f00508b0db6479775c5eb59ad";

weatherForm.addEventListener("submit", async event => {

  event.preventDefault();//do not want to refresh the page;

  const city = cityInput.value;

  if(city){
    try{
      const weatherData = await getWeatherData(city);
      displayWeatherInfo(weatherData);
    }catch(error){
      console.error(error);
      displayError("Please enter a valid city");
    }
  }else{
    displayError("Please enter a city");
  }
});

async function getWeatherData(city){

  //const apiUrl = `https://api.openweathermap.org/data/4.0/onecall/current?lat={lat}&lon={lon}&appid={API key}`;
  const apiUrl = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}`;

  const response = await fetch(apiUrl);
  
  if(!response.ok){
    throw new Error("Could not fetch weather data");
    displayError("Could not fetch weather data");
  }

  return await response.json();
}

function displayWeatherInfo(data){
  
  //object destructuring
  const {name: city,
         main: {temp, humidity},
         weather: [{description, id}]} = data;

  weatherCard.textContent = "";
  weatherCard.style.display = "flex";

  const cityDisplay = document.createElement("h1");
  const tempDisplay = document.createElement("p");
  const humidityDisplay = document.createElement("p");
  const descDisplay = document.createElement("p");
  const weatherEmoji = document.createElement("p");

  cityDisplay.textContent = city;
  tempDisplay.textContent = `${(temp - 273.15).toFixed(1)}°C`;
  humidityDisplay.textContent = `Humidity: ${humidity}%`;
  descDisplay.textContent = description;
  weatherEmoji.textContent = getWeatherEmoji(id);

  cityDisplay.classList.add("city-display");
  tempDisplay.classList.add("temp-display");
  humidityDisplay.classList.add("humidity-display");
  descDisplay.classList.add("desc-display");
  weatherEmoji.classList.add("weather-emoji");

  weatherCard.appendChild(cityDisplay);
  weatherCard.appendChild(tempDisplay);
  weatherCard.appendChild(humidityDisplay);
  weatherCard.appendChild(descDisplay);
  weatherCard.appendChild(weatherEmoji);
}

function getWeatherEmoji(weatherId){

  switch(true){
    case (weatherId >= 200 && weatherId < 300):
      return "⛈️";
      break;
    case (weatherId >= 300 && weatherId < 400):
      return "🌧️";
      break;
    case (weatherId >= 500 && weatherId < 600):
      return "🌨️";
      break;
    case (weatherId >= 600 && weatherId < 700):
      return "❄️";
      break;
    case (weatherId >= 700 && weatherId < 800):
      return "🌫️";
      break;
    case (weatherId === 800):
      return "☀️";
      break;
    case (weatherId >= 801 && weatherId < 810):
      return "☁️";
      break;
    default:
      return "🤔";
  }
}

function displayError(message){

  const errorDisplay = document.createElement("p");
  errorDisplay.textContent = message;
  errorDisplay.classList.add("error-display");

  weatherCard.textContent = "";
  weatherCard.style.display = "flex";
  weatherCard.appendChild(errorDisplay);
}