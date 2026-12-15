/****************************************************************
 * This module handles the storage of task in its related project
 * and also reads the task form storage and read method need the
 * project and ID of task to retrieve form storage. The structure
 * of the task stored in the memory is not relevant here as the
 * methods only need the 'Project', 'task ID', and 'task Content'
 * (no matter in which structural for).
 *
 * The structure fo the task Content section is handled by the
 * 'obj-transformer.js'. The transformer methods are called
 * within the storeTask() and readTask() methods to convert the
 * task in required object structure.
 *************************************************************/

import {
	transformForStorageAndDisplay,
	transformForConsole,
} from './obj-transformer.js';

// This function adds and updated the task
const storeTask = function (task) {
	// Project name is the key of json object
	const project = task.project;
	const [taskId, newTaskForStorage] = transformForStorageAndDisplay(task);

	const getProject = localStorage.getItem(task.project);
	const tasksInProject = getProject !== null ? JSON.parse(getProject) : {}; // If project exists in local storage, the task is added as object, if not, the new project is added with new task in localStorage

	tasksInProject[taskId] = newTaskForStorage;

	localStorage.setItem(project, JSON.stringify(tasksInProject));
};

const readTask = function ({ project, taskId }) {
	const getProject = JSON.parse(localStorage.getItem(project));
	const taskContent = getProject[taskId];

	return transformForConsole(project, [taskId, taskContent]);
};

const deleteTask = function ({ project, taskId }) {
	const getProject = JSON.parse(localStorage.getItem(project)); // Get the project object
	delete getProject[taskId]; // Delete the selected task

	localStorage.setItem(project, JSON.stringify(getProject)); // return the remaining tasks object back to storage

	return 'task deleted!';
};

const editProjectName = function (oldName, newName) {
	if (oldName === newName) return;

	const getProject = localStorage.getItem(oldName);

	if (getProject === null) {
		console.log(`Project '${oldName}' do not exists`);
		return;
	} else {
		localStorage.setItem(newName, getProject);
		localStorage.removeItem(oldName);
		return 'updated';
	}
};

const createProject = function (project) {
	localStorage.setItem(project, JSON.stringify({}));
};

const deleteProject = function (project) {
	localStorage.removeItem(project);
};

const getProjects = function () {
	const storedProjects = {};
	for (const [key, value] of Object.entries(localStorage)) {
		if (key !== 'appInitialized') storedProjects[key] = JSON.parse(value);
	}
	return storedProjects;
};

export {
	storeTask,
	readTask, // Only being used in index
	deleteTask,
	createProject,
	editProjectName,
	deleteProject,
	getProjects,
};
