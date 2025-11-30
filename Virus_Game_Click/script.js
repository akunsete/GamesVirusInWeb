const containerCircle = document.getElementById("ContainerCircle");
const timer = document.getElementById("timer");
let circle = 0;
let time = 0;

function delay(seconds) {
    return new Promise(result => setTimeout(result, seconds));
}

function randomNumber1(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}
function randomNumber2(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}            

async function createCircle() {
    while(circle < 15) {
        circle += 1;
        if(circle !== 15) {
            const newCircle = document.createElement("div");
            newCircle.className = "Circle";
            containerCircle.appendChild(newCircle);
        } else {
            console.log("The Circle is already 15");
            return;
        };
    };
};

async function moveCircle() {
        if(circle >= 15) {
        while(circle >= 15) {
            time += 1
            await delay(250);
            const childContainer = containerCircle.children;
            if(childContainer.length === 0) {
                alert("YOU WIN!!!")
                return;
            }               
            for(let childCircle of childContainer) {
            timer.textContent = "Time: " + time + " Detik";
                let newRandomX = randomNumber1(-250, 250);
                let newRandomY = randomNumber2(-250, 250);
                childCircle.style.transform = `translate(${newRandomX}px,${newRandomY}px)`;
                if(childCircle){                 
                    childCircle.addEventListener('click', function(){
                        childCircle.remove()
                    })            
                };
            }
        }
    }
}

document.getElementById("Start").addEventListener('click',function(){
    const menu = document.getElementById("Menu");
    const containerTimer = document.getElementById("Containertimer");
    containerTimer.style.marginTop = "370px";
    menu.remove();
    const childContainer = containerCircle.children;
    for(let childCircle of childContainer) {
        childCircle.style.display = "block"
    }
    moveCircle()
})

createCircle()
