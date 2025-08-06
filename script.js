document.addEventListener("DOMContentLoaded", () => {
  const cards = document.querySelectorAll(".grid > div");
  const btnBranding = document.getElementById("btnBranding");
  const btnAll = document.getElementById("btnAll");
  const btnGraphic = document.getElementById("btnGraphic");
  const btnWeb = document.getElementById("btnWeb");

  function showImages(limit) {
    cards.forEach((card, index) => {
      if (index < limit) {
        card.style.display = "block";
      } else {
        card.style.display = "none";
      }
    });
  }

  btnBranding.addEventListener("click", () => {
    showImages(5); 
  });

  btnAll.addEventListener("click", () => {
    showImages(cards.length);
  });

  btnGraphic.addEventListener("click", () => {
    showImages(4);
  });

  btnWeb.addEventListener("click", () => {
    showImages(6);
  });

  showImages(cards.length);
  
});
const LightBox = document.getElementById("LightBox")
const LightBoxImg = document.getElementById("LightBoxImg")
const left = document.getElementById("left")
const right = document.getElementById("right")
const xmark = document.getElementById("xmark")
const imgList = Array.from(document.querySelectorAll(".gallery .inner img"))
let index;

xmark.addEventListener("click", ()=>{
    LightBox.classList.add("d-none")
})
LightBox.addEventListener("click",()=>{
    LightBox.classList.replace("d-flex","d-none")
})
LightBoxImg.addEventListener("click",(e)=>{
    e.stopPropagation()
})

// فتح الصورة
imgList.forEach((img, i) => {
    img.addEventListener("click", (e) => {
        index = i
        let src = img.getAttribute('src') 
        LightBox.classList.replace("d-none", "d-flex")
        LightBoxImg.style.backgroundImage = `url(${src})`
    })
})

// زر اليسار
left.addEventListener("click" , ()=>{
    index = (index - 1 + imgList.length) % imgList.length
    LightBoxImg.style.backgroundImage = `url(${imgList[index].getAttribute('src')})`
})

// زر اليمين
right.addEventListener("click" , ()=>{
    index = (index + 1) % imgList.length
    LightBoxImg.style.backgroundImage = `url(${imgList[index].getAttribute('src')})`
})

    document.addEventListener("DOMContentLoaded", () => {
        const container = document.getElementById("meal-container");

        // جلب البيانات من API
        fetch("https://www.themealdb.com/api/json/v1/1/categories.php")
            .then(response => response.json())
            .then(data => {
                const categories = data.categories;

                categories.forEach(category => {
                    // إنشاء الكارت
                    const card = document.createElement("div");
                    card.className = "max-w-sm bg-white border border-gray-200 rounded-lg shadow-sm dark:bg-gray-800 dark:border-gray-700";

                    card.innerHTML = `
                        <a href="#">
                            <img class="rounded-t-lg w-full h-48 object-cover" src="${category.strCategoryThumb}" alt="${category.strCategory}" />
                        </a>
                        <div class="p-5">
                            <a href="#">
                                <h5 class="mb-2 text-2xl font-bold tracking-tight text-gray-900 dark:text-white">${category.strCategory}</h5>
                            </a>
                            <p class="mb-3 font-normal text-gray-700 dark:text-gray-400">${category.strCategoryDescription.substring(0, 100)}...</p>
                            <a href="#" class="inline-flex items-center px-3 py-2 text-sm font-medium text-center text-white bg-blue-700 rounded-lg hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800">
                                Read more
                                <svg class="rtl:rotate-180 w-3.5 h-3.5 ms-2" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 14 10">
                                    <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M1 5h12m0 0L9 1m4 4L9 9"/>
                                </svg>
                            </a>
                        </div>
                    `;

                    // إضافته داخل الكونتينر
                    container.appendChild(card);
                });
            })
            .catch(error => console.error("Error fetching data:", error));
    });
