/* ===== STOREFRONT PHOTO ===== */
const STOREFRONT="https://cdn.phototourl.com/anon/2026-11-29-30005947-d577-413a-993f-13ec1d256ba7.jpg";
if(STOREFRONT){document.documentElement.style.setProperty("--store",`url("${STOREFRONT}")`);document.getElementById("storefrontImg").src=STOREFRONT;}

/* ===== MENU DATA — edit dishes here ===== */
/* EASY MENU EDITING
   Add dishes inside any category's "items" array, e.g.:
   { name:"Exact Dish Name", desc:"Description & ingredients", veg:true,
     price:"₹000", sizes:[{label:"Regular",price:"₹000"},{label:"Medium",price:"₹000"},{label:"Large",price:"₹000"}],
     addons:["Extra cheese +₹00"], img:"https://..." }
   Copy names, prices, sizes and add-ons ONLY from the original CIAO CAFÉ menu photographs. */
const IMG = {
  logo:"https://cdn.phototourl.com/anon/2026-11-29-0da97c00-5eca-4b79-a6e8-a0d1269e19ae.jpg",
  momos:"https://cdn.phototourl.com/anon/2026-11-29-404fa987-2d96-49e9-9023-c0481085fc52.jpg",
  pizza:"https://cdn.phototourl.com/anon/2026-11-29-e18eff48-f2de-44a0-bd3a-25b5cf76d4f4.jpg",
  dessert:"https://cdn.phototourl.com/anon/2026-11-29-0149225d-3856-49c6-938a-3c091961a124.jpg",
  burger:"https://cdn.phototourl.com/anon/2026-11-29-4dfaca9a-a584-4ce8-88d3-213a417ca330.jpg",
  garlic:"https://cdn.phototourl.com/anon/2026-11-29-b2b4f0f0-622e-43f3-8ca0-8469efcb6954.jpg",
  pasta:"https://cdn.phototourl.com/anon/2026-11-29-21f3cba9-7a82-4d1b-b8d6-a63067dc716b.jpg",
  salad:"https://cdn.phototourl.com/anon/2026-11-29-0f96ff1c-9a10-45cf-92ea-875c950104f8.jpg",
  chilli:"https://cdn.phototourl.com/anon/2026-11-29-c1d4f370-a58c-453f-a25e-beb252954e9d.jpg",
  wrap:"https://cdn.phototourl.com/anon/2026-11-29-85fa53a3-423f-4c24-81f5-81c54d6ca638.jpg",
  shakes:"https://cdn.phototourl.com/anon/2026-11-29-cbbfef70-362c-4552-95cf-e5426d25fb5c.jpg",
  coolers:"https://cdn.phototourl.com/anon/2026-11-29-ce8fed13-1f4f-4c48-86d3-9be9f560d22a.jpg"
};
/* Helpers: V = veg (green dot), N = non-veg (red dot). Usage: V("Dish name","₹000") */
const V=(name,price,x={})=>({name,price,veg:true,...x});
const N=(name,price,x={})=>({name,price,veg:false,...x});

