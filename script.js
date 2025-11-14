// PASSWORD FUNCTION
function checkPass(){
    let p = document.getElementById("pass").value;
    if(p === "asmagolu"){
        document.getElementById("passwordScreen").style.display = "none";
        document.getElementById("mainPage").style.display = "flex";
    } else {
        document.getElementById("error").innerText = "Incorrect password";
    }
}

// FLOWER CLICK FUNCTION
function showLove(){
    let flower = document.querySelector('.flower');
    let msg = document.getElementById('loveMessage');
    flower.classList.add('disappear');

    setTimeout(()=>{
        flower.style.display='none';
        msg.classList.add('show');
        logTransaction();
    },1000);
}

// LOCAL STORAGE TRANSACTION LOG
function logTransaction(){
    let logs = JSON.parse(localStorage.getItem('flowerLogs') || '[]');
    let date = new Date();
    logs.push({time: date.toLocaleString(), action:'Flower Clicked'});
    localStorage.setItem('flowerLogs', JSON.stringify(logs));
    console.log('Transaction logged:', logs);
}
window.addEventListener("load", () => {
    const bgMusic = document.getElementById("bgMusic");

    // Attempt to play music
    bgMusic.play().catch(() => {
        // If autoplay blocked, it will play after first user interaction
        console.log("Autoplay blocked. Music will start after click.");
    });
});





// LOAD LOGS ON PAGE LOAD
window.addEventListener('load',()=>{
    let logs = JSON.parse(localStorage.getItem('flowerLogs') || '[]');
    if(logs.length>0){
        console.log('Previous Transactions:', logs);
    }
});
