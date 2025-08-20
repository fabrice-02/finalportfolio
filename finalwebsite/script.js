// Typing effect
const typedText = document.querySelector(".typing");
const words = ["Web Developer", "AI Enthusiast", "Creative Designer", "Problem Solver"];
let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeEffect() {
  const currentWord = words[wordIndex];
  if(isDeleting){
    typedText.textContent = currentWord.substring(0,charIndex--);
  }else{
    typedText.textContent = currentWord.substring(0,charIndex++);
  }
  if(!isDeleting && charIndex === currentWord.length){
    isDeleting = true;
    setTimeout(typeEffect,1200);
    return;
  }
  if(isDeleting && charIndex===0){
    isDeleting=false;
    wordIndex=(wordIndex+1)%words.length;
  }
  setTimeout(typeEffect,isDeleting?80:120);
}
document.addEventListener("DOMContentLoaded", typeEffect);

// Scroll-triggered animation for About cards
const cards = document.querySelectorAll('.card');
window.addEventListener('scroll', ()=>{
  const trigger = window.innerHeight*0.8;
  cards.forEach(card=>{
    const top = card.getBoundingClientRect().top;
    if(top<trigger){
      card.classList.add('visible');
    }
  });
});

// Skills animation
const skills = document.querySelectorAll('.skill-circle');
function animateSkills(){
  skills.forEach(skill=>{
    const percent = skill.getAttribute('data-percent');
    let current=0;
    const valueSpan = skill.querySelector('.skill-value');
    const interval = setInterval(()=>{
      if(current>=percent) clearInterval(interval);
      else{
        current++;
        valueSpan.textContent=current+'%';
        skill.style.background = `conic-gradient(#00ffcc ${current*3.6}deg,#333 0deg)`;
      }
    },20);
  });
}
window.addEventListener('scroll', ()=>{
  const trigger = document.getElementById('skills').getBoundingClientRect().top;
  const screen = window.innerHeight;
  if(trigger<screen){
    animateSkills();
  }
});

// Contact Form
const contactForm = document.getElementById('contact-form');
contactForm.addEventListener('submit', e=>{
  e.preventDefault();
  alert('Message sent successfully (local only)!');
  contactForm.reset();
});

