function openFeatures() {
  var allElems = document.querySelectorAll(".elem");
  var fullElemPage = document.querySelectorAll(".fullElem");
  var fullElemPageBackBtn = document.querySelectorAll(".fullElem .back");

  allElems.forEach(function (elem) {
    elem.addEventListener("click", function () {
      fullElemPage[elem.id].style.display = `block`;
    });
  });

  fullElemPageBackBtn.forEach(function (back) {
    back.addEventListener("click", function () {
      fullElemPage[back.id].style.display = "none";
    });
  });
}
openFeatures();


function todoList() {
  let currentTask = [];
  if (localStorage.getItem("currentTask")) {
    currentTask = JSON.parse(localStorage.getItem("currentTask"));
  } else {
    console.log("Task list is Empty");
  }

  function renderTask() {
    let allTask = document.querySelector(".allTask");

    let sum = "";

    currentTask.forEach(function (e, idx) {
      sum =
        sum +
        `<div class="task">
                    <h5>${e.task} <span class=${e.imp}>imp</span> </h5>
                    <button id=${idx}>Mark as Completed</button>
                    </div>`;
    });

    allTask.innerHTML = sum;

    localStorage.setItem("currentTask", JSON.stringify(currentTask));

    var markCompletedBtn = document.querySelectorAll(".task button");

    markCompletedBtn.forEach(function (btn) {
      btn.addEventListener("click", function () {
        currentTask.splice(btn.id, 1);
        renderTask();

      });
    });
  }

  renderTask();

  let form = document.querySelector(".addTask form");
  let taskInput = document.querySelector(".addTask form #task-input");
  let taskTextarea = document.querySelector(".addTask form textarea");
  let taskCheckbox = document.querySelector(".addTask form #check");

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    currentTask.push({
      task: taskInput.value,
      details: taskTextarea.value,
      imp: taskCheckbox.checked,
    });

    renderTask();

    taskCheckbox.checked = false,
    taskInput.value = "",
    taskTextarea.value = ""
  });
}
todoList();

function dailyPlanner(){
    var dayPlanner = document.querySelector(".day-planner")

var dayPlannerData = JSON.parse(localStorage.getItem("dayPlannerData")) || {}

var hours = Array.from({length:18},(_,idx)=> `${6+idx}:00 - ${7+idx}:00`)



var WholeDaySum =""
hours.forEach(function(elem,idx){
    var savedData = dayPlannerData[idx] || ""
    WholeDaySum = WholeDaySum + `<div class="day-planner-time">
                    <p>${elem}</p>
                    <input id=${idx} type="text" placeholder="..." value=${savedData}>
                </div>`
})

dayPlanner.innerHTML = WholeDaySum

var dayPlannerInput = document.querySelectorAll(".day-planner input")

dayPlannerInput.forEach(function(elem){
    elem.addEventListener("input",function(){
        dayPlannerData[elem.id] = elem.value

        localStorage.setItem("dayPlannerData",JSON.stringify(dayPlannerData))
    })
});
}
dailyPlanner()

function MotivationalQuote(){
  var motivationQuote = document.querySelector(".motivation-2 h1")
  var motivationAuthor = document.querySelector(".motivation-3 h2")

  async function fetchQuote(){
      let respone = await fetch("http://api.quotable.io/random")
      let data = await respone.json()

      motivationQuote.innerHTML = data.content
      motivationAuthor.innerHTML = data.author
  }
  fetchQuote()
}
MotivationalQuote()

function pomodoroTimer(){
  let timer = document.querySelector(".pomo-timer h1")
let startBtn = document.querySelector(".pomo-timer .start-timer")
let pauseBtn = document.querySelector(".pomo-timer .pause-timer")
let resetBtn = document.querySelector(".pomo-timer .reset-timer")
let session = document.querySelector(".pomodoro-fullpage .session")
var isWorkSession = true

let timerInterval = null
let totalSeconds = 25*60

function updateTimer(){
  let minutes = Math.floor(totalSeconds/60)
  let seconds = totalSeconds%60

  timer.innerHTML = `${String(minutes).padStart("2","0")}:${String(seconds).padStart("2","0")}`
}

function startTimer(){
  clearInterval(timerInterval)
  if(isWorkSession){
    timerInterval = setInterval(function(){
      if(totalSeconds > 0){
        totalSeconds--
        updateTimer()
      } else {
        isWorkSession = false
      clearInterval(timerInterval)
      timer.innerHTML = "05:00"
      session.innerHTML = "Break"
      session.style.backgroundColor = "var(--blue)"
      totalSeconds = 5*60
      }
    },1000)
  }else{
    timerInterval = setInterval(function(){
      if(totalSeconds > 0){
        totalSeconds--
        updateTimer()
      } else {
        isWorkSession = true
        clearInterval(timerInterval)
        timer.innerHTML = "25:00"
        session.innerHTML = "Work Session"
        session.style.backgroundColor = "var(--green)"
        totalSeconds = 25*60
      }
    },1000)
  }
}

function pauseTimer(){
  clearInterval(timerInterval)
}
function resetTimer(){
  totalSeconds = 25*60
  clearInterval(timerInterval)
  updateTimer()
}

startBtn.addEventListener("click",startTimer)
pauseBtn.addEventListener("click",pauseTimer)
resetBtn.addEventListener("click",resetTimer)
}
pomodoroTimer()


