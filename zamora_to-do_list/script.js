const input = document.getElementById('task-input');
const addBtn = document.getElementById('add-btn');
const list = document.getElementById('task-list');

function createTaskElement(text){
  const li = document.createElement('li');
  const left = document.createElement('div');
  left.className = 'task-left';

  const span = document.createElement('span');
  span.className = 'task-text';
  span.textContent = text;

  left.appendChild(span);

  const controls = document.createElement('div');
  controls.className = 'controls';

  const completeBtn = document.createElement('button');
  completeBtn.textContent = 'Complete';
  completeBtn.className = 'small-btn complete-btn';

  const deleteBtn = document.createElement('button');
  deleteBtn.textContent = 'Delete';
  deleteBtn.className = 'small-btn delete-btn';

  controls.appendChild(completeBtn);
  controls.appendChild(deleteBtn);

  li.appendChild(left);
  li.appendChild(controls);

  completeBtn.addEventListener('click', () => {
    li.classList.toggle('completed');
    completeBtn.textContent = li.classList.contains('completed') ? 'Undo' : 'Complete';
  });

  deleteBtn.addEventListener('click', () => {
    li.remove();
  });

  return li;
}

function addTask(){
  const text = input.value.trim();
  if(!text) return;
  const el = createTaskElement(text);
  list.appendChild(el);
  input.value = '';
  input.focus();
}

addBtn.addEventListener('click', addTask);
input.addEventListener('keydown', (e) => {
  if(e.key === 'Enter') addTask();
});
