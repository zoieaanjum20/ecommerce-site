// PRODUCT DATA
const products = {
    Dresses: [
        {name:"Elegant Evening Gown", price:3500, img:"https://i.pinimg.com/736x/00/21/ba/0021ba8ec33249998821e1d21891ba0d.jpg"},
        {name:"Floral Summer Dress", price:3600, img:"https://i.pinimg.com/736x/31/c9/8f/31c98f404dead6cfad8e2b98341e52b3.jpg"},
        {name:"Chiffon Party Dress", price:3700, img:"https://i.pinimg.com/1200x/7e/33/54/7e3354b24faecb8189bcd134f115f6e1.jpg"},
        {name:"Casual Day Dress", price:3400, img:"https://i.pinimg.com/736x/f7/3c/21/f73c2174317f1ae9287c625b5439c095.jpg"},
        {name:"Lace Cocktail Dress", price:3550, img:"https://i.pinimg.com/736x/f6/99/59/f69959de24711c0c612adaad0c720315.jpg"},
        {name:"Pleated Maxi Dress", price:3600, img:"https://i.pinimg.com/736x/04/71/7b/04717bf226c2b7aaf2a9c298a08a9ef3.jpg"},
        {name:"Boho Summer Dress", price:3800, img:"https://i.pinimg.com/736x/74/e4/1c/74e41c47cfdd4bc81967055a0827e24d.jpg"},
        {name:"Silk Evening Dress", price:3900, img:"https://i.pinimg.com/736x/8b/85/8e/8b858ecf2db36b4e2847b5f5bf0e7c31.jpg"}
    ],
    Tops: [
        {name:"Floral Summer Top", price:1500, img:"https://i.pinimg.com/736x/56/6b/96/566b96648c7f2fdadf20116590905b60.jpg"},
        {name:"Casual Cotton Tee", price:1600, img:"https://i.pinimg.com/736x/1b/a8/04/1ba8040098ba9624c3e6f1e843e6d15b.jpg"},
        {name:"Striped Knit Top", price:1550, img:"https://i.pinimg.com/736x/86/05/55/860555cf9008a3fc28e920e5b2e4f63c.jpg"},
        {name:"Ruffled Blouse", price:1650, img:"https://i.pinimg.com/736x/f8/8b/37/f88b3775b542a1ea881fc1a843dd448e.jpg"},
        {name:"Off-Shoulder Party Top", price:1750, img:"https://i.pinimg.com/1200x/c6/61/ea/c661ead110206f258726baa32a23f2c3.jpg"},
        {name:"Chiffon Sleeveless Top", price:1600, img:"https://i.pinimg.com/1200x/70/de/ef/70deef6b5e8ddee60f1fa9edb9469aaf.jpg"},
        {name:"Lace Detail Top", price:1750, img:"https://i.pinimg.com/736x/06/ac/67/06ac6714e468f469538d70171f4d74d6.jpg"},
        {name:"Silk Evening Top", price:1800, img:"https://i.pinimg.com/1200x/d7/aa/b5/d7aab50aa1ee3fdf57c8004d8a0308b0.jpg"}
    ],
    Jackets: [
        {name:"Classic Denim Jacket", price:5000, img:"https://i.pinimg.com/1200x/2f/02/03/2f02037b3e216b0f055579328aa3997c.jpg"},
        {name:"Vintage Leather Jacket", price:5200, img:"https://i.pinimg.com/736x/ef/e6/e8/efe6e893ffed061d6d93bd946c2a97d7.jpg"},
        {name:"Hooded Bomber Jacket", price:5100, img:"https://i.pinimg.com/1200x/5e/b0/73/5eb073b3a716f3692663392c989e4428.jpg"},
        {name:"Sporty Windbreaker", price:5300, img:"https://i.pinimg.com/1200x/b5/2d/8e/b52d8e74876796fcfda8e225489dbe6d.jpg"},
        {name:"Faux Fur Winter Jacket", price:5400, img:"https://i.pinimg.com/1200x/10/3f/14/103f1470071cee4a6470072a7fa9250a.jpg"},
        {name:"Slim Fit Moto Jacket", price:5000, img:"https://i.pinimg.com/736x/e3/77/e1/e377e14c2473d985aaba606dc59a7fed.jpg"},
        {name:"Oversized Trench Coat", price:5500, img:"https://i.pinimg.com/1200x/36/6a/ff/366aff3ed3fb5d9f5d56cf0093ba0a2a.jpg"}
    ],
    Jeans: [
        {name:"Classic Blue Jeans", price:4000, img:"https://i.pinimg.com/1200x/87/1d/14/871d14b59112fd06fb21c92f191e2adb.jpg"},
        {name:"Dark Wash Slim Jeans", price:4100, img:"https://i.pinimg.com/736x/0b/4a/64/0b4a647c5c0d72c3c555e4c453eaecf1.jpg"},
        {name:"Ripped Casual Jeans", price:4200, img:"https://i.pinimg.com/736x/a1/7f/94/a17f94a6005c368ccef05d1e3b39c1d8.jpg"},
        {name:"Black Skinny Jeans", price:4300, img:"https://i.pinimg.com/736x/01/c2/30/01c23046492808396f08f0c258b6f083.jpg"},
        {name:"Grey Comfort Jeans", price:4400, img:"https://i.pinimg.com/1200x/a7/07/5d/a7075de01e4dbe5e9bd22fac4f3d0113.jpg"},
        {name:"Faded Blue Jeans", price:4600, img:"https://i.pinimg.com/1200x/c4/4c/17/c44c177345b025f3003b5b169798aafd.jpg"},
        {name:"Stretch Denim Jeans", price:4700, img:"https://i.pinimg.com/736x/18/94/44/189444c87154696fa52a11ac364a970a.jpg"},
        {name:"Vintage Wash Jeans", price:4800, img:"https://i.pinimg.com/1200x/37/96/2a/37962a24f15a02e942addaeefd3fc51c.jpg"},
    ],
    Tshirts: [
        {name:"Classic White Tee", price:2000, img:"https://i.pinimg.com/736x/6c/33/ae/6c33ae3f13651685475078512d17b2d8.jpg"},
        {name:"Pink V-Neck Tee", price:2100, img:"https://i.pinimg.com/736x/66/f4/1a/66f41a8cabeeab3789d35f2a420df2b8.jpg"},
        {name:"Blue Graphic Tee", price:2200, img:"https://i.pinimg.com/736x/e4/f0/d6/e4f0d6de07886ec9a76d1f4b99fe2cb1.jpg"},
        {name:"Black Round Neck Tee", price:2300, img:"https://i.pinimg.com/736x/c6/7b/03/c67b03be33ece7372bf180fc652e591b.jpg"},
        {name:"Striped Casual Tee", price:1300, img:"https://i.pinimg.com/1200x/85/4a/6e/854a6e9fed488fac91f2e38be100fb39.jpg"},
        {name:"Summer Yellow Tee", price:2600, img:"https://i.pinimg.com/1200x/23/35/4b/23354b34113f35ee583547054fbf4236.jpg"},
        {name:"Red Cotton Tee", price:2700, img:"https://i.pinimg.com/736x/5e/07/cc/5e07cc82525b1650ba054ec844ea498d.jpg"},
        {name:"Grey Oversized Tee", price:2800, img:"https://i.pinimg.com/1200x/ae/e2/d6/aee2d68db3f54713a9ebbd79b3e8b84a.jpg"},
        {name:"Green Polo Tee", price:2900, img:"https://i.pinimg.com/736x/94/ea/a2/94eaa21758a1f38931e3a6751b282826.jpg"},
        {name:"Denim Wash Tee", price:3000, img:"https://i.pinimg.com/736x/1d/23/02/1d2302bf1309cb8663bbe92513dc2940.jpg"}

    ],
    Skirts: [
        {name:"Floral Skirt", price:2500, img:"https://i.pinimg.com/736x/69/44/21/69442142cc2c1042e1f36fbb40c5411b.jpg"},
        {name:"Denim Skirt", price:2600, img:"https://i.pinimg.com/1200x/b2/4b/35/b24b3555a63d8e225d935fd241ae26b2.jpg"},
        {name:"Pleated Skirt", price:2700, img:"https://i.pinimg.com/736x/24/76/10/2476108e432b42140f471a916992f90e.jpg"},
        {name:"A-Line Skirt", price:2800, img:"https://i.pinimg.com/736x/43/84/15/438415106f37838d94b73485561989ff.jpg"},
        {name:"A-Line Skirt (Color Option)", price:2800, img:"https://i.pinimg.com/736x/74/0a/b1/740ab14588be85f82615f34c8cc3a7f8.jpg"},
        {name:"Mini Skirt", price:2900, img:"https://i.pinimg.com/1200x/d2/32/f6/d232f632fc8ee3f463c67fab33920f8c.jpg"},
        {name:"Pencil Skirt", price:3000, img:"https://i.pinimg.com/736x/04/0b/24/040b24333a3fd00fef2e97eeebba673f.jpg"},
        {name:"Pencil Skirt (Color Option)", price:3000, img:"https://i.pinimg.com/1200x/01/4d/96/014d964c1801bed88d4ac42d09fd244f.jpg"},
        {name:"Maxi Skirt", price:3100, img:"https://i.pinimg.com/736x/46/0b/d3/460bd31a862f166b43b2b36ab26a4ab9.jpg"},
        {name:"Striped Skirt", price:3200, img:"https://i.pinimg.com/1200x/c4/a8/16/c4a816473c61fc2acc91f2930c9ffa63.jpg"},
        {name:"Denim Mini Skirt", price:3300, img:"https://i.pinimg.com/1200x/4b/b1/a8/4bb1a87de759f628691cf6a7cb0ff431.jpg"},
    ]
};
let cart = [];
let cartCount = 0;
let cartTotal = 0;

