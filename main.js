
const dsdv =[
    {
        id: "cho",
        tendv:"con chó", 
        nguon:"./images/cho/cho1.jpg",
        folder:'./images/cho',
        imgCount: 5,
        mota:"chó là bạn,không phải tôi"
    },
    { 
        id: "voi",
        tendv:"cá voi sát thủ", 
        nguon:"./images/voi/voi1.jpg",
        folder:'./images/voi',
        imgCount: 5,
        mota:"giống cá heo nhưng màu đen"
    },
    { 
        id: "qua",
        tendv:"quạ", 
        nguon:"./images/qua/qua1.jpg",
        folder:'./images/qua',
        imgCount: 5,
        mota:"thịt ăn cũng ngon"
    },
        {
        
        id: "chim",
        tendv:"Razorbill", 
        nguon:"./images/chim/chim3.jpg",
        folder:'./images/chim',
        imgCount: 5,
        mota:"aura framing"
    }
];
const dulich = document.getElementById("flowerList");
dsdv.forEach(ten => {
 const the = document.createElement("div");
 the.classList.add("div1");
 the.innerHTML=`
 <img src = "${ten.nguon}" alt="${ten.tendv}">
 <div class="abc">${ten.tendv}</div>
 
 `;
 the.addEventListener("click", () =>{
    localStorage.setItem("dulieutrangchu", JSON.stringify(ten)); 
    window.location.href = "chitiet.html"
})

 dulich.appendChild(the);
});

