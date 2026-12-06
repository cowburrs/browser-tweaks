export default defineContentScript({
  matches: ['*://*.youtube.com/*'],
  runAt: 'document_start',
  main() {
    const style = document.createElement('style');
    // style.textContent = '.ytSuggestionComponentPersonalizedSuggestion { display: none !important; }';
    //
    style.textContent = '.ytSearchboxComponentSuggestionsContainer { display: none !important; }';
    document.documentElement.appendChild(style);
  },
});
