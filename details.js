import { information, saveToStorage } from "./information.js";

const infoName = document.querySelector('.js-name');
const infoMail = document.querySelector('.js-mail');
const infoNumber = document.querySelector('.js-number');
const infoPassword = document.querySelector('.js-password');
const submitButton = document.querySelector('.js-submit');
const menuDes = document.querySelector('.js-describiton')
const opened = document.querySelector('.js-sideBar');
const menu = document.querySelector('.js-menu');
const returnMenu = document.querySelector('.js-returnMenu');

document.querySelector('.js-submit')
  .addEventListener('click', () => {
    const name = infoName.value;
    const mail = infoMail.value;
    const number = infoNumber.value;
    const password = infoPassword.value;

    if((mail || number || password) && name){
      information.push({
        name,
        mail,
        number,
        password
      });

      submitButton.innerText = 'Saved';
      submitButton.classList.add('save')

      setTimeout(() => {
        submitButton.classList.remove('save')
        submitButton.innerText = 'Save Details';
      }, 2000)

      infoName.value = '';
      infoMail.value = '';
      infoNumber.value = '';
      infoPassword.value = '';

      saveToStorage()

    } else{
      infoName.classList.add('red')
      
      submitButton.innerText = 'Not filled'
      submitButton.classList.add('notfill')
      
      setInterval(() => {
        infoName.classList.remove('red')
        submitButton.classList.remove('notfill')
        submitButton.innerText = 'Save Details'
      }, 2000);
    };
  });

document.querySelector('.js-detail')
  .addEventListener('click', () => {
    window.location.href = 'savedetails.html'
  })

menu.addEventListener('click', () => {
    menu.classList.add('opened');
    opened.classList.add('tabOpened');
    returnMenu.classList.add('closeTab');
    opened.classList.remove('tabClose');
    menuDes.classList.add('view-describtion');
  });

document.querySelector('.js-returnMenu')
  .addEventListener('click', () => {
    menu.classList.remove('opened');
    opened.classList.remove('tabOpened');
    returnMenu.classList.remove('closeTab')
    opened.classList.add('tabClose')
    menuDes.classList.remove('view-describtion');
  })