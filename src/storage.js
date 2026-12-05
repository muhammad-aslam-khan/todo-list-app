// const storeTodo = function (todo) {
// 	// Stores todo as key value in browser local storage
// 	const key = todo.id;
// 	const value = {
// 		title: todo.title,
// 		description: todo.description,
// 		dueDate: todo.dueDate,
// 		priority: todo.priority,
// 		project: todo.project,
// 	};

// 	localStorage.setItem(key, JSON.stringify(value));
// };

const storeTodo = function (todo) {
	// Stores todo as key value in browser local storage
	const key = todo.project;
	const todoEntry = {
		noteId: todo.id,
		details: {
			title: todo.title,
			description: todo.description,
			dueDate: todo.dueDate,
			priority: todo.priority,
		},
	};

	// Individual Todos are stored as ]objects in array. The todos belonging to same project are appended in the same array
	let todosArray = [];

	const projectExist = localStorage.getItem(todo.project);

	if (projectExist) {
		todosArray = JSON.parse(localStorage.getItem(todo.project));
		console.log(todosArray);
		// for (let i = 0; i < todosArray.length; index++) {
		// 	for (const [key, value] of todosArray[i]) {
		// 		if (value === todo.id) {
		// 			// updateTodo();
		// 			return;
		// 		}
		// 	}
		// }
	}

	todosArray.push(todoEntry);

	localStorage.setItem(key, JSON.stringify(todosArray));
};

const readTodo = function ({ project, todoId }) {
	const found = JSON.parse(localStorage.getItem(project));
	console.log(found);
};

export { storeTodo, readTodo };
