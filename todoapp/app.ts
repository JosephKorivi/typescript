function createTaskElement(taskText: string): HTMLLIElement {
    const li = document.createElement('li');

    const taskTextElement = document.createElement('span');
    taskTextElement.textContent = taskText;

    const editButton = document.createElement('button');
    editButton.textContent = 'Edit';
    editButton.addEventListener('click', () => {
        const newText = prompt('Edit task:', taskTextElement.textContent || '');
        if (newText !== null && newText.trim() !== '') {
            taskTextElement.textContent = newText.trim();
        }
    });

    const deleteButton = document.createElement('button');
    deleteButton.textContent = 'Delete';
    deleteButton.addEventListener('click', () => {
        li.remove();
    });

    li.appendChild(taskTextElement);
    li.appendChild(editButton);
    li.appendChild(deleteButton);

    return li;
}

function addTask(): void {
    const taskInput = document.getElementById('taskInput') as HTMLInputElement | null;
    const taskList = document.getElementById('taskList') as HTMLUListElement | null;

    if (!taskInput || !taskList) return;

    const taskText = taskInput.value.trim();
    if (taskText !== '') {
        const taskElement = createTaskElement(taskText);
        taskList.appendChild(taskElement);
        taskInput.value = '';
    }
}

document.addEventListener("DOMContentLoaded", () => {
    const addTaskButton = document.getElementById('add') as HTMLButtonElement | null;
    if (addTaskButton) {
        addTaskButton.addEventListener('click', addTask);
    }

    // allow pressing Enter to add task
    const taskInput = document.getElementById('taskInput') as HTMLInputElement | null;
    if (taskInput) {
        taskInput.addEventListener('keypress', (e: KeyboardEvent) => {
            if (e.key === 'Enter') {
                addTask();
            }
        });
    }
});