const MENU = [
  {cat:"Burgers",img:IMG.burger,items:[
    V("Aloo Bechara","₹60"),
    V("Veggies Crunch","₹80"),
    V("Crunchy Paneer","₹100"),
    N("Cheesy Chicken","₹100"),
    N("Chicken Double Crunch","₹150"),
    N("Zinger","₹160")
  ]},
  {cat:"Pizzas",img:IMG.pizza,items:[]},
  {cat:"Pasta",img:IMG.pasta,items:[
    V("White Sauce Penne","₹180"),
    V("Red Sauce Penne","₹170"),
    V("Pink Sauce Penne","₹200"),
    V("Cheesy Nachos Corn","₹220"),
    V("Tandoori Makhni","₹230"),
    N("Chef Spl. Butter Chicken Pasta","₹300",{addons:["Add on Chicken @₹50"]})
  ]},
  {cat:"Sandwiches",img:"https://cdn.phototourl.com/anon/2026-11-29-4f2b3ecd-1acf-4373-b7d6-40a1999f73e4.jpg",items:[
    V("Veggies & Paneer","₹140"),
    V("Chilli Paneer Grilled","₹160"),
    V("Bro Mush","₹160"),
    N("Loaded Kebabwich","₹160"),
    N("Messy Chicken","₹180"),
    N("Chilli Chicken Melt","₹200")
  ]},
  {cat:"Garlic Breads",img:IMG.garlic,items:[
    V("Garlic Bread Stick","₹100"),
    V("Cheesy Loaded","₹130"),
    V("Corn stuffed Garlic Bread","₹150"),
    V("Cheesy Peppy Tomato","₹150"),
    V("Cheesy Veggies Stuffed","₹170"),
    V("Veg. Taco Fusion Style","₹220"),
    N("Chicken Pepperoni Stuffed","₹200"),
    N("Chicken Taco Fusion Style","₹250"),
    N("Cheese BBQ Chicken Tikka","₹230")
  ]},
  {cat:"Momos",img:IMG.momos,items:[]},
  {cat:"Wraps",img:IMG.wrap,items:[
    V("Veggie Wrap","₹160"),
    V("Paneer Wrap","₹180"),
    N("Chicken Breast Wrap","₹200"),
    N("Peri Peri Chicken","₹220")
  ]},
  {cat:"Chinese & Snacks",img:IMG.chilli,items:[
    V("French Fries","₹100"),
    V("Peri Peri Fries","₹170"),
    V("Peri Peri Cheesy Fries","₹200"),
    V("Chilli Potato","₹160"),
    V("Chilli Paneer","₹300"),
    V("Vegetables Spring Rolls","₹150"),
    V("Cheesy Spring Rolls","₹200"),
    V("Baked Nachos","₹200"),
    V("Baked Cheesy Fries","₹240"),
    N("Chilli Chicken","₹300"),
    N("Chicken Nuggets","₹200"),
    N("KFC Style Chicken Strips","₹230"),
    N("Chicken Creamy Lollipop","₹280"),
    N("Chef Spl. Butter Kebab","₹300"),
    N("Chef Spl. Chilli Kebab","₹300"),
    N("Drums of Heaven","₹350")
  ]},
  {cat:"Healthy Bowls",img:IMG.salad,items:[
    V("Chia Seed Pudding","₹150"),
    V("Honey Banana Smoothie","₹150"),
    V("Sauteed Veggies & Paneer Salad","₹220"),
    V("Veg subway","₹150"),
    N("Non Veg subway (In Multigrain bread)","₹200"),
    N("Chicken Breast & Veggies Salad","₹250")
  ]},
  {cat:"Desserts",img:IMG.dessert,items:[
    V("Sizzling Brownie with Vanilla Ice Cream","₹150"),
    V("Chocolava Cake","₹90"),
    V("Blueberry Muffin","₹90"),
    V("Chocochip Muffin","₹90")
  ]},
  {cat:"Shakes",img:IMG.shakes,items:[
    V("Iced Latte","₹130"),
    V("Basic Cold Coffee","₹130"),
    V("Cold Coffee (Hazelnut)","₹150"),
    V("Cold Black Forest","₹170"),
    V("Oreo Shake","₹150"),
    V("Tiramisu Oreo","₹150"),
    V("Berry Blast","₹150"),
    V("Caramel Brownie","₹150"),
    V("Kit Kat Shake","₹150"),
    V("Hide N Seek Shake","₹150")
  ]},
  {cat:"Coolers",img:IMG.coolers,items:[
    V("Fruit Bhasad","₹150"),
    V("Fresh Lemon Ice Tea","₹120"),
    V("Peach Ice Tea","₹120"),
    V("Virgin Mojito","₹150"),
    V("Minti Jamun","₹150"),
    V("Watermelon Crusher","₹150"),
    V("Green Apple Soda","₹150"),
    V("Blueberry Pineapple Mojito","₹150"),
    V("Strawberry Soda Fizzy","₹150"),
    V("Blue Litchi Fizzy","₹150"),
    V("Grenadine","₹150")
  ]}
] /* H = group heading (+ optional note), Z = item with Regular/Medium/Large sizes */
const H=(heading,note="")=>({heading,note});
const Z=(veg,name,r,m,l,desc="")=>({name,veg,desc,sizes:[{label:"Regular",price:"₹"+r},{label:"Medium",price:"₹"+m},{label:"Large",price:"₹"+l}]});;;

