// Edit product names, categories, units and sample prices here.
    const products = [
      {id:1,name:"Rice",category:"Foodstuffs",unit:"1 kg pack",price:4500,image:"images/rice.jpg"},
      {id:2,name:"Maize flour",category:"Foodstuffs",unit:"2 kg pack",price:5000,image:"images/Maize flour.jpg"},
      {id:3,name:"Beans",category:"Foodstuffs",unit:"1 kg",price:4000,image:"images/beans.jpg"},
      {id:4,name:"Sugar",category:"Cooking essentials",unit:"1 kg pack",price:5000,image:"images/sugar.jpg"},
      {id:5,name:"Cooking oil",category:"Cooking essentials",unit:"1 litre",price:7500,image:"images/oil.jpg"},
      {id:6,name:"Salt",category:"Cooking essentials",unit:"1 kg pack",price:2000,image:"images/salt.jpg"},
      {id:7,name:"Tea leaves",category:"Drinks",unit:"250 g pack",price:4500,image:"images/tealeaves.jpg"},
      {id:8,name:"Juice",category:"Drinks",unit:"1 litre",price:6000,image:"images/juice.jpg"},
      {id:9,name:"Laundry soap",category:"Household",unit:"1 bar",price:2500,image:"images/soap.jpg"},
      {id:10,name:"Washing powder",category:"Household",unit:"1 kg pack",price:6500,image:"images/washing powder.jpg"},
      {id:11,name:"Toilet tissue",category:"Household",unit:"1 pack",price:5000,image:"images/tp.jpg"},
      {id:12,name:"Spaghetti",category:"Foodstuffs",unit:"500 g pack",price:3500,image:"images/pasta.jpg"}
    ];
    const cart = {};
    const money = value => "UGX " + value.toLocaleString("en-UG");
    function renderProducts() {
      const term = document.getElementById("searchInput").value.toLowerCase().trim();
      const category = document.getElementById("categorySelect").value;
      const shown = products.filter(p => (category === "All" || p.category === category) && (p.name.toLowerCase().includes(term) || p.category.toLowerCase().includes(term)));
      const grid = document.getElementById("productGrid");
      if (!shown.length) { grid.innerHTML = '<div class="empty">No products found. Try another search.</div>'; return; }
      grid.innerHTML = shown.map(p => `<article class="product"><div class="product-visual"> <img src="${p.image}" alt="${p.name}"></div><div class="product-info"><span class="tag">${p.category}</span><h3>${p.name}</h3><div class="unit">${p.unit}</div><div class="product-bottom"><span class="price">${money(p.price)}</span><button class="add" onclick="addToCart(${p.id})">+ Add</button></div></div></article>`).join("");
    }
    function addToCart(id) { cart[id] = (cart[id] || 0) + 1; updateCart(); }
    function changeQty(id, amount) { cart[id] = (cart[id] || 0) + amount; if (cart[id] <= 0) delete cart[id]; updateCart(); }
    function updateCart() {
      const entries = Object.entries(cart);
      const count = entries.reduce((sum, [,qty]) => sum + qty, 0);
      const total = entries.reduce((sum, [id,qty]) => sum + products.find(p => p.id === Number(id)).price * qty, 0);
      document.getElementById("cartCount").textContent = count;
      document.getElementById("cartTotal").textContent = money(total);
      document.getElementById("checkoutBtn").disabled = count === 0;
      document.getElementById("cartItems").innerHTML = count ? entries.map(([id,qty]) => {
        const p = products.find(item => item.id === Number(id));
        return `<img class="cart-product-image src="${p.image}" alt="${p.name}"><span><strong>${p.name}</strong><small>${money(p.price)} each</small><span class="qty"><button onclick="changeQty(${p.id},-1)">−</button>${qty}<button onclick="changeQty(${p.id},1)">+</button></span></span><strong>${money(p.price*qty)}</strong></div>`;
      }).join("") : '<div class="empty">Your cart is empty.<br>Add a few products to get started.</div>';
    }
    function toggleCart(open) { document.getElementById("cartOverlay").classList.toggle("open", open); }
    function checkout() {
      const lines = Object.entries(cart).map(([id,qty]) => { const p = products.find(item => item.id === Number(id)); return `${p.name} (${p.unit}) x ${qty} = ${money(p.price*qty)}`; });
      const total = Object.entries(cart).reduce((sum,[id,qty]) => sum + products.find(p=>p.id===Number(id)).price*qty,0);
      const message = `Hello WABUYINZA SHOPPERS, I would like to enquire about this order:\n\n${lines.join("\n")}\n\nEstimated total: ${money(total)}\nPlease confirm availability and payment/delivery details.`;
      
      const shopWhatsAppNumber = "+256708717840";
      if (shopWhatsAppNumber) window.open(`https://wa.me/${shopWhatsAppNumber}?text=${encodeURIComponent(message)}`, "_blank");
      else {
        const blob = new Blob([message], {type:"text/plain"});
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a"); a.href = url; a.download = "wabuyinza-order.txt"; a.click();
        URL.revokeObjectURL(url);
        alert("Order summary downloaded. Add the shop's WhatsApp number in the code to enable direct WhatsApp ordering.");
      }
    }
    function sendEnquiry(event) {
      event.preventDefault();
      const name = document.getElementById("customerName").value.trim();
      const contact = document.getElementById("customerContact").value.trim();
      const message = document.getElementById("customerMessage").value.trim();
     
      const shopEmail = "victorpatrick227@gmail.com";
      if (!shopEmail) { alert(`Enquiry details ready:\nName: ${name}\nContact: ${contact}\nMessage: ${message}\n\nAdd the shop's email address in the code to send enquiries directly.`); return; }
      window.location.href = `mailto:${shopEmail}?subject=${encodeURIComponent("Shop enquiry from "+name)}&body=${encodeURIComponent("Name: "+name+"\nContact: "+contact+"\n\n"+message)}`;
    }
    document.getElementById("year").textContent = new Date().getFullYear();
    renderProducts(); updateCart();
