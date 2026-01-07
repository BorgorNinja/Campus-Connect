// Selectors
const modal = document.getElementById("courseModal");
const addBtn = document.querySelector(".add-btn");
const closeBtn = document.querySelector(".close-modal");
const courseForm = document.getElementById("courseForm");

// Specifically target the FIRST table body (Courses table)
const courseTableBody = document.querySelector(".provisioning-card:first-of-type tbody");

/* --- Modal Logic --- */
addBtn.addEventListener('click', () => {
    modal.style.display = "block";
});

closeBtn.addEventListener('click', () => {
    modal.style.display = "none";
});

window.addEventListener('click', (event) => {
    if (event.target === modal) {
        modal.style.display = "none";
    }
});

/* --- Form Submission Logic --- */
courseForm.addEventListener('submit', (e) => {
    e.preventDefault();

    // Get values
    const id = document.getElementById("courseId").value;
    const name = document.getElementById("courseName").value;
    const sem = document.getElementById("semester").value;
    const count = document.getElementById("classes").value;

    // Create new row
    const newRow = document.createElement("tr");
    newRow.innerHTML = `
        <td>${id}</td>
        <td>${name}</td>
        <td>${sem}</td>
        <td>${count}</td>
        <td class="action-cell">
            <button class="icon-btn edit-btn"><img src="edit.png" alt="Edit"></button>
            <button class="icon-btn delete-btn"><img src="delete.png" alt="Delete"></button>
        </td>
    `;

    // Append to the correct table
    courseTableBody.appendChild(newRow);

    // Reset and Close
    courseForm.reset();
    modal.style.display = "none";
});

/* --- Global Delete Logic (Event Delegation) --- */
// This handles clicks for existing AND newly added rows
document.addEventListener('click', (e) => {
    // Check if the clicked element (or its parent) is a delete button
    const deleteBtn = e.target.closest('.delete-btn');
    
    if (deleteBtn) {
        const row = deleteBtn.closest('tr');
        if (confirm("Are you sure you want to delete this course?")) {
            row.remove();
        }
    }
});