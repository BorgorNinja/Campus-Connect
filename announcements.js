/**
 * Function to add a new announcement item to the list
 * @param {string} text - The content of the announcement
 */
function postAnnouncement(text) {
    const list = document.querySelector('.announcement-list');
    const newItem = document.createElement('div');
    newItem.className = 'announcement-item';
    newItem.innerHTML = `<p>${text}</p>`;
    
    // Add to the top of the list
    list.prepend(newItem);
}

// Example usage: 
// postAnnouncement("New system update scheduled for midnight tonight.");