let input = document.getElementById("input");
let buttons = document.querySelectorAll("button");
let str = "";

let array = Array.from(buttons);
// console.log(array);

array.forEach(buttons => {
    buttons.addEventListener("click", (e) => {
        if(e.target.innerText === "="){
            str = eval(str);
            input.value = str;
        }
        else if(e.target.innerText === "AC"){
            str = "";
            input.value = str;
        }
        else if(e.target.innerText === "DEL"){
            str = str.slice(0, -1);
            input.value = str;
        }
        else{
            str += e.target.innerText;
            input.value = str;
        }
    });
});