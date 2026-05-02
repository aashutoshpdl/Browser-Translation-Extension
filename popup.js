document.addEventListener('DOMContentLoaded', () => {
  const apiKeyInput = document.getElementById('apiKey');
  const srcLangSelect = document.getElementById('srcLang');
  const tgtLangSelect = document.getElementById('tgtLang');
  const saveBtn = document.getElementById('saveBtn');
  const translateBtn = document.getElementById('translateBtn');
  const statusDiv = document.getElementById('status');

  // Load saved settings
  chrome.storage.local.get(['tmtApiKey', 'tmtSrcLang', 'tmtTgtLang'], (result) => {
    if (result.tmtApiKey) apiKeyInput.value = result.tmtApiKey;
    if (result.tmtSrcLang) srcLangSelect.value = result.tmtSrcLang;
    if (result.tmtTgtLang) tgtLangSelect.value = result.tmtTgtLang;
  });

  saveBtn.addEventListener('click', () => {
    const apiKey = apiKeyInput.value;
    const srcLang = srcLangSelect.value;
    const tgtLang = tgtLangSelect.value;

    if (srcLang === tgtLang) {
      statusDiv.style.color = 'red';
      statusDiv.textContent = 'Source and target languages must be different.';
      return;
    }

    chrome.storage.local.set({
      tmtApiKey: apiKey,
      tmtSrcLang: srcLang,
      tmtTgtLang: tgtLang
    }, () => {
      statusDiv.style.color = 'green';
      statusDiv.textContent = 'Settings saved!';
      setTimeout(() => statusDiv.textContent = '', 2000);
    });
  });

  translateBtn.addEventListener('click', () => {
    chrome.tabs.query({active: true, currentWindow: true}, (tabs) => {
      chrome.tabs.sendMessage(tabs[0].id, {action: "translatePage"});
    });
  });
});
