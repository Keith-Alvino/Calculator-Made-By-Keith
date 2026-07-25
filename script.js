function appendValue(value){
    document.getElementById("display").value += value;
}

function clearDisplay(){
    document.getElementById("display").value = "";
}

function calculate(){
    const display = document.getElementById("display");
    try{
        display.value = eval(display.value);
    }catch{
        display.value = "Error";
    }
}

setInterval(() => {
    document.getElementById("clock").innerHTML =
        new Date().toLocaleTimeString();
}, 1000);

function updateClock(){
    const now = new Date();
    document.getElementById("time").innerHTML =
        now.toLocaleTimeString();
}

setInterval(updateClock,1000);
updateClock();