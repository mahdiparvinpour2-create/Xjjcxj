// جستجوی فیلم‌ها
const search = document.querySelector("header input");
const cards = document.querySelectorAll(".card");

if(search){
    search.addEventListener("input", function(){

        let value = this.value.toLowerCase();

        cards.forEach(card => {

            let title = card.querySelector("h3").innerText.toLowerCase();

            if(title.includes(value)){
                card.style.display = "block";
            }
            else{
                card.style.display = "none";
            }

        });

    });
}


// افکت ورود کارت‌ها
const observer = new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if(entry.isIntersecting){
            entry.target.style.opacity = 1;
            entry.target.style.transform = "translateY(0)";
        }

    });

});


cards.forEach(card=>{

    card.style.opacity = 0;
    card.style.transform = "translateY(40px)";
    card.style.transition = "0.6s";

    observer.observe(card);

});
