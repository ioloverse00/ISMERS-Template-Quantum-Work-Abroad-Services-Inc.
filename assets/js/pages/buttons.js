document.querySelectorAll('.alert-custom-close').forEach(button => {
    button.addEventListener('click', () => button.parentElement.remove());
});

const alertExamples = {
    success: ['Profile saved', 'Your profile information is up to date.'],
    error: ['Upload failed', 'Check your connection and try uploading the file again.'],
    warning: ['Session ending soon', 'Save your changes before signing out.'],
    info: ['Report ready', 'Your monthly report is available in Downloads.'],
    confirm: ['Submit application?', 'You will need to contact support to make changes after submission.'],
    delete: ['Delete this record?', 'This action permanently removes the selected record.']
};

document.querySelectorAll('[data-alert-demo]').forEach(button => {
    button.addEventListener('click', async () => {
        const type = button.dataset.alertDemo;
        const [title, message] = alertExamples[type];
        const choice = type === 'confirm' || type === 'delete';
        const accepted = await (choice
            ? QuantumAlert.confirm({ type, title, message })
            : QuantumAlert[type](title, message));
        const result = document.getElementById('alert-result');
        result.classList.remove('d-none');
        const action = choice ? 'confirmed' : type === 'error' ? 'retry selected' : 'acknowledged';
        result.textContent = button.textContent.trim() + ' preview ' + (accepted ? action : 'dismissed') + '.';
    });
});
