import './styles.css';

const createTodo = function ({
	id,
	title,
	description = '',
	dueDate = new Date().toDateString(),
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

export { createTodo };
