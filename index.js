 
let count = 0;
let updatedCount = 0;
let htmlCount = document.getElementById("count");
let peopleCount = document.getElementById("people");
console.log(htmlCount);

function increment(){
    count++;
    htmlCount.innerText = count;
}
function save(){
    updatedCount = count;
    console.log(count);
    count = 0;
    htmlCount.innerText = count;
 
    peopleCount.innerText = peopleCount.innerText  + " "+ updatedCount + " +";
}
 