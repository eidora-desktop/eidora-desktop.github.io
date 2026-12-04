(() => {
  const bibtex = document.getElementById('bibtex');
  const status = document.getElementById('citation-status');
  const copyButton = document.getElementById('copy-bibtex');
  document.getElementById('citation-actions').hidden = false;

  copyButton.addEventListener('click', async () => {
    status.textContent = '';
    try {
      await navigator.clipboard.writeText(bibtex.value + '\n');
      status.textContent = 'Copied. This entry is a placeholder.';
    } catch {
      bibtex.focus();
      bibtex.select();
      status.textContent = 'Text selected. Press Ctrl+C or ⌘C to copy.';
    }
  });

  document.getElementById('download-bibtex').addEventListener('click', () => {
    const file = new Blob([bibtex.value + '\n'], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(file);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'eidora-citation-placeholder.bib';
    document.body.append(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    status.textContent = 'Placeholder .bib file prepared.';
  });
})();
