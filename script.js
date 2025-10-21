const addButton = document.querySelector(".task-input__button");
const inputField = document.querySelector(".task-input__field");
const tasksList = document.querySelector(".tasks__list");
const footerTotal = document.querySelector(".footer__total");

addButton.addEventListener("click", function () {
  const taskText = inputField.value;
  if (taskText === "") {
    alert("Напишите задачу");
    return;
  }

  const newTask = document.createElement("div");
  newTask.classList.add("task");
  newTask.innerHTML = `
    <input type="checkbox" class="task__checkbox" />
    <span class="task__text">${taskText}</span>
    <button class="task__delete">
        <img
            src="/images/delete.svg"
            alt="Delete task"
            class="task__delete-icon"
        />
    </button>`;


    tasksList.appendChild(newTask);

    const deleteButton = newTask.querySelector('.task__delete');
    deleteButton.addEventListener('click', function() {
        newTask.remove();
        updateFooterStats();
    });

    const checkbox = newTask.querySelector('.task__checkbox');
    checkbox.addEventListener('change', function() {
      newTask.classList.toggle('task__text--completed');
      updateFooterStats();
    });

    inputField.value = '';

    updateFooterStats();

});

function updateFooterStats() {
  const total = document.querySelectorAll('.task').length;
  const completed = document.querySelectorAll('.task__text--completed').length;

  const totalEl = document.querySelector('.footer__total');
  const completedEl = document.querySelector('.footer__completed');

  totalEl.textContent = `${total} tasks total`;
  completedEl.textContent = `${completed} completed`;
}

updateFooterStats();
