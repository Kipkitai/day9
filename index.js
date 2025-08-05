// // mouse events
// const hover= () => {
// const button = document.getElementById("login");
// button.style.opacity = 0.8;
// button.style.backgroundColor ="red"
// button.style.width = "120px"
// button.style.height = "30px"

// }
// const exit = () => {
//     const button = document.getElementById("login");
// button.style.opacity = 1;
// button.style.backgroundColor ="green"
// button.style.width = "150px"
// button.style.height = "40px"
// }

// const addImage = () => {
//     const top = document.getElementById("top")

//     const image = document.createElement("img")

//     image.src ="https://m.media-amazon.com/images/I/61Rx9tHudUL._SX522_.jpg"

//     image.style.width ="200px"
//     image.style.height ="200px"

//     top.appendChild(image)
// }
// addImage();

// API

// fetch("https://dog.ceo/api/breeds/image/random/3")
// .then((response) => response.json())
// .then((data) => {
//     console.log(data.message);
// });
const getDogImages = () => {
    const main = document.getElementById("main");
    const loading =document.createElement("img");

    loading.src = "Loading.gif";
    main.appendChild(loading);


fetch("https://dog.ceo/api/breeds/image/random/10")
.then((response) => response.json())
.then((data) => {
    const images = data.message;
    loading.style.display = "none"



images.forEach((item) => {
const image = document.createElement("img")

image.src = item
image.id = "picture";

main.appendChild(image)

});

});

};