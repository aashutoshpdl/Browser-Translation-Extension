// background.js - service worker

chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === "fetchTranslation") {
    fetch("https://tmt.ilprl.ku.edu.np/lang-translate", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${request.apiKey}`
      },
      body: JSON.stringify({
        text: request.text,
        src_lang: request.srcLang,
        tgt_lang: request.tgtLang
      })
    })
    .then(response => response.json())
    .then(data => sendResponse({success: true, data: data}))
    .catch(error => sendResponse({success: false, error: error.toString()}));
    
    return true; // Keep message channel open for async response
  }
});
