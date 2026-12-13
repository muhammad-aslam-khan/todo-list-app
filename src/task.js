const createTask = function ({
	id,
	title,
	description = '',
	dueDate = {
		ISOdate: new Date().toLocaleDateString('en-CA'),
		dateString: new Date().toDateString(),
	},
	priority = 'Medium',
	project = 'Default',
}) {
	// id = crypto.randomUUID()
	return {
		id,
		title,
		description,
		dueDate,
		priority,
		project,
	};
};

export { createTask };
