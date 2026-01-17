const gambMenu = document.getElementById('gamburger_menu')
const openBut = document.querySelector('.open')
const closeBut = document.querySelector('.close')
const navMenu = document.querySelector('.nav_menu')

gambMenu.addEventListener('click',()=>{
    openBut.classList.toggle('invisible_menu')
    closeBut.classList.toggle('invisible_menu')
    navMenu.classList.toggle('invisible_menu')
})
