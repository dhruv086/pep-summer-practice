const titleInput = document.getElementById('title');    
const descriptionInput = document.getElementById('description');
const submitButton = document.getElementById('add-task');







submitButton.addEventListener('click', function(event) {
    event.preventDefault();
    const title = titleInput.value.trim();
    const description = descriptionInput.value.trim();

    const task= document.createElement('li');
    task.textContent = `${title}: ${description}`;
    document.getElementById('task-list').appendChild(task);
})