import {
	editProjectName,
	createProject,
	deleteProject,
	getProjects,
} from './storage.js';
import { makeElement } from './helper-methods.js';

const btnsSVGs = {
	editBtn: `<svg
				xmlns="http://www.w3.org/2000/svg"
				viewBox="0 0 24 24"
				fill="currentColor"
			>
				<title>Edit</title>
				<path
					d="M20.71,7.04C21.1,6.65 21.1,6 20.71,5.63L18.37,3.29C18,2.9 17.35,2.9 16.96,3.29L15.12,5.12L18.87,8.87M3,17.25V21H6.75L17.81,9.93L14.06,6.18L3,17.25Z"
				/>
			</svg>`,
	delBtn: `<svg
				xmlns="http://www.w3.org/2000/svg"
				viewBox="0 0 24 24"
				fill="currentColor"
			>
				<title>delete-empty</title>
				<path
					d="M20.37,8.91L19.37,10.64L7.24,3.64L8.24,1.91L11.28,3.66L12.64,3.29L16.97,5.79L17.34,7.16L20.37,8.91M6,19V7H11.07L18,11V19A2,2 0 0,1 16,21H8A2,2 0 0,1 6,19Z"
				/>
			</svg>`,
	renameBtn: `<svg
				xmlns="http://www.w3.org/2000/svg"
				viewBox="0 0 24 24"
				fill="currentColor"
			>
				<title>Rename</title>
				<path
					d="M21,7L9,19L3.5,13.5L4.91,12.09L9,16.17L19.59,5.59L21,7Z"
				/>
			</svg>`,
};

const getProjectsNames = function () {
	const storedProjects = getProjects();
	return Object.keys(storedProjects);
};

const displayProjects = function () {
	const storedProjects = getProjectsNames();
	storedProjects.forEach((project) => {
		displayProject(project);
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
	const parentDiv = makeElement('div', ['project']);

	const editProjectInputBox = makeElement('input', ['hidden']);
	editProjectInputBox.type = 'text';

	const projectNameDiv = makeElement('div', [], projectName);
	projectNameDiv.classList.add('project-name');

	const buttonsDiv = makeElement('div', ['buttons']);

	const editBtn = makeElement('button', ['project-edit-btn', 'hidden']);
	editBtn.innerHTML = btnsSVGs.editBtn;

	const renameBtn = makeElement('button', ['project-rename-btn', 'hidden']);
	renameBtn.innerHTML = btnsSVGs.renameBtn;

	const delBtn = makeElement('button', ['project-delete-btn', 'hidden']);
	delBtn.innerHTML = btnsSVGs.delBtn;

	buttonsDiv.append(editBtn, renameBtn, delBtn);

	parentDiv.append(editProjectInputBox, projectNameDiv, buttonsDiv);

	// event listeners after appending the html elements on DOM
	parentDiv.addEventListener('mouseenter', () => {
		if (renameBtn.classList.contains('hidden')) {
			editBtn.classList.remove('hidden');
		}
	});

	parentDiv.addEventListener('mouseleave', () =>
		editBtn.classList.add('hidden'),
	);

	editBtn.addEventListener('click', () => {
		delBtn.classList.remove('hidden');
		renameBtn.classList.remove('hidden');

		projectNameDiv.classList.add('hidden');

		editProjectInputBox.classList.remove('hidden');
		editProjectInputBox.value = projectNameDiv.textContent;
		editBtn.classList.add('hidden');
	});

	renameBtn.addEventListener('click', () => {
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
		renameBtn.classList.add('hidden');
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
			renameBtn.classList.add('hidden');
			delBtn.classList.add('hidden');
		}
	});

	return parentDiv;
};

const checkProjectExists = function (newProjectName) {
	let projectAlreadyExists = false;

	const storedProjects = getProjectsNames();
	storedProjects.forEach((project) => {
		if (project === newProjectName) {
			alert('Same project already exists');
			projectAlreadyExists = true;
		}
	});
	return projectAlreadyExists;
};

displayProjects();

const addNewProjectBtn = document.querySelector('#add-new-project-btn');
addNewProjectBtn.addEventListener('click', () => {
	const newProjectInput = document.querySelector('#new-project-input');
	const newProjectName = newProjectInput.value;

	if (newProjectName === '') return;

	if (checkProjectExists(newProjectName) === false) {
		createProject(newProjectName);
		displayProject(newProjectName);

		newProjectInput.value = '';
	}
});
