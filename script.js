//night mode, dark mode
//wenn geklickt, dann css ändern

const toggle=document.getElementById("themeToggle");

toggle.onclick=()=>{

    document.body.classList.toggle("light");

if (document.body.classList.contains("light")){
    toggle.classList.add("fa-moon");
    toggle.classList.remove("fa-sun");

}
else{
    toggle.classList.add("fa-sun");
    toggle.classList.remove("fa-moon");
}

};



//Animaton Timeline Items
const animateOnScroll =(selector,threshold=0.3)  => {

const observer=new IntersectionObserver(
(entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("active");
        }
      });
    },
    { threshold },

);
document.querySelectorAll(selector).forEach((el) => observer.observe(el));

};

animateOnScroll(".timeline-item");