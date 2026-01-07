/**
 * Generic Search Filter Function
 * @param {string} inputId - ID of the search box
 * @param {string} tableSelector - CSS selector for the specific table body
 */
function setupSearch(inputId, tableSelector) {
    const searchInput = document.getElementById(inputId);
    const tableBody = document.querySelector(tableSelector);

    searchInput.addEventListener('keyup', () => {
        const filter = searchInput.value.toLowerCase();
        const rows = tableBody.getElementsByTagName('tr');

        Array.from(rows).forEach(row => {
            const text = row.textContent.toLowerCase();
            row.style.display = text.includes(filter) ? '' : 'none';
        });
    });
}

// Initialize Search for both sections
setupSearch('studentSearch', '.roster-section:first-of-type tbody');
setupSearch('facultySearch', '.roster-section:last-of-type tbody');

/**
 * Add User Logic
 */
document.addEventListener('click', (e) => {
    // Check if "+ Add Student" was clicked
    if (e.target.textContent.includes('Add Student')) {
        const id = prompt("Enter Student ID:");
        const name = prompt("Enter Student Name:");
        const program = prompt("Enter Program:");
        const email = prompt("Enter Email:");
        
        if (id && name) {
            const tbody = document.querySelector('.roster-section:first-of-type tbody');
            const newRow = `<tr><td>${id}</td><td>${name}</td><td>${program}</td><td>${email}</td><td>Active</td></tr>`;
            tbody.insertAdjacentHTML('beforeend', newRow);
        }
    }

    // Check if "+ Add Faculty" was clicked
    if (e.target.textContent.includes('Add Faculty')) {
        const id = prompt("Enter Faculty ID:");
        const name = prompt("Enter Name:");
        const dept = prompt("Enter Department:");
        const email = prompt("Enter Email:");

        if (id && name) {
            const tbody = document.querySelector('.roster-section:last-of-type tbody');
            const newRow = `<tr><td>${id}</td><td>${name}</td><td>${dept}</td><td>${email}</td><td>Active</td></tr>`;
            tbody.insertAdjacentHTML('beforeend', newRow);
        }
    }
});