const api = {
    endpoint: "https://api.openweathermap.org/data/2.5/",
    key: "12433334838686eb4117407397f31529"
}

const input = document.querySelector("#input");
input.addEventListener("keydown", enter);

function enter(e) {
    if(e.key === "Enter") {
        getInfo(input.value);
    }
}

   async function getInfo(data) {
        const req = await fetch(`${api.endpoint}weather?q=${data}&units=metric&appID=${api.key}`);
        const res = await req.json();
        console.log(res);
        showInfo(res);
}

function showInfo(res) {
   let city = document.querySelector("#city");
   city.textContent = `${res.name}, ${res.sys.country}`;

   getOurDate();

   let temp = document.querySelector("#temperature");
   temp.innerHTML = `${Math.round(res.main.temp)}<span>°</span>`;
   let feelsLike = document.querySelector("#feels_like");
   feelsLike.innerHTML = `${Math.round(res.main.feels_like)}<span>°</span>`;
   let condition = document.querySelector("#condition");
   condition.textContent = `${res.weather[0].description}`;
   let variation = document.querySelector("#variation");
   variation.innerHTML = "Min: " + `${Math.round(res.main.temp_min)}<span>°</span>` + " Max: " + `${Math.round(res.main.temp_max)}<span>°</span>`;

}

function getOurDate() {
   const myDate = new Date();
   console.log(myDate);
   const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
   const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

   let day = days[myDate.getDay()];
   let date = myDate.getDate();
   let month = months[myDate.getMonth()];
   let year = myDate.getFullYear();

   let showDate = document.querySelector("#date");
   showDate.textContent = `${day}` + " " + `${date}` + " " + `${month}` + " " + `${year}`

}