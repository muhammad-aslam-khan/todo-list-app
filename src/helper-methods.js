const makeElement = function ({
	element,
	type = '',
	text = '',
	id = '',
	classes = [],
	dataset = [],
	htmlContent = '',
	value = '',
}) {
	const newElement = document.createElement(element);
	if (type !== '') newElement.type = type;
	if (text !== '') newElement.textContent = text;
	if (id !== '') newElement.id = id;
	if (htmlContent !== '') newElement.innerHTML = htmlContent;
	if (value !== '') newElement.value = value;

	if (classes.length !== 0) {
		for (const cls of classes) {
			newElement.classList.add(cls);
		}
	}

	if (dataset.length === 2) {
		const [dataId, data] = dataset;
		newElement.dataset[dataId] = data;
	}

	return newElement;
};

const toggleClass = function (array, cls) {
	array.forEach((element) => {
		element.classList.toggle(cls);
	});
};

const btnsSVGs = {
	addBtn: `<svg
				xmlns="http://www.w3.org/2000/svg"
				viewBox="0 0 24 24"
				fill="currentColor"
			>
				<title>Add</title>
				<path d="M19,13H13V19H11V13H5V11H11V5H13V11H19V13Z" />
			</svg>`,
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
				<title>Delete</title>
				<path
					d="M20.37,8.91L19.37,10.64L7.24,3.64L8.24,1.91L11.28,3.66L12.64,3.29L16.97,5.79L17.34,7.16L20.37,8.91M6,19V7H11.07L18,11V19A2,2 0 0,1 16,21H8A2,2 0 0,1 6,19Z"
				/>
			</svg>`,
	saveBtn: `<svg
				xmlns="http://www.w3.org/2000/svg"
				viewBox="0 0 24 24"
				fill="currentColor"
			>
				<title>Save</title>
				<path
					d="M21,7L9,19L3.5,13.5L4.91,12.09L9,16.17L19.59,5.59L21,7Z"
				/>
			</svg>`,
};

export { makeElement, toggleClass, btnsSVGs };
