
const offers = document.querySelector('.offers-items');
const prev = document.querySelector('.prev');
const next = document.querySelector('.next');
let index = 0;

function slide(dir) {
    index = (index + dir + 3) % 3;
    offers.style.transform = `translateX(-${index * 100}%)`;
}

next.onclick = () => slide(1);
prev.onclick = () => slide(-1);

setInterval(() => slide(1), 5000);

var menuItems = [
    {name:"LASAL CHEESE", price:"$18", img:"food1.png"},
    {name:"JUMBO CRAB SHRIMP", price:"$24", img:"food2.png"},
    {name:"KOKTAIL JUICE", price:"$12", img:"food3.png"},
    {name:"CAPO STEAK", price:"$60", img:"food4.png"},
    {name:"ORGANIC FRUIT SALAD", price:"$8", img:"food5.png"},
    {name:"CHEESE PIZZA", price:"$18", img:"food6.png"},

    {name:"KOFTA MEAT", price:"$40", img:"food7.jpeg"},
    {name:"SPANISH PIES", price:"$14", img:"food8.jpeg"},
    {name:"CHEESE TOAST", price:"$6", img:"food9.jpeg"},
    {name:"FRUIT SALAD", price:"$14", img:"food10.jpeg"},
    {name:"CHICKEN SHAWARMA", price:"$20", img:"food11.jpeg"},
    {name:"MEGA CHEESE PIZZA", price:"$30", img:"food12.jpeg"},
];

let left = document.getElementById("menuLeft");
let right = document.getElementById("menuRight");

menuItems.forEach((item, i) => {
    let card = `
        <div class="menu-item">
            <img src="${item.img}">
            <div>
                <h3>${item.name} <span>${item.price}</span></h3>
                <p>Lorem ipsum dolor sit amet.</p>
            </div>
        </div>
    `;

    if (i < 6) left.innerHTML += card;
    else right.innerHTML += card;
});

let galleryImgs = document.querySelectorAll(".img-gallery img");
let box = document.getElementById("boxContainer");
let boxItem = document.getElementById("boxItem");

let closeBtn = document.getElementById("closeBtn");
let nextBtn = document.getElementById("nextBtn");
let prevBtn = document.getElementById("prevBtn");

let current = 0;

galleryImgs.forEach((img, i) => {
    img.addEventListener("click", () => {
        current = i;
        box.style.display = "flex";
        boxItem.style.backgroundImage = `url(${img.src})`;
    });
});

closeBtn.onclick = () => box.style.display = "none";

nextBtn.onclick = () => {
    current = (current + 1) % galleryImgs.length;
    boxItem.style.backgroundImage = `url(${galleryImgs[current].src})`;
};

prevBtn.onclick = () => {
    current = (current - 1 + galleryImgs.length) % galleryImgs.length;
    boxItem.style.backgroundImage = `url(${galleryImgs[current].src})`;
};

document.getElementById("contactForm").addEventListener("submit", function(e) {
    e.preventDefault();

    alert("Form submitted successfully!");
});
