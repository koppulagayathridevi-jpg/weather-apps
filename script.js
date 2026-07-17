const apiKey = "3833fb3d5238c70807c0f13ff2c5e516";

function updateDateTime(){

    const now = new Date();

    document.getElementById("dateTime").innerHTML =now.toLocaleString();
}

setInterval(updateDateTime,1000);

updateDateTime();

async function getWeather(cityInput){

    let city;

    if(cityInput){
        city = cityInput;
    }
    else{
        city =
        document.getElementById(
        "city"
        ).value.trim();
    }

    if(city === ""){
        alert("Enter city");
        return;
    }

    const url =`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    try{

        const response =
        await fetch(url);

        const data =
        await response.json();

        if(data.cod != 200){
            alert(data.message);
            return;
        }

        displayWeather(data);

        saveHistory(city);

    }
    catch(error){

        console.log(error);

    }
}

function displayWeather(data){

    document.getElementById("cityName").innerHTML = data.name;

    document.getElementById("temp").innerHTML =Math.round(data.main.temp)+"°C";

    document.getElementById("description").innerHTML =data.weather[0].description;

    document.getElementById("humidity").innerHTML = data.main.humidity+"%";

    document.getElementById("wind").innerHTML =data.wind.speed+" m/s";

    document.getElementById("pressure").innerHTML =data.main.pressure+" hPa";

    document.getElementById("visibility").innerHTML =data.visibility/1000+" km";

    document.getElementById("icon").src =`https://openweathermap.org/img/wn/${data.weather[0].icon}@4x.png`;

    document.getElementById("sunrise").innerHTML =convertTime(data.sys.sunrise);

    document.getElementById("sunset").innerHTML =convertTime(data.sys.sunset);
}

function convertTime(timestamp){

    return new Date(
    timestamp*1000
    ).toLocaleTimeString();
}

function getCurrentLocation(){

    navigator.geolocation
    .getCurrentPosition(
    async position=>{

        const lat =position.coords.latitude;

        const lon =position.coords.longitude;

        const url =`https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`;

        const response = await fetch(url);

        const data = await response.json();

        displayWeather(data);
    });
}

function saveHistory(city){

    let history =JSON.parse(localStorage.getItem("weatherHistory")) || [];

    if(!history.includes(city)){

        history.push(city);

        localStorage.setItem("weatherHistory",JSON.stringify(history)
        );
    }

    loadHistory();
}

function loadHistory(){

    const history =JSON.parse(localStorage.getItem("weatherHistory")) || [];

    const list =document.getElementById("historyList");

    list.innerHTML = "";

    history.forEach(city=>{

        const li =
        document.createElement("li");

        li.innerHTML = city;

        li.onclick = ()=>{

            getWeather(city);

        };

        list.appendChild(li);

    });
}

loadHistory();

getWeather("Hyderabad");