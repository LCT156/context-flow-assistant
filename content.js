document.addEventListener('mouseup', () => {
  const selectedText = window.getSelection().toString().trim();
  if (selectedText) {
    console.log('Selected text:', selectedText);
    // TODO: Send this context to the AI helper
  }
});