const productContainer = document.getElementById('product-container');

function displayProducts() {
    for (const category in products) {
        const catTitle = document.createElement('h2');
        catTitle.textContent = category;
        catTitle.className = 'category-title';
        productContainer.appendChild(catTitle);

        const catDiv = document.createElement('div');
        catDiv.className = 'products';

        products[category].forEach((item, index)=>{
            const card = document.createElement('div');
            card.className = 'product-card';
            card.innerHTML = `
                <img src="${item.img}" alt="${item.name}">
                <h3>${item.name}</h3>
                <p>₹${item.price}</p>
                <button onclick="addToCart('${category}', ${index})">Add to Cart</button>
            `;
            catDiv.appendChild(card);
        });

        productContainer.appendChild(catDiv);
    }
}

function addToCart(category, index) {
    const item = products[category][index];
    cart.push(item);
    cartCount++;
    cartTotal += item.price;
    document.getElementById('cart-count').textContent = cartCount;
    document.getElementById('cart-total').textContent = cartTotal;
    alert(`${item.name} added to cart!`);
}

// CHECKOUT MODAL
const modal = document.getElementById("checkout-modal");
const btn = document.getElementById("checkout-btn");
const span = document.getElementsByClassName("close")[0];
const checkoutTotal = document.getElementById('checkout-total');
const paymentDetailsDiv = document.getElementById("payment-details");

