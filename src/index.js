import './styles.css';
import displayProjects from './projects-list.js';
import { getProjects } from './storage.js';

const launchApp = function () {
	const appInitialized =
		JSON.parse(localStorage.getItem('appInitialized')) === true;

	if (!appInitialized) {
		localStorage.setItem('appInitialized', JSON.stringify(true));

		const getDueDate = (days) => {
			const date = new Date();
			date.setDate(date.getDate() + days);

			return {
				ISOdate: date.toLocaleDateString('en-CA'),
				dateString: date.toDateString(),
			};
		};

		const dummyTasks = {
			1: {
				title: 'Complete project documentation',
				description: 'Prepare README and update project documentation.',
				dueDate: getDueDate(7),
				priority: 'High',
			},

			2: {
				title: 'Buy groceries',
				description: 'Milk, eggs, bread, vegetables and fruits.',
				dueDate: getDueDate(2),
				priority: 'Medium',
			},

			3: {
				title: 'Review project requirements',
				description: 'Check pending features and identify improvements.',
				dueDate: getDueDate(5),
				priority: 'Low',
			},
		};

		localStorage.setItem('Demo Project', JSON.stringify(dummyTasks));
	}

	const storedProjects = getProjects();
	displayProjects(storedProjects);
};

launchApp();
