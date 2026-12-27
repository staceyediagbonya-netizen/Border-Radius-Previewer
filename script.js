const box = document.getElementById("box");
const top_left_x = document.getElementById("top-left-x");
const top_left_y = document.getElementById("top-left-y");
const top_right_x = document.getElementById("top-right-x");
const top_right_y = document.getElementById("top-right-y");
const bottom_right_x = document.getElementById("bottom-right-x");
const bottom_right_y = document.getElementById("bottom-right-y");
const bottom_left_x = document.getElementById("bottom-left-x");
const bottom_left_y = document.getElementById("bottom-left-y");
const ausgabe = document.getElementById("ausgabe");
const copy = document.getElementById("copy");



function connect(reglerX, reglerY, property) {
    function updateCorner(){
    box.style[property] = reglerX.value + "px" +" "+ reglerY.value +"px";
    updateText();
    }
    reglerX.addEventListener("input", updateCorner);
    reglerY.addEventListener("input", updateCorner);
}
    connect(top_left_x, top_left_y, "borderTopLeftRadius");
    connect(top_right_x,top_right_y,"borderTopRightRadius");
    connect(bottom_left_x,bottom_left_y,"borderBottomLeftRadius");
    connect(bottom_right_x,bottom_right_y,"borderBottomRightRadius");

function updateText(){
   ausgabe.textContent = `border-radius: ${top_left_x.value}px ${top_right_x.value}px ${bottom_right_x.value}px ${bottom_left_x.value}px / ${top_left_y.value}px ${top_right_y.value}px ${bottom_right_y.value}px ${bottom_left_y.value}px;`; 
}

copy.addEventListener("click",function(){
    navigator.clipboard.writeText(ausgabe.textContent);
    copy.textContent = `Copied!`;
    setTimeout(function(){
        copy.textContent = `Copy text`;
    },2000);
    
});
updateText();