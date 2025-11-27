let analog = document.querySelector(".analog .clock")
let analogState = {
    "hour": analog.querySelector(".hour"),
    "minute": analog.querySelector(".minute"),
    "second": analog.querySelector(".second")
};

let digital = document.querySelector(".digital .clock")
let digitalState = {
    "hour": digital.querySelector(".hour"),
    "minute": digital.querySelector(".minute"),
    "second": digital.querySelector(".second")
};

function changeAnalogTime(nodeObj){
    const date = new Date();
    hour = date.getHours() * 30;    // 30 deg for 1 hour
    minute = date.getMinutes() * 6; // 6 deg for 1 min
    second = date.getSeconds() * 6; // 6 deg for 1 second

    nodeObj.hour.style.transform = `rotateZ(${hour}deg)`;
    nodeObj.minute.style.transform = `rotateZ(${minute}deg)`;
    nodeObj.second.style.transform = `rotateZ(${second}deg)`;
}


function changeDigitalTime(nodeObj){
    const date = new Date();
    hour = date.getHours();
    hour = hour == "0" ? "12" : hour;
    minute = date.getMinutes();
    second = date.getSeconds();

    nodeObj.hour.textContent = hour < 10 ? "0" + hour : hour;
    nodeObj.minute.textContent = minute < 10 ? "0" + minute : minute;
    nodeObj.second.textContent = second < 10 ? "0" + second : second;
}


setInterval(() => {
    changeAnalogTime(analogState);
    changeDigitalTime(digitalState);
});