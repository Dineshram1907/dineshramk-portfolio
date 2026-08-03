/* ==========================================================================
   MODAL MANAGER (Accessibility Focus Trap & Body Lock)
   ========================================================================== */

let activeModal = null;
let previousFocusedElement = null;

export function openModal(modalId, onOpen = null) {
  const modal = document.getElementById(modalId);
  if (!modal) return;

  previousFocusedElement = document.activeElement;
  activeModal = modal;

  modal.classList.add('active');
  modal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';

  const closeBtn = modal.querySelector('.modal-close-btn');
  if (closeBtn) closeBtn.focus();

  if (onOpen) onOpen(modal);

  document.addEventListener('keydown', handleKeyDown);
}

export function closeModal() {
  if (!activeModal) return;

  activeModal.classList.remove('active');
  activeModal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';

  if (previousFocusedElement && typeof previousFocusedElement.focus === 'function') {
    previousFocusedElement.focus();
  }

  activeModal = null;
  document.removeEventListener('keydown', handleKeyDown);
}

function handleKeyDown(e) {
  if (e.key === 'Escape') {
    closeModal();
  }
}
