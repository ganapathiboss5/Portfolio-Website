const words = [
"Software Developer",
"Python Developer",
"Full Stack Learner",
"UI UX Enthusiast"
];

let index = 0;

function typing() {

document.getElementById("typing").textContent =
words[index];

index++;

if(index >= words.length){
index = 0;
}

}

typing();

setInterval(typing,2000);