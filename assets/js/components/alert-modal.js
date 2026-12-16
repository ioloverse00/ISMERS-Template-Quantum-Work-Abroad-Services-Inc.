/* Load after bootstrap.bundle.min.js. Each dialog resolves after focus is restored. */
window.QuantumAlert = (() => {
    const variants = {
        success: ['check-circle-fill', 'success', 'OK'],
        error: ['x-circle-fill', 'danger', 'Try Again'],
        warning: ['exclamation-triangle-fill', 'warning', 'Understood'],
        info: ['info-circle-fill', 'primary', 'Got It'],
        confirm: ['question-circle-fill', 'primary', 'Confirm'],
        delete: ['trash3-fill', 'danger', 'Delete']
    };

    function show({ type, title, message, confirmText, cancelText }) {
        const [icon, tone, label] = variants[type];
        const choice = type === 'confirm' || type === 'delete';
        const opener = document.activeElement;
        const element = document.createElement('div');
        element.className = 'modal fade quantum-alert';
        element.tabIndex = -1;
        element.setAttribute('aria-labelledby', 'quantum-alert-title');
        element.setAttribute('aria-describedby', 'quantum-alert-message');
        element.innerHTML = `
            <div class="modal-dialog modal-dialog-centered modal-dialog-scrollable">
                <div class="modal-content border-0 text-center">
                    <div class="modal-body p-4">
                        <button type="button" class="btn-close position-absolute top-0 end-0 m-3"
                                data-bs-dismiss="modal" aria-label="Close"></button>
                        <span class="quantum-alert-icon bg-${tone}-subtle text-${tone}-emphasis" aria-hidden="true">
                            <i class="bi bi-${icon}"></i>
                        </span>
                        <h2 class="h5 fw-bold mt-3" id="quantum-alert-title"></h2>
                        <p class="text-muted mb-0" id="quantum-alert-message"></p>
                    </div>
                    <div class="d-flex flex-wrap justify-content-center gap-2 px-3 pb-4">
                        <button type="button" class="btn-custom btn-custom-light" data-bs-dismiss="modal"></button>
                        <button type="button" class="btn-custom btn btn-${tone}"></button>
                    </div>
                </div>
            </div>`;
        element.querySelector('h2').textContent = title;
        element.querySelector('p').textContent = message;
        const [cancel, accept] = element.querySelectorAll('.btn-custom');
        cancel.hidden = !choice;
        cancel.textContent = cancelText || 'Cancel';
        accept.textContent = confirmText || label;
        document.body.append(element);
        const modal = new bootstrap.Modal(element);
        return new Promise(resolve => {
            let accepted = false;
            element.addEventListener('shown.bs.modal', () => {
                (choice ? cancel : accept).focus();
                accept.addEventListener('click', () => {
                    accepted = true;
                    modal.hide();
                }, { once: true });
            }, { once: true });
            element.addEventListener('hidden.bs.modal', () => {
                modal.dispose();
                element.remove();
                opener?.focus({ preventScroll: true });
                resolve(accepted);
            }, { once: true });
            modal.show();
        });
    }

    // Serialize requests so the focus traps and backdrops never overlap.
    let pending = Promise.resolve();
    function enqueue(options) {
        const result = pending.then(() => show(options));
        pending = result.catch(() => {});
        return result;
    }

    const notice = type => (title, message, confirmText) => enqueue({ type, title, message, confirmText });
    return {
        success: notice('success'),
        error: notice('error'),
        warning: notice('warning'),
        info: notice('info'),
        confirm: options => enqueue({ ...options, type: options.type === 'delete' ? 'delete' : 'confirm' })
    };
})();
