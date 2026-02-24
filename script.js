// ===== TOGGLE MENU =====
function toggleMenu(){
    let menu = document.getElementById("menu");

    if(menu.style.display === "block"){
        menu.style.display = "none";
    } else {
        menu.style.display = "block";
    }
}


// ===== IMAGE SLIDER =====
let images = [
    "https://picsum.photos/id/1015/300/200",
    "https://picsum.photos/id/1016/300/200",
    "https://picsum.photos/id/1018/300/200"
];

let currentIndex = 0;

function nextImage(){
    currentIndex++;

    if(currentIndex >= images.length){
        currentIndex = 0;
    }

    document.getElementById("sliderImage").src = images[currentIndex];
}

function prevImage(){
    currentIndex--;

    if(currentIndex < 0){
        currentIndex = images.length - 1;
    }

    document.getElementById("sliderImage").src = images[currentIndex];
}


// ===== POPUP MODAL =====
function openModal(){
    document.getElementById("modal").style.display = "block";
}

function closeModal(){
    document.getElementById("modal").style.display = "none";
}