
// Enrollment Trends (Line Chart)
new Chart(document.getElementById('enrollmentChart'), {
    type: 'line',
    data: {
        labels: ['Jan', 'Mar', 'May', 'Jul', 'Sep', 'Nov'],
        datasets: [{
            label: 'Students',
            data: [1500, 2200, 2100, 2400, 2600, 2800],
            borderColor: '#da34da',
            backgroundColor: 'rgba(218, 52, 218, 0.1)',
            fill: true,
            tension: 0.4
        }]
    },
    options: { responsive: true, maintainAspectRatio: false }
});
// Weekly Activity (Bar Chart)
new Chart(document.getElementById('activityChart'), {
    type: 'bar',
    data: {
        labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
        datasets: [{
            label: 'Logins',
            data: [1800, 2100, 2300, 2000, 1900, 800, 600],
            backgroundColor: '#3b82f6'
        }, {
            label: 'Submissions',
            data: [400, 500, 600, 550, 480, 150, 100],
            backgroundColor: '#10b981'
        }]
    },
    options: { responsive: true, maintainAspectRatio: false }
});
// Course Completion (Horizontal Bar)
new Chart(document.getElementById('completionChart'), {
    type: 'bar',
    data: {
        labels: ['Comp Sci', 'Math', 'Physics', 'English', 'History'],
        datasets: [{
            label: 'Rate %',
            data: [85, 92, 80, 95, 88],
            backgroundColor: '#f59e0b',
            indexAxis: 'y'
        }]
    },
    options: { responsive: true, maintainAspectRatio: false }
});
// Department Distribution (Pie Chart)
new Chart(document.getElementById('deptChart'), {
    type: 'pie',
    data: {
        labels: ['CS', 'Math', 'Sciences', 'Arts', 'Humanities'],
        datasets: [{
            data: [27, 22, 24, 9, 18],
            backgroundColor: ['#3b82f6', '#10b981', '#a78bfa', '#ef4444', '#f59e0b']
        }]
    },
    options: { responsive: true, maintainAspectRatio: false }
});
