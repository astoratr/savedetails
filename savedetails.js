import { information, deleteFromStorage, updateData} from "./information.js";

updateData()


document.querySelectorAll('.js-delete')
  .forEach((button) => {
    button.addEventListener('click', () => {
      const {detailsId} = button.dataset;
      information.splice(detailsId, 1);
      updateData();
    })
  });

document.querySelector('.js-delete-info')
  .addEventListener('click', () => {
    deleteFromStorage();
  })