import { createTodo } from './todo.js';
import { storeTodo, readTodo, deleteTodo } from './storage.js'; // CRUD operations for todos and projects

const myTodo1 = createTodo({
	id: '12345',
	description: 'new note',
	title: 'testing again',
});

const myTodo2 = createTodo({ id: '12', title: 'another todo' });

const myTodo3 = createTodo({
	id: '13',
	title: 'another todo',
	project: 'class',
});

storeTodo(myTodo1);
storeTodo(myTodo2);
storeTodo(myTodo3);

// myTodo3.title = 'changed todo';

storeTodo(myTodo3);

const myTodo4 = createTodo({
	id: '14',
	title: 'another new todo',
	project: 'class',
});

storeTodo(myTodo4);

console.log(deleteTodo({ project: 'Default', todoId: '12' }));

// localStorage.clear();
