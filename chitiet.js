const gohome=document.getElementById("backhome");
gohome.addEventListener("click",()=>{
    window.location.href="index.html";
})
const dulieunhanduoc = JSON.parse(localStorage.getItem("dulieutrangchu"));
function hienthidschitiet(data) {


const detailcontainer = document.getElementById("noidung");

detailcontainer.innerHTML = `
<h1>${data.tendv}</h1>
        <img src="${data.nguon}" alt="${data.tendv}" style="width: 100%; max-width: 500px;">
        <p>${data.mota}</p>
        <h2>Thư viện hình ảnh</h2>
        <div id="image-gallery" style="display: flex; gap: 10px; flex-wrap: wrap;"></div>
`;
 loadGallery(data);
}
function loadGallery (data) {
    // xóa nội dung cũ của gallery
    const galleryContainer = document.getElementById("image-gallery");

    // Duyệt qua số lượng ảnh của hoa và tạo thẻ <img> cho từng ảnh
   
    for (let i = 1; i <= data.imgCount; i++) {
        const img = document.createElement("img");
        img.src = `${data.folder}/${data.id}${i}.jpg`;
        img.alt = `${data.tendv} ${i}`;
        galleryContainer.appendChild(img);  
    }
}
    window.addEventListener('DOMContentLoaded', () => {
    hienthidschitiet(dulieunhanduoc);
    });


