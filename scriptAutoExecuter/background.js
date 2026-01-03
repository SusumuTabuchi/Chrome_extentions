chrome.runtime.onInstalled.addListener(() => {
  console.log('Extension installed');
});

chrome.action.onClicked.addListener((tab) => {
  if (tab.url.includes('nhentai')) {
    chrome.scripting.executeScript({
      target: { tabId: tab.id },
      files: ['content.js']
    });
  }

  if (tab.url.includes('youtube.com')) {
    chrome.scripting.executeScript({
      target: { tabId: tab.id },
      files: ['youtube.js']
    });
  }
});
