import { btnsSVGs, makeElement } from './helper-methods.js';
import { storeTask } from './storage.js';

// Make a div for each project
const makeDivForProjectTasks = (project, tasks) => {
	const parentDiv = makeElement({ element: 'div', id: project });

	const heading = makeElement({ element: 'h2', text: project });

	const projectTable = makeProjectTable(project, tasks);

	parentDiv.append(heading, projectTable);
	return parentDiv;
};

// Make table per project
const makeProjectTable = function (project, tasks) {
	const projectTable = makeElement({ element: 'table' });
	projectTable.setAttribute('name', project);

	const colgroup = makeColgroup();
	const tableHeader = makeTableHeader();
	const tableBody = makeTableBody(tasks);

	projectTable.append(colgroup, tableHeader, tableBody);
	return projectTable;
};

const makeColgroup = function () {
	const colgroup = makeElement({ element: 'colgroup' });
	colgroup.innerHTML = `<col id="task-status-col" span="1">
                        <col id="task-title-col" span="1">
                        <col id="task-desc-col" span="1">
                        <col id="task-dueDate-col" span="1">
                        <col id="task-priority-col" span="1">`;

	return colgroup;
};

const makeTableHeader = function () {
	const tableHeader = makeElement({ element: 'thead' });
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
	const tableBody = makeElement({ element: 'tbody' });

	Object.entries(tasks).forEach(([id, task]) => {
		tableBody.append(makeTaskRow(id, task));
	});

	const newTaskRow = makeNewEntryRow();

	tableBody.append(newTaskRow);
	return tableBody;
};

const makeTaskRow = function (id, task) {
	const row = makeElement({ element: 'tr', dataset: ['taskId', id] });

	const taskEntries = Object.entries(task);

	const statusCell = makeStatusCell(id);
	row.append(statusCell);

	taskEntries.forEach(([key, entry]) => {
		const cell = makeElement({ element: 'td' });

		const divText = key === 'dueDate' ? entry.dateString : entry;
		const textDiv = makeElement({ element: 'div', text: divText });
		cell.append(textDiv);

		if (key === 'dueDate') {
			const dateInput = makeElement({
				element: 'input',
				type: 'date',
				classes: ['hidden', 'input'],
				value: entry.ISOdate,
			});
			cell.append(dateInput);

			textDiv.classList.add('dueDate');
		} else if (key === 'priority') {
			const dropBox = makeElement({
				element: 'select',
				classes: ['hidden', 'input'],
			});

			for (const option of ['Low', 'Medium', 'High']) {
				const optionElement = makeElement({
					element: 'option',
					text: option,
					value: option,
				});
				optionElement.selected = option === cell.textContent; // Selects the currently set priority

				dropBox.append(optionElement);
			}
			cell.append(dropBox);
		} else {
			const editInputBox = makeElement({
				element: 'input',
				type: 'text',
				classes: ['hidden', 'input'],
				value: cell.textContent,
			});

			cell.append(editInputBox);
		}
		row.append(cell);
	});

	row.append(makeBtns(id));

	return row;
};

const makeStatusCell = function (id) {
	const statusCell = makeElement({ element: 'td' });
	const statusCheckBox = makeElement({
		element: 'input',
		type: 'checkbox',
		dataset: ['taskId', id],
	});

	statusCell.append(statusCheckBox);
	return statusCell;
};

const makeBtns = function (id) {
	const cell = makeElement({ element: 'td' });

	const editBtn = makeElement({
		element: 'button',
		dataset: ['taskId', id],
		htmlContent: btnsSVGs.editBtn,
	});

	const saveBtn = makeElement({
		element: 'button',
		classes: ['hidden'],
		dataset: ['taskId', id],
		htmlContent: btnsSVGs.saveBtn,
	});

	const delBtn = makeElement({
		element: 'button',
		classes: ['hidden'],
		dataset: ['taskId', id],
		htmlContent: btnsSVGs.delBtn,
	});

	// Attach eventListeners with btns
	editBtn.addEventListener('click', (e) => {
		const currentRow = e.currentTarget.closest('tr');

		toggleHiddenClass('btns', currentRow);
		toggleHiddenClass('inputBoxes', currentRow); // Show inputBoxes

		// Remove text from divs in <td>s
		const textDivs = currentRow.querySelectorAll('div');
		textDivs.forEach((div) => (div.textContent = ''));
	});

	saveBtn.addEventListener('click', (e) => {
		const currentRow = e.currentTarget.closest('tr');
		const projectName = e.currentTarget.closest('table').getAttribute('name');
		console.log(projectName);
		const taskId = currentRow.dataset.taskId;

		toggleHiddenClass('btns', currentRow);
		toggleHiddenClass('inputBoxes', currentRow); // Show inputBoxes

		// Get updated values from editBoxes
		const inputBoxes = currentRow.querySelectorAll('.input');
		const inputBoxesValues = [];
		inputBoxes.forEach((inputBox) => inputBoxesValues.push(inputBox.value));

		const [title, description, dueDate, priority] = inputBoxesValues; // Array destructuring
		const taskContents = {
			title,
			description,
			['dueDate']: {
				['ISOdate']: dueDate,
				['dateString']: new Date(dueDate).toDateString(),
			},
			priority,
		}; // Object destructuring

		// Show updated values to the page
		const textDivs = currentRow.querySelectorAll('div');
		for (let i = 0; i < inputBoxesValues.length; i++) {
			if (textDivs[i].classList.contains('dueDate')) {
				textDivs[i].textContent = new Date(dueDate).toDateString();
			} else textDivs[i].textContent = inputBoxesValues[i];
		}

		// Save the updated task in storage
		taskContents.id = taskId;
		taskContents.project = projectName;

		storeTask(taskContents);
	});

	const toggleHiddenClass = function (type, parentElement) {
		if (type === 'inputBoxes') {
			const inputBoxes = parentElement.querySelectorAll('input');
			inputBoxes.forEach((inputBox) => {
				if (inputBox.type !== 'checkbox') inputBox.classList.toggle('hidden');
			});
			parentElement.querySelector('select').classList.toggle('hidden');
		} else if (type === 'btns') {
			const btns = parentElement.querySelectorAll('button');
			btns.forEach((btn) => btn.classList.toggle('hidden'));
		}
	};

	cell.append(editBtn, saveBtn, delBtn);

	return cell;
};

const makeNewEntryRow = function () {
	const newEntryRow = makeElement({ element: 'tr', classes: ['new-task'] });
	newEntryRow.innerHTML = `
    <td></td>
    <td><input type="text" name="task-title"></td>
    <td><input type="text" name="task-descr"></td>
    <td><input type="date" name="task-dueDate"></td>
    <td><select>
			<option value="Low">Low</option>
			<option value="Medium">Medium</option>
			<option value="High">High</option>
		</select>
	</td>`;

	const addBtnCell = makeElement({ element: 'td' });
	const addBtn = makeElement({
		element: 'button',
		htmlContent: btnsSVGs.addBtn,
	});

	// Attach eventListener with add btn

	addBtnCell.append(addBtn);

	newEntryRow.append(addBtnCell);

	return newEntryRow;
};

export default makeDivForProjectTasks;

// const myArr = ['another task', '', '2026-12-13', 'Medium'];
// [title, desc, dueDate, priority] = myArr;
