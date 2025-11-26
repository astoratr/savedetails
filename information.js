export const information = JSON.parse(localStorage.getItem('info')) || [];

export function saveToStorage() {
  localStorage.setItem('info', JSON.stringify(information));
}

export function deleteFromStorage(){
  localStorage.removeItem('info')
}

export function updateData(){
  const container = document.querySelector('.js-details')
  let html = '';
  information.forEach((info, index) => {
    const { name, mail, number, password } = info;
    html += `
      <div>${name}</div>
      <div>${mail}</div>
      <div>${number}</div>
      <div>${password}</div>
      <div>
        <button class="js-delete" data-details-id="${index}">Delete</button>
      </div>
    `
  })
  container.innerHTML = html;

  saveToStorage();
};