function weatherFunctionality(){
  apiKey = `8bfa72f331c14655b57174555250308`
  var city = `New Delhi`

  var header1Time = document.querySelector(".header1 h1")
  var header1Date = document.querySelector(".header1 h2")
  var header2Temp = document.querySelector(".header2 h2")
  var header2Condition = document.querySelector(".header2 h4")
  var heatIndex = document.querySelector(".header2 .heatIndex")
  var humidity = document.querySelector(".header2 .humidity")
  var wind = document.querySelector(".header2 .wind")


  var data = null

  async function weatherAPICall(){
    var response = await fetch(`http://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${city}`)

    data = await response.json()

    header2Temp.innerHTML = `${data.current.temp_c}°C`
    header2Condition.innerHTML = `${data.current.condition.text}`
    wind.innerHTML = `Wind: ${data.current.wind_kph} km/h`
    humidity.innerHTML = `Humidity: ${data.current.humidity}%`
    heatIndex.innerHTML = `Heat Index: ${data.current.heatindex_c}`

  }

  weatherAPICall()


  function timeDate(){
    const TotaldaysOfWeek = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
    const monthNames = ["January", "February","March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

    var date = new Date()

    var dayOfWeek = TotaldaysOfWeek[date.getDay()]
    var hours = date.getHours()
    var minutes = date.getMinutes()
    var seconds = date.getSeconds()
    var dinank = date.getDate()
    var Month = monthNames[date.getMonth()]
    var year = date.getFullYear()

    header1Date.innerHTML = `${dinank} ${Month}, ${year}`

    if(hours>12){
      header1Time.innerHTML = `${String(dayOfWeek).padStart("2","0")}, ${String(hours-12).padStart("2","0")}:${String(minutes).padStart("2","0")}:${String(seconds).padStart("2","0")} PM`
    }else{
      header1Time.innerHTML = `${String(dayOfWeek).padStart("2","0")}, ${String(hours).padStart("2","0")}:${String(minutes).padStart("2","0")}:${String(seconds).padStart("2","0")} AM`
    }
  }

  setInterval(() =>{
    timeDate()
  }, 1000)
}

weatherFunctionality()

function changeTheme(){
  var theme = document.querySelector(".theme")

  var rootElement = document.documentElement

  var flag = 1
  theme.addEventListener("click",function(){
    if (flag == 0){
      rootElement.style.setProperty("--pri","#ffffff")
      rootElement.style.setProperty("--sec","#7ac6d2")
      rootElement.style.setProperty("--tri1","#3d90d7")
      rootElement.style.setProperty("--tri2","#3a59d1")
      flag = 1
    }else if (flag == 1){
      rootElement.style.setProperty("--pri","#FFEAEA")
      rootElement.style.setProperty("--sec","#F5CBCB")
      rootElement.style.setProperty("--tri1","#748DAE")
      rootElement.style.setProperty("--tri2","#9ECAD6")
      flag = 2
    }else if(flag == 2){
      rootElement.style.setProperty("--pri","#ECEFCA")
      rootElement.style.setProperty("--sec","#94B4C1")
      rootElement.style.setProperty("--tri1","#547792")
      rootElement.style.setProperty("--tri2","#213448")
      flag = 3
    }else if(flag == 3){
      rootElement.style.setProperty("--pri","#F8F4E1")
      rootElement.style.setProperty("--sec","#381c0a")
      rootElement.style.setProperty("--tri1","#FEBA17")
      rootElement.style.setProperty("--tri2","#74512D")
      flag = 4
    }else if(flag == 4){
      rootElement.style.setProperty("--pri","#FFF2F2")
      rootElement.style.setProperty("--sec","#A9B5DF")
      rootElement.style.setProperty("--tri1","#7886C7")
      rootElement.style.setProperty("--tri2","#2D336B")
      flag = 0
    }
  })

  rootElement.style.setProperty()
}