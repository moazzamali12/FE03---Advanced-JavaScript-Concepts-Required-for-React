const employees = [
	{
		id: 1,
		name: "Ali Khan",
		department: "IT",
		status: "Active",
		salary: 90000,
		address: { city: "Lahore" },
	},
	{
		id: 2,
		name: "Sara Ahmed",
		department: "HR",
		status: "Active",
		salary: 70000,
		address: { city: "Karachi" },
	},
	{
		id: 3,
		name: "Usman Tariq",
		department: "Sales",
		status: "Inactive",
		salary: 60000,
		address: { city: "Lahore" },
	},
	{
		id: 4,
		name: "Ayesha Noor",
		department: "IT",
		status: "Active",
		salary: 95000,
		address: { city: "Islamabad" },
	},
	{
		id: 5,
		name: "Bilal Aslam",
		department: "Sales",
		status: "Active",
		salary: 65000,
		address: { city: "Multan" },
	},
	{
		id: 6,
		name: "Hina Shah",
		department: "HR",
		status: "Inactive",
		salary: 72000,
		address: { city: "Lahore" },
	},
	{
		id: 7,
		name: "Hamza Iqbal",
		department: "IT",
		status: "Active",
		salary: 85000,
		address: { city: "Faisalabad" },
	},
	{
		id: 8,
		name: "Maryam Ali",
		department: "Sales",
		status: "Active",
		salary: 68000,
		address: { city: "Karachi" },
	},
	{
		id: 9,
		name: "Zain Malik",
		department: "IT",
		status: "Inactive",
		salary: 80000,
		address: { city: "Lahore" },
	},
	{
		id: 10,
		name: "Fatima Raza",
		department: "HR",
		status: "Active",
		salary: 75000,
		address: { city: "Islamabad" },
	},
	{
		id: 11,
		name: "Ahmed Butt",
		department: "Sales",
		status: "Active",
		salary: 62000,
		address: { city: "Sialkot" },
	},
	{
		id: 12,
		name: "Noor Fatima",
		department: "IT",
		status: "Active",
		salary: 100000,
		address: { city: "Lahore" },
	},
	{
		id: 13,
		name: "Omar Farooq",
		department: "HR",
		status: "Active",
		salary: 71000,
		address: { city: "Peshawar" },
	},
	{
		id: 14,
		name: "Sana Javed",
		department: "Sales",
		status: "Inactive",
		salary: 64000,
		address: { city: "Karachi" },
	},
	{ id: 15, name: "Danish Ali", department: "IT", status: "Active", salary: 88000 },
];

//pure utility functions
function getCity(employee) {
	return employee.address?.city ?? "Not set";
}

function formatSalary(amount) {
	return amount.toLocaleString("en-PK");
}
//render table
function render(list) {
	const body = document.querySelector("#employee-body");
	body.replaceChildren();

	list.forEach((employee) => {
		const row = document.createElement("tr");
		const values = [
			employee.id,
			employee.name,
			employee.department,
			employee.status,
			formatSalary(employee.salary),
			getCity(employee),
		];

		values.forEach((value) => {
			const cell = document.createElement("td");
			cell.textContent = value;
			row.append(cell);
		});

		body.append(row);
	});
}

render(employees);
// Each function returns a new array; the input stays unchanged
function addEmployees(list, ...newEmployees) {
	return [...list, ...newEmployees];
}

function removeEmployee(list, id) {
	return list.filter((employee) => employee.id !== id);
}

function updateEmployee(list, id, changes) {
	const { id: ignoredId, ...safeChanges } = changes;

	return list.map((employee) => (employee.id === id ? { ...employee, ...safeChanges } : employee));
}

const added = addEmployees(employees, {
	id: 16,
	name: "Iqra Saeed",
	department: "HR",
	status: "Active",
	salary: 69000,
	address: { city: "Lahore" },
});
const removed = removeEmployee(added, 3);
const updated = updateEmployee(removed, 1, { salary: 80000 });

console.log("Original:", employees.length, employees[0].salary);
console.log("Updated:", updated.length, updated[0].salary);

// transform each employee into a text label
function getLabels(list) {
	return list.map(({ name, department }) => `${name} (${department})`);
}

//High order function
function filterBy(key) {
	return (list, value) => list.filter((employee) => employee[key] === value);
}
const filterByDepartment = filterBy("department");
const filterByStatus = filterBy("status");

//returns undefined if the ID does not exist
function findById(list, id) {
	return list.find((employee) => employee.id === id);
}

//destructuring with a default value
function describeEmployee(employee) {
	if (!employee) return "Employee not found";

	const { name, salary, status = "Unknown" } = employee;
	return `${name}: ${salary}, ${status}`;
}

const [firstIT, ...otherIT] = filterByDepartment(updated, "IT");

console.log("Labels:", getLabels(updated));
console.log("Inactive:", filterByStatus(updated, "Inactive"));
console.log("First IT:", firstIT.name, "Other IT:", otherIT.length);
console.log(describeEmployee(findById(updated, 4)));
console.log(describeEmployee(findById(updated, 3)));

//result shape { IT: { count, total }, ... }
function summarizeByDepartment(list) {
	return list.reduce((summary, { department, salary }) => {
		const current = summary[department] ?? { count: 0, total: 0 };

		return {
			...summary,
			[department]: { count: current.count + 1, total: current.total + salary },
		};
	}, {});
}

//validate conditions
function hasInactive(list) {
	return list.some((employee) => employee.status === "Inactive");
}

function allEarnAtLeast(list, minimum) {
	return list.every((employee) => employee.salary >= minimum);
}

function renderSummary(list) {
	const summaryList = document.querySelector("#summary");
	summaryList.replaceChildren();

	Object.entries(summarizeByDepartment(list)).forEach(([department, { count, total }]) => {
		const item = document.createElement("li");
		item.textContent = `${department}: ${count} employees, PKR ${formatSalary(total)}`;
		summaryList.append(item);
	});
}

console.log("Any inactive:", hasInactive(updated));
console.log("All earn 50,000+:", allEarnAtLeast(updated, 50000));
renderSummary(updated);

//spread makes only a shallow copy
function demoShallowCopy() {
	const original = { name: "Ali", address: { city: "Lahore" } };
	const shallow = { ...original };
	shallow.name = "Ahmed";
	shallow.address.city = "Karachi";
	console.log("Shallow:", original.name, original.address.city);

	const nestedCopy = { ...original, address: { ...original.address, city: "Multan" } };
	console.log("Nested spread:", original.address.city, nestedCopy.address.city);

	const deep = structuredClone(original);
	deep.address.city = "Quetta";
	console.log("Deep:", original.address.city, deep.address.city);
}

//problems caused by direct mutation
function demoMutation() {
	const team = ["Ali"];
	const sameTeam = team;
	sameTeam.push("Sara");
	console.log("Shared reference:", team.length, team === sameTeam);

	const salaries = [90000, 70000];
	const sorted = [...salaries].sort((a, b) => a - b);
	console.log("Safe sort:", salaries.join(), "|", sorted.join());

	salaries.sort((a, b) => a - b);
	console.log("After mutating sort:", salaries.join());
}

demoShallowCopy();
demoMutation();

render(updated);
