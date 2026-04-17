const productsContainer = document.getElementById("products-container")
const productDetail = document.getElementById("productDetail")

async function fetchProduct() {
    try {
        const response = await fetch("https://fakestoreapi.com/products");
        // console.log(response)
        const result = await response.json();
        console.log(result)
        productData(result);
    }
    catch (error) {
        console.log(error)
    }
}

function productData(array) {
    for (let i = 0; i < array.length; i++) {
        const parent = document.createElement("div")
        parent.classList.add("parent")

        const img = document.createElement("img")
        img.src = array[i].image;

        const title = document.createElement("h2")
        title.innerText = array[i].title.slice(0, 12) + "...";

        const descr = document.createElement("span")
        descr.innerText = array[i].description.slice(0, 15) + "...";

        const price = document.createElement("p")
        price.innerText = array[i].price;

        parent.append(img, title, descr, price)

        parent.addEventListener("click",() =>{
            window.location.href = `product.html?id=${array[i].id}`;
        })

        productsContainer.append(parent)
    }
}

const params = new URLSearchParams(window.location.search);
const productId = params.get("id");

async function getSingleProduct() {
    try {
        const res = await fetch(`https://fakestoreapi.com/products/${productId}`);
        const data = await res.json();
        displayProduct(data);
    } catch (err) {
        console.log(err);
    }
}

function displayProduct(product) {
    document.getElementById("title").innerText = product.title;
    document.getElementById("image").src = product.image;
    document.getElementById("desc").innerText = product.description;
    document.getElementById("price").innerText = product.price;
}


fetchProduct();
getSingleProduct();