/* ===== SITE SCRIPT ===== */
const WA="919711522972";
const wa=t=>`https://wa.me/${WA}?text=${encodeURIComponent(t)}`;
document.querySelectorAll("[data-wa]").forEach(a=>a.href=wa(a.dataset.wa));
const side=document.querySelector(".side");
document.querySelector(".burger").onclick=()=>side.classList.toggle("open");
side.querySelectorAll("nav a").forEach(a=>a.addEventListener("click",()=>side.classList.remove("open")));
let q="";
const grid=document.getElementById("menuGrid"),dlg=document.getElementById("sheet"),sb=document.getElementById("sheetBody");
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const match=(i,m)=>(i.name+" "+(i.desc||"")).toLowerCase().includes(q);
function tiles(){
  const list=MENU.map((m,k)=>({m,k})).filter(({m})=>!q||m.cat.toLowerCase().includes(q)||m.items.some(i=>match(i,m)));
  grid.innerHTML=list.map(({m,k})=>`<button class="tile" data-k="${k}" aria-label="Open ${esc(m.cat)} menu">${m.img?`<img loading="lazy" src="${m.img}" alt="${esc(m.cat)} at CIAO CAFÉ, Malviya Nagar">`:`<span class="ph"></span>`}<span class="lbl"><b>${esc(m.cat)}</b><small>${m.items.length?m.items.length+" dishes":"View menu"}</small></span></button>`).join("")||"<p>No dishes found. Try another search.</p>";
  grid.querySelectorAll(".tile").forEach(t=>t.onclick=()=>openSheet(+t.dataset.k));
}
function row(i){
  const sz=i.sizes?.length?i.sizes.map(s=>`<span>${esc(s.label)} <b>${esc(s.price)}</b></span>`).join(""):`<span><b>${esc(i.price||"Price pending")}</b></span>`;
  const ad=i.addons?.length?`<p class="ad">Add-ons: ${i.addons.map(esc).join(", ")}</p>`:"";
  return `<li class="dish">${i.img?`<img loading="lazy" src="${i.img}" alt="${esc(i.name)}">`:""}<div><h4><i class="dot ${i.veg?"veg":"nonveg"}"></i>${esc(i.name)}</h4><p>${esc(i.desc||"")}</p><div class="pr">${sz}</div>${ad}</div><a class="btn" target="_blank" rel="noopener" href="${wa("Hello CIAO CAFÉ, I would like to order: "+i.name+".")}">ORDER</a></li>`;
}
function openSheet(k){
  const m=MENU[k],items=q?m.items.filter(i=>match(i,m)):m.items;
  sb.innerHTML=`<h3>${esc(m.cat)}</h3>`+(items.length?`<ul>${items.map(row).join("")}</ul>`:`<p>The full ${esc(m.cat)} list and prices are being added. <span class="pend">Dishes &amp; prices pending.</span></p><a class="btn" target="_blank" rel="noopener" href="${wa("Hello CIAO CAFÉ, please share your "+m.cat+" menu and prices.")}">ASK ON WHATSAPP</a>`);
  dlg.showModal();sb.scrollTop=0;
}
document.getElementById("closeSheet").onclick=()=>dlg.close();
dlg.addEventListener("click",e=>{if(e.target===dlg)dlg.close()});
document.getElementById("search").oninput=e=>{q=e.target.value.toLowerCase();tiles()};
tiles();
document.getElementById("enq").onsubmit=e=>{e.preventDefault();const f=new FormData(e.target);
window.open(wa(`Hello CIAO CAFÉ,\nName: ${f.get("n")}\nPhone: ${f.get("p")}\nEnquiry type: ${f.get("t")}\n${f.get("m")}`),"_blank")};
const links=[...document.querySelectorAll(".side nav a[href^='#']")];
addEventListener("scroll",()=>{let cur="";document.querySelectorAll("main>section[id]").forEach(s=>{if(scrollY>=s.offsetTop-140)cur=s.id});links.forEach(a=>a.classList.toggle("on",a.getAttribute("href")==="#"+cur))});
/* ===== PIZZA TABLE (paste at very bottom, changes only Pizzas) ===== */
(function(){
  const pz=MENU.find(m=>m.cat==="Pizzas");
  const P=(veg,name,r,m,l,desc="")=>({name,veg,desc,sizes:[{price:"₹"+r},{price:"₹"+m},{price:"₹"+l}]});
  pz.items=[
    P(true,"Margherita",150,300,370),
    P(true,"Golden Corn",150,300,370),
    P(true,"Street Veg [Onion & Capsicum]",150,300,370),
    P(true,"Deluxe Veggies",170,350,450,"Onion + capsicum + corn + paneer + tomato + olives + Jalapeno"),
    P(true,"Ciao Special (Farm house)",200,350,450,"Onion + capsicum + tomato + olives + corn jalapeno, red paprika + extra cheese"),
    P(true,"Chargril Veg",200,350,450,"Bell peppers, baby corn, mushroom, pineapple/broccoli"),
    P(true,"Tandoori Paneer Tikka",200,400,550,"Onion + capsicum + tomato + olives + corn jalapeno red paprika + extra cheese"),
    P(false,"Kebab Loaded",200,400,490,"Mutton kebab, chicken kebab, onion, capsicum, tomato"),
    P(false,"Chicken Loaded",200,400,550,"Chicken, onion, capsicum, tomato, olive"),
    P(false,"Chargrill Chicken",230,430,570,"Variety of chicken baby corn, bell peppers, red paprika"),
    P(false,"Butter Chicken (Ciao Spl.)",250,450,600)
  ];
  const upgrade=[["Extra Cheese","₹30","₹50","₹100"],["Thin Crust","₹30","₹70","₹100"],["Cheese Burst","₹50","₹100","₹150"]];
  const oldOpen=openSheet;
  openSheet=function(k){
    if(MENU[k].cat!=="Pizzas")return oldOpen(k);
    const rows=pz.items.map(i=>`<tr><td class="nm"><h4><i class="dot ${i.veg?"veg":"nonveg"}"></i>${esc(i.name)}</h4>${i.desc?`<small>${esc(i.desc)}</small>`:""}</td>${i.sizes.map(s=>`<td>${s.price}</td>`).join("")}<td><a class="btn" target="_blank" rel="noopener" href="${wa("Hello CIAO CAFÉ, I would like to order: "+i.name+".")}">ORDER</a></td></tr>`).join("");
    const up=upgrade.map(r=>`<tr><th>${r[0]}</th><td>${r[1]}</td><td>${r[2]}</td><td>${r[3]}</td></tr>`).join("");
    sb.innerHTML=`<h3>Pizzas</h3><div class="pzwrap"><table class="pz"><thead><tr><th>Pizza</th><th>Reg.</th><th>Med.</th><th>Large</th><th></th></tr></thead><tbody>${rows}</tbody></table></div><div class="upg"><h4>Upgrade Pizza With</h4><table><tr><th></th><th>Reg.</th><th>Med.</th><th>Large</th></tr>${up}</table></div>`;
    dlg.showModal();sb.scrollTop=0;
  };
  tiles();
})();
/* ===== MOMOS ===== */
(function(){
  const mo=MENU.find(m=>m.cat==="Momos");
  const groups=[
    {title:"Steamed Momos",note:"Add On (fried) @ ₹15",items:[
      [true,"Momos Steamed Veg","₹110"],
      [true,"Steamed Paneer","₹130"],
      [false,"Steamed Chicken","₹140"]]},
    {title:"Pan Tossed Momos",note:"Add On Baked Cheese @ ₹60",items:[
      [true,"Pan Tossed Veg Momo","₹180"],
      [true,"Pan Tossed Paneer Momo","₹200"],
      [false,"Pan Tossed Chicken Momo","₹200"]]},
    {title:"Fried Butter Gravy Momos",note:"",items:[
      [true,"Veg Gravy Momo","₹150"],
      [true,"Paneer Gravy Momo","₹180"],
      [false,"Chicken Gravy Momo","₹180"]]}
  ];
  mo.items=groups.flatMap(g=>g.items.map(i=>({name:i[1],veg:i[0],price:i[2]})));
  const prevOpen=openSheet;
  openSheet=function(k){
    if(MENU[k].cat!=="Momos")return prevOpen(k);
    const html=groups.map(g=>`<div class="mm"><div class="mmh"><h5>${esc(g.title)}</h5>${g.note?`<p>${esc(g.note)}</p>`:""}</div>${g.items.map(i=>`<div class="mmr"><span class="mmn"><i class="dot ${i[0]?"veg":"nonveg"}"></i>${esc(i[1])}</span><b>${esc(i[2])}</b><a class="btn" target="_blank" rel="noopener" href="${wa("Hello CIAO CAFÉ, I would like to order: "+i[1]+".")}">ORDER</a></div>`).join("")}</div>`).join("");
    sb.innerHTML=`<h3>Momos</h3>${html}`;
    dlg.showModal();sb.scrollTop=0;
  };
  tiles();
})();
/* ===== WALL OF LOVE – GOOGLE REVIEWS ===== */
(function(){
  const RATING = null;   // your Google rating, e.g. 4.8 (leave null until you have it)
  const COUNT  = null;   // number of Google reviews, e.g. 120
  const WRITE_REVIEW_URL = ""; // optional direct Google "write a review" link

  const REVIEWS = [
    {name:"karan sapra", stars:5, when:"3 days ago", text:"Must try. Decent taste especially chicken momos."},
    {name:"Preet Sohi", stars:5, when:"2 weeks ago", text:"Amazing food and excellent home delivery! ❤️ Everything arrived fresh, hot and perfectly packed. The pizza, chilli potatoes and garlic bread were absolutely delicious. Great taste, great packaging and on-time delivery. Truly a wonderful experience. Keep up the amazing work! Highly recommended! ❤️"},
    {name:"Dev Khilwani", stars:5, when:"a month ago", text:"Good food"},
    {name:"Vaibhav Thakur 2463", stars:5, when:"3 months ago", text:"Quality of the food was great 💯 must try spot"},
    {name:"Hardik Sachdeva", stars:5, when:"3 months ago", text:"One of the best food outlets and services ..kind and welcoming owners 😃loved the taste must try"},
    {name:"Yash Narula", stars:5, when:"3 months ago", text:"Amazing food and taste. Best in Malviya nagar, must to visit the Ciao and get completed their Ciao for eating delicious food."}
  ];

  const LINK = WRITE_REVIEW_URL || "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent("CIAO CAFE L-60 Malviya Nagar New Delhi 110017");
  const stars = n => "★".repeat(Math.round(n)) + "☆".repeat(5 - Math.round(n));
  const bar = RATING ? `<span class="wl-st" aria-label="${RATING} out of 5">${stars(RATING)}</span><span>${RATING} rating${COUNT ? " of " + COUNT + " reviews" : ""}</span>` : "";
  const summary = RATING ? `<div class="wl-card wl-sum"><h3>Customer love</h3><div class="wl-big">${RATING}</div><span class="wl-st">${stars(RATING)}</span><small>${COUNT ? "based on " + COUNT + " Google reviews" : "Google rating"}</small></div>` : "";
  const cards = REVIEWS.map(r => `<article class="wl-card"><span class="wl-av">${esc(r.name.trim().charAt(0).toUpperCase())}</span><b>${esc(r.name)}</b><small>${esc(r.when||"")}</small><span class="wl-st" aria-label="${r.stars} out of 5">${stars(r.stars)}</span><p class="wl-tx">${esc(r.text)}</p>${r.text.length>130?`<button class="wl-more" type="button">See more</button>`:""}<span class="wl-g" title="Google review">G</span></article>`).join("");

  const sec = document.createElement("section");
  sec.className = "alt";
  sec.id = "reviews";
  sec.innerHTML = `<div class="wrap"><h2>Wall of Love 💗</h2><div class="wl-top"><div><b>Latest reviews from our customers</b><div class="wl-bar">${bar}</div></div><a class="btn" href="${LINK}" target="_blank" rel="noopener">LEAVE US A REVIEW</a></div><div class="wl-grid">${summary}${cards}</div></div>`;
  sec.addEventListener("click", e => {
    if (e.target.classList.contains("wl-more")) {
      const p = e.target.previousElementSibling;
      p.classList.toggle("open");
      e.target.textContent = p.classList.contains("open") ? "See less" : "See more";
    }
  });
  document.getElementById("contact").before(sec);
})();
/* ===== MY PHOTOS ===== */
(function(){
  const PHOTOS={
    "0da97c00":"Ciao Logo.jpg",
    "30005947":"Store Front.jpg",
    "e18eff48":"Pizza.jpg",
    "c1d4f370":"Chef's Special.jpg",
    "4dfaca9a":"Burger.jpg",
    "404fa987":"Momos.jpg",
    "21f3cba9":"Pasta.jpg",
    "0149225d":"Dessert.jpg",
    "b2b4f0f0":"Garlic Bread.jpg",
    "85fa53a3":"Wrap.jpg",
    "cbbfef70":"Shakes.jpg",
    "ce8fed13":"Coolers.jpg",
    "0f96ff1c":"Salad.jpg",
    "4f2b3ecd":"Sandwiches.jpg"
  };
  Object.entries(PHOTOS).forEach(([id,file])=>{
    const test=new Image();
    test.onload=()=>{
      MENU.forEach(m=>{if(m.img.includes(id))m.img=file;});
      tiles();
      document.querySelectorAll(`img[src*="${id}"]`).forEach(i=>i.src=file);
      if(id==="30005947")document.documentElement.style.setProperty("--store",`url("${test.src}")`);
    };
    test.src=file;
  });
})();
/* ===== DEVELOPER CREDIT ===== */
(function(){
  const f=document.querySelector("footer");
  if(!f)return;
  const c=document.createElement("p");
  c.className="dev-credit";
  c.textContent="Developed by Vaishnavi Verma";
  f.appendChild(c);
})();
