document.querySelector('.export-btn').addEventListener('click', () => {
    alert("Audit log exported as CSV successfully!");
});

// You can also use this to search the audit log
document.addEventListener('keyup', (e) => {
    if (e.target.classList.contains('search-input')) {
        const term = e.target.value.toLowerCase();
        const rows = document.querySelectorAll('#auditLogBody tr');
        
        rows.forEach(row => {
            const text = row.innerText.toLowerCase();
            row.style.display = text.includes(term) ? '' : 'none';
        });
    }
});