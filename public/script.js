// User Registration
function register(){
    const name=document.getElementById("name").value;
    const email=document.getElementById("email").value;
    const password=document.getElementById("password").value;
if(name === "" || email === "" || password === ""){
        alert("All fields are required ❌");
        return;
    }
    fetch("/register",{
        method:"POST",
        headers:{"Content-Type":"application/json"},
        body:JSON.stringify({name,email,password})
    })
    .then(res=>res.text())
     .then(data=>{
    alert(data);               // show message
    window.location="index.html";   // go to home page
});
}

// User Login
function login(){
    const email=document.getElementById("email").value;
    const password=document.getElementById("password").value;

    fetch("/login",{
        method:"POST",
        headers:{"Content-Type":"application/json"},
        body:JSON.stringify({email,password})
    })
    .then(res=>res.text())
     .then(data=>{
    if(data==="Login Success"){
        window.location="products.html";
    }else{
        alert("Invalid Login");
    }
});
}

// Add Product
function addProduct(){
    const name=document.getElementById("pname").value;
    const price=document.getElementById("pprice").value;
    const image=document.getElementById("pimage").value;
const contact=document.getElementById("pcontact").value;
console.log(contact);
    fetch("/add-product",{
        method:"POST",
        headers:{"Content-Type":"application/json"},
        body:JSON.stringify({name,price,image,contact})
    })
    .then(res=>res.text())
     .then(data=>{
    alert(data);
    window.location="index.html";
});
}

// Display Products
fetch("/products")
.then(res=>res.json())
.then(data=>{
    const div = document.getElementById("products");
    if(!div) return;
    let output="";
    data.forEach(p=>{
        output+=`
        <div class="product-card">
        <h3>${p.name}</h3>
        <p>Price: ${p.price}</p>
        <p>Contact: ${p.contact}</p>
        <img src="${p.image}" width="150"><hr>
        </div>
        `;
    });
    div.innerHTML=output;
});
function verifyUser(){

const email=document.getElementById("email").value;

fetch("/verify",{
method:"POST",
headers:{"Content-Type":"application/json"},
body:JSON.stringify({email:email})
})
.then(res=>res.text())
 .then(data=>{
    if(data==="valid"){
        window.location="add-product.html";
    }else{
        alert("Invalid user");
    }
});
}