// Show fields based on payment method
document.querySelectorAll('input[name="payment"]').forEach(radio => {
    radio.addEventListener("change", showPaymentFields);
});

function showPaymentFields() {
    const method = document.querySelector('input[name="payment"]:checked').value;

    if (method === "UPI") {
        paymentDetailsDiv.innerHTML = `
            <label>UPI ID:</label><br>
            <input type="text" id="upi-id" placeholder="example@upi"><br><br>
        `;
    } 
    else if (method === "Card") {
        paymentDetailsDiv.innerHTML = `
            <label>Card Number:</label><br>
            <input type="text" id="card-number" placeholder="1234 5678 9012 3456"><br><br>

            <label>Expiry Date:</label><br>
            <input type="text" id="expiry" placeholder="MM/YY"><br><br>

            <label>CVV:</label><br>
            <input type="password" id="cvv" placeholder="123"><br><br>
        `;
    } 
    else if (method === "NetBanking") {
        paymentDetailsDiv.innerHTML = `
            <label>Bank Name:</label><br>
            <input type="text" placeholder="Enter bank name"><br><br>
        `;
    } 
    else {
        paymentDetailsDiv.innerHTML = `<p>No details required for Cash on Delivery.</p>`;
    }
}

// Run once when modal opens
showPaymentFields();

btn.onclick = function() {
    if(cart.length===0){ alert("Cart is empty!"); return;}
    checkoutTotal.textContent = cartTotal;
    modal.style.display = "block";
}

span.onclick = function() { modal.style.display = "none"; }
window.onclick = function(event) { if (event.target == modal) { modal.style.display = "none"; } }

document.getElementById('place-order').onclick = function(){
    const payment = document.querySelector('input[name="payment"]:checked').value;

    // ✅ Validation
    if (payment === "UPI") {
        const upi = document.getElementById("upi-id").value;
        if (!upi) {
            alert("Please enter UPI ID");
            return;
        }
    }

    if (payment === "Card") {
        const cardNumber = document.getElementById("card-number").value;
        const expiry = document.getElementById("expiry").value;
        const cvv = document.getElementById("cvv").value;

        if (!cardNumber || !expiry || !cvv) {
            alert("Please fill all card details");
            return;
        }
    }

    // ✅ Save order info for Thank You page
    localStorage.setItem("orderTotal", cartTotal);
    localStorage.setItem("paymentMethod", payment);

    // ✅ Reset cart
    cart = [];
    cartCount = 0;
    cartTotal = 0;
    document.getElementById('cart-count').textContent = 0;
    document.getElementById('cart-total').textContent = 0;

    // ✅ Redirect to Thank You page
    window.location.href = "thankyou.html";
};
// INIT
displayProducts();