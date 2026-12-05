import { createTodo } from './todo.js';
import { storeTodo, readTodo } from './storage.js';

const myTodo1 = createTodo({ id: '11', title: 'testing' });
myTodo1.description = 'new description';

const myTodo2 = createTodo({ id: '12', title: 'another todo' });

const myTodo3 = createTodo({
	id: '12',
	title: 'another todo',
	project: 'class',
});

storeTodo(myTodo1);
storeTodo(myTodo2);
storeTodo(myTodo3);

readTodo({ project: 'Default', todoId: '12345' });

localStorage.clear();
