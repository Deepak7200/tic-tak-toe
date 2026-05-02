// let p1;
// let p2;
// let turn;



// // for(let i=0; i<)
// let btn = document.querySelector("#boxes");
// let clickedBtn;
// btn.addEventListener("click", (e) => {
//     console.log(e);
//     if (e.target.tagName === "BUTTON"){
//         clickedBtn = e.target.id;
//         console.log(clickedBtn);
//     } 
// })


let clickedBtn = null;
let n = 1;
let gameOver = false;

const helper = (e) => {
  if (e.target.tagName === "BUTTON") {
    clickedBtn = e.target;

    if(!gameOver){

        if(clickedBtn.style.backgroundColor === "green" |
            clickedBtn.style.backgroundColor === "red"
        ){
            document.querySelector("h3").innerText = "⚠️ Already Selected!";
        }
        else if(n&1){
            clickedBtn.style.backgroundColor = "green";
            document.querySelector("h3").innerText = "";
            document.querySelector("#box3").style.backgroundColor = "red";
            n++;
        }
        else {
            clickedBtn.style.backgroundColor = "red";
            document.querySelector("h3").innerText = "";
            document.querySelector("#box3").style.backgroundColor = "green";
            n++;
        }

        let b1 = document.querySelector("#btn1");
        let b2 = document.querySelector("#btn2");
        let b3 = document.querySelector("#btn3");
        let b4 = document.querySelector("#btn4");
        let b5 = document.querySelector("#btn5");
        let b6 = document.querySelector("#btn6");
        let b7 = document.querySelector("#btn7");
        let b8 = document.querySelector("#btn8");
        let b9 = document.querySelector("#btn9");

        if(b1.style.backgroundColor === "green" && b2.style.backgroundColor === "green" && b3.style.backgroundColor === "green" ||
            b4.style.backgroundColor === "green" && b5.style.backgroundColor === "green" && b6.style.backgroundColor === "green" ||
            b7.style.backgroundColor === "green" && b8.style.backgroundColor === "green" && b9.style.backgroundColor === "green" || 
            b1.style.backgroundColor === "green" && b4.style.backgroundColor === "green" && b7.style.backgroundColor === "green" ||
            b2.style.backgroundColor === "green" && b5.style.backgroundColor === "green" && b8.style.backgroundColor === "green" ||
            b3.style.backgroundColor === "green" && b6.style.backgroundColor === "green" && b9.style.backgroundColor === "green" ||
            b1.style.backgroundColor === "green" && b5.style.backgroundColor === "green" && b9.style.backgroundColor === "green" ||
            b3.style.backgroundColor === "green" && b5.style.backgroundColor === "green" && b7.style.backgroundColor === "green"
        ){
            document.querySelector("h4").innerText = `Result: Congrats, Green Win! 🎉`;
            document.querySelector("body").style.backgroundColor = "rgba(119, 246, 77, 0.63)";
            document.querySelector("#replay").style.visibility = "visible";
            gameOver = true;
        }

        else if(b1.style.backgroundColor === "red" && b2.style.backgroundColor === "red" && b3.style.backgroundColor === "red" ||
            b4.style.backgroundColor === "red" && b5.style.backgroundColor === "red" && b6.style.backgroundColor === "red" ||
            b7.style.backgroundColor === "red" && b8.style.backgroundColor === "red" && b9.style.backgroundColor === "red" || 
            b1.style.backgroundColor === "red" && b4.style.backgroundColor === "red" && b7.style.backgroundColor === "red" ||
            b2.style.backgroundColor === "red" && b5.style.backgroundColor === "red" && b8.style.backgroundColor === "red" ||
            b3.style.backgroundColor === "red" && b6.style.backgroundColor === "red" && b9.style.backgroundColor === "red" ||
            b1.style.backgroundColor === "red" && b5.style.backgroundColor === "red" && b9.style.backgroundColor === "red" ||
            b3.style.backgroundColor === "red" && b5.style.backgroundColor === "red" && b7.style.backgroundColor === "red"
        ){
            document.querySelector("h4").innerText = `Result: Congrats, Red Win! 🎉`;
            document.querySelector("body").style.backgroundColor = "rgba(246, 122, 77, 0.63)";
            document.querySelector("#replay").style.visibility = "visible";
            gameOver = true;
        }

    }

  }
};

let btns = document.querySelector("#boxes");
btns.addEventListener("click", helper);



