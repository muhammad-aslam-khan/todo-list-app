const makeElement = function (element, classes = [], text = '') {
	const newElement = document.createElement(element);

	if (text !== '') newElement.textContent = text;

	if (classes.length !== 0) {
		for (const cls of classes) {
			newElement.classList.add(cls);
		}
	}
	return newElement;
};

export { makeElement };
