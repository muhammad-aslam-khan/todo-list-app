/********************************************************
 * This module handles the transformation of todo object,
 * for getting from DOM dn saving in local storage and
 * getting from local storage and displaying on the DOM.
 *
 * The advantage is that we can change te structure of the
 * todo in future without worrying, how the new structure
 * will be stored in local storage, because we we have
 * fixed only two things for storage module.
 * 1- Each todo will belong to a project and,
 * 2- Each todo will have a unique ID.
 *
 * Our structure for local storage will be the same, no
 * matter how many properties or nested properties our
 * todo will have in future.
 ******************************************************/

const transformForStorage = function (todo) {
	return [
		todo.id,
		{
			title: todo.title,
			description: todo.description,
			dueDate: todo.dueDate,
			priority: todo.priority,
		},
	];
};

const transformForDisplay = function (project, todo) {
	const [todoID, todoContent] = todo;
	return {
		id: todoID,
		title: todoContent.title,
		description: todoContent.description,
		dueDate: todoContent.dueDate,
		priority: todoContent.priority,
		project: project,
	};
};

export { transformForStorage, transformForDisplay };
