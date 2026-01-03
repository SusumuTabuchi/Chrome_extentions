// background.js

async function copyToClipboard(text) {

    try {
      await navigator.clipboard.writeText(text);
    } catch(e) {
      console.error(e);
    }

  }

  chrome.action.onClicked.addListener(async (tab) => {

    let tabs = await chrome.tabs.query({});

    let urls = tabs.map(tab => tab.url);

    await copyToClipboard(urls.join('\n'));

  });
