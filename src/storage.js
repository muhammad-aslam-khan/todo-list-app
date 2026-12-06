/****************************************************************
 * This module handles the storage of todo in its related project
 * and also reads the todo form storage and read method need the
 * project and ID of todo to retrieve form storage. The structure
 * of the todo stored in the memory is not relevant here as the
 * methods only need the 'Project', 'todo ID', and 'todo Content'
 * (no matter in which structural for).
 *
 * The structure fo the todo Content section is handled by the
 * 'obj-transformer.js'. The transformer methods are called
 * within the storeTodo() and readTodo() methods to convert the
 * todo in required object structure.
 *************************************************************/

import { transformForStorage, transformForDisplay } from './obj-transformer.js';

// This function adds and updated the todo
const storeTodo = function (todo) {
	// Project name is the key of json object
	const project = todo.project;
	const [todoId, newTodoForStorage] = transformForStorage(todo);

	const getProject = localStorage.getItem(todo.project);
	const todosInProject = getProject !== null ? JSON.parse(getProject) : {}; // If project exists in local storage, the todo is added as object, if not, the new project is added with new todo in localStorage

	todosInProject[todoId] = newTodoForStorage;

	localStorage.setItem(project, JSON.stringify(todosInProject));
};

const readTodo = function ({ project, todoId }) {
	const getProject = JSON.parse(localStorage.getItem(project));
	const todoContent = getProject[todoId];

	return transformForDisplay(project, [todoId, todoContent]);
};

const deleteTodo = function ({ project, todoId }) {
	const getProject = JSON.parse(localStorage.getItem(project)); // Get the project object
	delete getProject[todoId]; // Delete the selected todo

	localStorage.setItem(project, JSON.stringify(getProject)); // return the remaining todos object back to storage

	return 'todo deleted!';
};

export { storeTodo, readTodo, deleteTodo };
