const menuBtn = document.querySelector(".menu")
const navBar = document.querySelector(".navbar")

menuBtn.addEventListener('click',afficheBardeNav)

function afficheBardeNav(){
	  	
	menuBtn.querySelector("i").classList.toggle("fa-close")
  navBar.classList.toggle('active')
}



window.onscroll =() =>{ 

	if (document.body.scrollTop>20||document.documentElement.scrollTop>20) {
        document.querySelector(".top").style.top ="90vh";
	} else {
        document.querySelector(".top").style.top ="-100vh";
	}
  navBar.classList.remove('active')
  menuBtn.querySelector("i").classList.remove("fa-close")
  menuBtn.querySelector("i").classList.add("fa-bars")
}




// Active Link State On Scroll
let navLinks = document.querySelectorAll('nav .navbar li a')

let sections = document.querySelectorAll('section')

window.addEventListener('scroll', function (){
    const scrollPos = window.scrollY + 20
    sections.forEach(section => {
        if(scrollPos > section.offsetTop && scrollPos < (section.offsetTop + section.offsetHeight)){
            navLinks.forEach(link => {
                link.classList.remove('actives');
                if(section.getAttribute('id') === link.getAttribute('href').substring(1)) {
                    link.classList.add('actives')
                }
            });
        }
    });
});


