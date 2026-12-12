import { makeElement } from './helper-methods.js';
import { getProjects } from './storage.js';

// Get projects and tasks form memory and append them in Task-list div
const displayTasks = function () {
	const storedProjects = getProjects();
	const tasksListDiv = document.querySelector('#tasks-list');

	Object.entries(storedProjects).forEach(([project, tasks]) => {
		tasksListDiv.append(makeProjectDiv(project, tasks));
	});
};

// Make table row
const makeProjectDiv = function (project, tasks) {
	const parentDiv = makeElement('div');
	parentDiv.id = project;

	const heading = makeElement('h2', [], project);

	const projectTable = makeProjectTable(project, tasks);

	parentDiv.append(heading, projectTable);
	return parentDiv;
};

// Make table per project
const makeProjectTable = function (project, tasks) {
	const projectTable = makeElement('table');
	projectTable.setAttribute('name', project);

	const colgroup = makeColgroup();
	const tableHeader = makeTableHeader();
	const tableBody = makeTableBody(tasks);

	projectTable.append(colgroup, tableHeader, tableBody);
	return projectTable;
};

const makeColgroup = function () {
	const colgroup = makeElement('colgroup');
	colgroup.innerHTML = `<col id="task-status-col" span="1">
                        <col id="task-title-col" span="1">
                        <col id="task-desc-col" span="1">
                        <col id="task-dueDate-col" span="1">
                        <col id="task-priority-col" span="1">`;

	return colgroup;
};

const makeTableHeader = function () {
	const tableHeader = makeElement('thead');
	tableHeader.innerHTML = `<tr>
                                    <th>Status</th>
                                    <th>Title</th>
                                    <th>Description</th>
                                    <th>Due Date</th>
                                    <th>Priority</th>
                                    <th>Edit/ Delete</th>
                                </tr>`;

	return tableHeader;
};

// Append tasks in each project table
const makeTableBody = function (tasks) {
	const tableBody = makeElement('tbody');

	Object.entries(tasks).forEach(([id, task]) => {
		tableBody.append(makeTaskRow(id, task));
	});

	const newTaskRow = makeNewEntryRow();

	tableBody.append(newTaskRow);
	return tableBody;
};

const makeTaskRow = function (id, task) {
	const row = makeElement('tr');
	row.id = id;

	const taskEntries = Object.values(task);

	const statusCell = makeStatusCell(id);
	row.append(statusCell);

	taskEntries.forEach((entry) => {
		const cell = makeElement('td');
		cell.textContent = entry;

		row.append(cell);
	});

	row.append(makeEditDelBtns(id));

	return row;
};

const makeStatusCell = function (id) {
	const statusCell = makeElement('td');
	const statusCheckBox = makeElement('input');
	statusCheckBox.type = 'checkbox';
	statusCheckBox.dataset.taskId = id;

	statusCell.append(statusCheckBox);
	return statusCell;
};

const makeEditDelBtns = function (id) {
	const cell = makeElement('td');
	const editBtn = makeElement('button', [], 'Edit');
	editBtn.dataset.taskId = id;
	const delBtn = makeElement('button', [], 'X');
	delBtn.dataset.taskId = id;

	// Attach eventListeners with btns

	cell.append(editBtn, delBtn);
	return cell;
};

const makeNewEntryRow = function () {
	const newEntryRow = makeElement('tr', ['new-task']);
	newEntryRow.innerHTML = `
    <td></td>
    <td><input type="text" name="task-title"></td>
    <td><input type="text" name="task-descr"></td>
    <td><input type="date" name="task-dueDate"></td>
    <td><input type="text" name="task-priority"></td>`;

	const addBtnCell = makeElement('td');
	const addBtn = makeElement('button', [], 'Add');

	// Attach eventListener with add btn

	addBtnCell.append(addBtn);

	newEntryRow.append(addBtnCell);

	return newEntryRow;
};

// Display tasks
displayTasks();
