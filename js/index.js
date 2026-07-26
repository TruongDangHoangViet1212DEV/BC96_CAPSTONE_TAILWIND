// ================= BACK TO TOP =================

const btn = document.getElementById("topBtn");


if(btn){

    window.addEventListener("scroll",()=>{

        if(window.scrollY > 400){

            btn.classList.remove("hidden");

        }else{

            btn.classList.add("hidden");

        }

    });


    btn.addEventListener("click",()=>{

        window.scrollTo({

            top:0,

            behavior:"smooth"

        });

    });

}



// ================= DARK MODE =================

const themeBtn = document.getElementById("themeBtn");


if(themeBtn){

    themeBtn.onclick = function(){

        document.documentElement.classList.toggle("dark");


        if(
            document.documentElement.classList.contains("dark")
        ){

            themeBtn.innerHTML="☀️";

        }else{

            themeBtn.innerHTML="🌙";

        }


        // cập nhật màu dot slider
        if(typeof showSlide === "function"){

            showSlide(currentSlide);

        }

    };

}



// ================= TABS =================

const tabBtns = document.querySelectorAll(".tabBtn");

const tabContents = document.querySelectorAll(".tabContent");



tabBtns.forEach((btn)=>{


    btn.addEventListener("click",()=>{


        // Ẩn tất cả content

        tabContents.forEach((content)=>{

            content.classList.add("hidden");

        });



        // reset tab

        tabBtns.forEach((item)=>{

            item.classList.remove(
                "border-blue-600"
            );


            item.classList.add(
                "border-transparent"
            );

        });



        // lấy id

        const tabId = btn.dataset.tab;



        const content =
        document.getElementById(
            "content"+tabId
        );


        if(content){

            content.classList.remove(
                "hidden"
            );

        }



        // active

        btn.classList.remove(
            "border-transparent"
        );


        btn.classList.add(
            "border-blue-600"
        );


    });


});




// ================= FAQ ACCORDION =================


const faqBtns =
document.querySelectorAll(".faq-btn");



faqBtns.forEach((btn)=>{


    btn.addEventListener("click",()=>{


        const item =
        btn.parentElement;


        const content =
        item.querySelector(
            ".faq-content"
        );


        const icon =
        item.querySelector(
            ".faq-icon"
        );



        // đóng FAQ khác

        document
        .querySelectorAll(".faq-item")
        .forEach((faq)=>{


            if(faq !== item){


                faq
                .querySelector(".faq-content")
                ?.classList.add(
                    "hidden"
                );


                const otherIcon =
                faq.querySelector(
                    ".faq-icon"
                );


                if(otherIcon){

                    otherIcon.textContent="+";

                }


            }


        });



        // mở FAQ hiện tại

        content.classList.toggle(
            "hidden"
        );



        if(
            content.classList.contains("hidden")
        ){

            icon.textContent="+";

        }else{

            icon.textContent="−";

        }



    });


});





// ================= TESTIMONIAL SLIDER =================


const slider =
document.getElementById(
    "testimonialSlider"
);


const dots =
document.querySelectorAll(
    ".dot"
);



let currentSlide = 0;


const totalSlides =
dots.length;


let sliderInterval;




// Hiện slide

function showSlide(index){


    if(!slider) return;



    currentSlide=index;



    slider.style.transform =
    `translateX(-${currentSlide * 100}%)`;




    dots.forEach((dot,i)=>{


        if(i===currentSlide){


            dot.classList.remove(
                "bg-gray-300"
            );


            dot.classList.remove(
                "dark:bg-gray-600"
            );


            dot.classList.add(
                "bg-blue-600"
            );


        }else{


            dot.classList.remove(
                "bg-blue-600"
            );



            if(
            document.documentElement.classList.contains("dark")
            ){

                dot.classList.add(
                    "bg-gray-600"
                );


            }else{


                dot.classList.add(
                    "bg-gray-300"
                );


            }


        }


    });


}




// slide tiếp theo

function nextSlide(){


    currentSlide++;



    if(currentSlide >= totalSlides){


        currentSlide=0;


    }



    showSlide(currentSlide);


}





// chạy tự động

function startSlider(){


    clearInterval(
        sliderInterval
    );



    sliderInterval =
    setInterval(()=>{


        nextSlide();


    },3000);



}




// click dot

dots.forEach((dot,index)=>{


    dot.addEventListener("click",()=>{


        showSlide(index);


        startSlider();


    });


});





// hover dừng

if(slider){


    slider.addEventListener(
        "mouseenter",
        ()=>{


            clearInterval(
                sliderInterval
            );


        }
    );



    slider.addEventListener(
        "mouseleave",
        ()=>{


            startSlider();


        }
    );


}



// chạy ban đầu

if(slider){


    showSlide(0);


    startSlider();


}