/********************************************************
 * This module handles the transformation of task object,
 * for getting from DOM dn saving in local storage and
 * getting from local storage and displaying on the DOM.
 *
 * The advantage is that we can change te structure of the
 * task in future without worrying, how the new structure
 * will be stored in local storage, because we we have
 * fixed only two things for storage module.
 * 1- Each task will belong to a project and,
 * 2- Each task will have a unique ID.
 *
 * Our structure for local storage will be the same, no
 * matter how many properties or nested properties our
 * task will have in future.
 ******************************************************/

const transformForStorageAndDisplay = function (task) {
	return [
		task.id,
		{
			title: task.title,
			description: task.description,
			dueDate: task.dueDate,
			priority: task.priority,
		},
	];
};

const transformForConsole = function (project, task) {
	const [taskID, taskContent] = task;
	return {
		id: taskID,
		title: taskContent.title,
		description: taskContent.description,
		dueDate: taskContent.dueDate,
		priority: taskContent.priority,
		project: project,
	};
};

export { transformForStorageAndDisplay, transformForConsole };
