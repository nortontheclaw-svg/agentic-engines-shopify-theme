document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('[data-ae-workflow-section]').forEach((section) => {
    const buttons = Array.from(section.querySelectorAll('[data-ae-workflow-tab]'));
    const panels = Array.from(section.querySelectorAll('[data-ae-workflow-panel]'));

    if (!buttons.length || !panels.length) return;

    const activate = (targetId) => {
      buttons.forEach((button) => {
        const isActive = button.getAttribute('data-ae-workflow-tab') === targetId;
        button.setAttribute('aria-selected', isActive ? 'true' : 'false');
      });

      panels.forEach((panel) => {
        panel.classList.toggle('is-active', panel.getAttribute('data-ae-workflow-panel') === targetId);
      });
    };

    buttons.forEach((button) => {
      button.addEventListener('click', () => activate(button.getAttribute('data-ae-workflow-tab')));
    });

    const activeButton = buttons.find((button) => button.getAttribute('aria-selected') === 'true') || buttons[0];
    activate(activeButton.getAttribute('data-ae-workflow-tab'));
  });
});
