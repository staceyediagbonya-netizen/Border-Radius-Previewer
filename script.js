const box = document.getElementById("box");
const top_left = document.getElementById("top-left");
const top_right = document.getElementById("top-right");
const bottom_right = document.getElementById("bottom-right");
const bottom_left = document.getElementById("bottom-left");
const ausgabe = document.getElementById("ausgabe");
const copy = document.getElementById("copy");



function connect(reglerX, property) {
    reglerX.addEventListener("input", function(){
    box.style[property] = reglerX.value + "px";
    updateText();
});
}
    connect(top_left,"borderTopLeftRadius");
    connect(top_right,"borderTopRightRadius");
    connect(bottom_left,"borderBottomLeftRadius");
    connect(bottom_right,"borderBottomRightRadius");

function updateText(){
   ausgabe.textContent = `border-radius: ${top_left.value}px ${top_right.value}px ${bottom_right.value}px ${bottom_left.value}px;`; 
}

copy.addEventListener("click",function(){
    navigator.clipboard.writeText(ausgabe.textContent);
    copy.textContent = `Copied!`;
    setTimeout(function(){
        copy.textContent = `Copy text`;
    },2000);
    
});
updateText();