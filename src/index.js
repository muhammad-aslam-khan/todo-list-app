import './styles.css';
import './projects-list.js';
import './tasks-list.js';

import { createTask } from './task.js';
import { storeTask, readTask, deleteTask } from './storage.js'; // CRUD operations for tasks and projects
import { parseJSONWithOptions } from 'date-fns/fp';

const myTask1 = createTask({
	id: '12345',
	description: 'new note',
	title: 'testing again',
});

const myTask2 = createTask({ id: '12', title: 'another task' });

const myTask3 = createTask({
	id: '13',
	title: 'another task',
	project: 'class',
});

storeTask(myTask1);
storeTask(myTask2);
storeTask(myTask3);

// myTask3.title = 'changed task';

storeTask(myTask3);

const myTask4 = createTask({
	id: '14',
	title: 'another new task',
	project: 'class',
});

storeTask(myTask4);

// console.log(deleteTask({ project: 'Default', taskId: '12' }));

// localStorage.clear();
