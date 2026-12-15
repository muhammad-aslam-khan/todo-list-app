import {
	editProjectName,
	createProject,
	deleteProject,
	getProjects,
} from './storage.js';
import { makeElement, btnsSVGs } from './helper-methods.js';
import makeDivForProjectTasks from './tasks-list.js';

const tasksListDiv = document.querySelector('#tasks-list');

const displayProjects = function () {
	const storedProjects = getProjects();

	// Setup for making projects-list side of webpage
	Object.keys(storedProjects).forEach((project) => {
		displayProject(project);
	});

	// Setup for making tasks-list side of webpage
	Object.entries(storedProjects).forEach(([project, tasks]) => {
		tasksListDiv.append(makeDivForProjectTasks(project, tasks));
	});
};

const displayProject = function (project) {
	//make a project div and append before new project entry input box
	const projectsListDiv = document.querySelector('#projects-list');
	const newProjectEntryDiv = projectsListDiv.querySelector('#add-new-project');

	const projectDiv = makeProjectDiv(project);

	projectsListDiv.insertBefore(projectDiv, newProjectEntryDiv);
};

const makeProjectDiv = function (projectName) {
	const parentDiv = makeElement({ element: 'div', classes: ['project'] });

	const editProjectInputBox = makeElement({
		element: 'input',
		type: 'text',
		classes: ['hidden'],
	});

	const projectNameDiv = makeElement({
		element: 'div',
		text: projectName,
		classes: ['project-name'],
	});

	const buttonsDiv = makeElement({ element: 'div', classes: ['buttons'] });

	const editBtn = makeElement({
		element: 'button',
		classes: ['project-edit-btn', 'hidden'],
		htmlContent: btnsSVGs.editBtn,
	});
	const saveBtn = makeElement({
		element: 'button',
		classes: ['project-edit-btn', 'hidden'],
		htmlContent: btnsSVGs.saveBtn,
	});
	const delBtn = makeElement({
		element: 'button',
		classes: ['project-edit-btn', 'hidden'],
		htmlContent: btnsSVGs.delBtn,
	});

	buttonsDiv.append(editBtn, saveBtn, delBtn);

	parentDiv.append(editProjectInputBox, projectNameDiv, buttonsDiv);

	// event listeners after appending the html elements on DOM
	parentDiv.addEventListener('mouseenter', () => {
		if (saveBtn.classList.contains('hidden')) {
			editBtn.classList.remove('hidden');
		}
	});

	parentDiv.addEventListener('mouseleave', () =>
		editBtn.classList.add('hidden'),
	);

	editBtn.addEventListener('click', () => {
		delBtn.classList.remove('hidden');
		saveBtn.classList.remove('hidden');

		projectNameDiv.classList.add('hidden');

		editProjectInputBox.classList.remove('hidden');
		editProjectInputBox.value = projectNameDiv.textContent;
		editBtn.classList.add('hidden');
	});

	saveBtn.addEventListener('click', () => {
		const oldProjectName = projectNameDiv.textContent;
		const newProjectName = editProjectInputBox.value;

		// First check if same project name do not exists already
		if (checkProjectExists(newProjectName) === false) {
			if (editProjectName(oldProjectName, newProjectName) === 'updated') {
				projectNameDiv.textContent = newProjectName;
			}
		}

		projectNameDiv.classList.remove('hidden');

		editProjectInputBox.classList.add('hidden');
		saveBtn.classList.add('hidden');
		delBtn.classList.add('hidden');
	});

	delBtn.addEventListener('click', () => {
		const projectName = projectNameDiv.textContent;

		const confirmDelete = confirm(`Do you want to delete ${projectName}`);
		if (confirmDelete) {
			deleteProject(projectName);
			parentDiv.remove();
		} else {
			projectNameDiv.classList.remove('hidden');

			editProjectInputBox.classList.add('hidden');
			saveBtn.classList.add('hidden');
			delBtn.classList.add('hidden');
		}
	});

	return parentDiv;
};

const checkProjectExists = function (newProjectName) {
	let projectAlreadyExists = false;

	const storedProjectsNames = Object.keys(getProjects());
	storedProjectsNames.forEach((project) => {
		if (project === newProjectName) {
			alert('Same project already exists');
			projectAlreadyExists = true;
		}
	});
	return projectAlreadyExists;
};

const addNewProjectBtn = document.querySelector('#add-new-project-btn');
addNewProjectBtn.addEventListener('click', () => {
	const newProjectInput = document.querySelector('#new-project-input');
	const newProjectName = newProjectInput.value;

	if (newProjectName === '') return;

	if (checkProjectExists(newProjectName) === false) {
		createProject(newProjectName);
		displayProject(newProjectName);

		newProjectInput.value = '';

		makeDivForProjectTasks(newProjectName, {});

		tasksListDiv.append(makeDivForProjectTasks(newProjectName, {}));

		console.log('here');
	}
});

export default displayProjects;
