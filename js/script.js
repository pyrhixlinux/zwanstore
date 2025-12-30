// STEP 2: STOK PER KATEGORI
const categoryStock = {
  sandal: 10,
  sepatu: 10,
  jam: 10
};

const filterBtns=document.querySelectorAll(".btn-filter");
const cards=document.querySelectorAll(".card");

filterBtns.forEach(btn=>{
  btn.onclick=()=>{
    filterBtns.forEach(b=>b.classList.remove("active"));
    btn.classList.add("active");
    const f=btn.dataset.filter;

    cards.forEach(c=>{
      c.classList.remove("show");
      setTimeout(()=>{
        c.style.display=(f==="all"||c.classList.contains(f))?"block":"none";
        if(c.style.display==="block") c.classList.add("show");
      },150);
    });
  };
});

/* SCROLL REVEAL */
const io=new IntersectionObserver(entries=>{
  entries.forEach(e=>{
    if(e.isIntersecting) e.target.classList.add("show");
  });
},{threshold:.2});
document.querySelectorAll(".reveal").forEach(el=>io.observe(el));

/* MODAL */
const overlay=document.querySelector(".modal-overlay");
const modal=document.querySelector(".modal");

document.querySelectorAll(".card").forEach(card=>{
  card.onclick=e=>{
    if(e.target.classList.contains("btn-buy")) return;
    document.getElementById("modalTitle").innerText=card.dataset.name;
    
    document.getElementById("modalImage").innerText =
  card.querySelector(".img-placeholder").innerText;

    document.getElementById("mSize").innerText=card.dataset.size;
    document.getElementById("mColor").innerText=card.dataset.color;
    if (card.classList.contains("sandal")) {
  document.getElementById("mStock").innerText = categoryStock.sandal;
} else if (card.classList.contains("sepatu")) {
  document.getElementById("mStock").innerText = categoryStock.sepatu;
} else if (card.classList.contains("jam")) {
  document.getElementById("mStock").innerText = categoryStock.jam;
}

    document.getElementById("mNote").innerText=card.dataset.note;
    modalBuy.onclick=()=>buyWA(card.dataset.name);
    overlay.style.display="flex";
    setTimeout(()=>modal.classList.add("show"),10);
  };
});

document.querySelector(".btn-close").onclick=()=>{
  modal.classList.remove("show");
  setTimeout(()=>overlay.style.display="none",200);
};

function buyWA(p){
  window.open(`https://wa.me/6285710614295?text=Halo%20ZwanStore,%20saya%20mau%20beli%20${p}`);
}
