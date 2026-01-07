document.querySelectorAll('.save-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        btn.innerText = "Saving...";
        setTimeout(() => {
            btn.innerText = btn.classList.contains('small-save') ? "💾 Save Grading Scale" : "Save All Settings";
            alert("Settings updated successfully!");
        }, 800);
    });
});