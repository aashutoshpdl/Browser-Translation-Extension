async function translateText(text, apiKey, srcLang, tgtLang) {
  if (!text || !text.trim() || text.trim().length < 2) return text;
  
  // Basic sentence splitting (for better translation accuracy as per API)
  const sentences = text.match(/[^.!?]+[.!?]*/g) || [text];
  let translatedText = "";
  
  for (let sentence of sentences) {
    if (!sentence.trim()) {
      translatedText += sentence;
      continue;
    }
    try {
      const response = await new Promise((resolve) => {
        chrome.runtime.sendMessage({
          action: "fetchTranslation",
          apiKey: apiKey,
          text: sentence.trim(),
          srcLang: srcLang,
          tgtLang: tgtLang
        }, resolve);
      });
      
      if (response && response.success && response.data.message_type === "SUCCESS" && response.data.output) {
        const data = response.data;
        // Keep original trailing/leading spaces
        const leadingSpaceMatch = sentence.match(/^\s*/);
        const trailingSpaceMatch = sentence.match(/\s*$/);
        const leadingSpace = leadingSpaceMatch ? leadingSpaceMatch[0] : "";
        const trailingSpace = trailingSpaceMatch ? trailingSpaceMatch[0] : "";
        translatedText += leadingSpace + data.output + trailingSpace;
      } else {
        if (response && !response.success) {
            console.error("Translation error", response.error);
        }
        translatedText += sentence;
      }
    } catch (e) {
      console.error("Translation communication error", e);
      translatedText += sentence;
    }
  }
  return translatedText;
}

async function translateNode(node, apiKey, srcLang, tgtLang) {
  if (node.nodeType === Node.TEXT_NODE) {
    const originalText = node.textContent;
    if (originalText.trim() !== '') {
      node.textContent = originalText + " ⏳"; // loading indicator
      const translated = await translateText(originalText, apiKey, srcLang, tgtLang);
      node.textContent = translated;
    }
  } else {
    // Avoid translating script, style, noscript tags
    if (node.tagName === 'SCRIPT' || node.tagName === 'STYLE' || node.tagName === 'NOSCRIPT' || node.tagName === 'CODE') {
      return;
    }
    const children = Array.from(node.childNodes);
    for (let child of children) {
      await translateNode(child, apiKey, srcLang, tgtLang);
    }
  }
}

chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === "translatePage") {
    chrome.storage.local.get(['tmtApiKey', 'tmtSrcLang', 'tmtTgtLang'], async (result) => {
      if (!result.tmtApiKey) {
        alert("Please set your TMT API key in the extension popup.");
        return;
      }
      if (result.tmtSrcLang === result.tmtTgtLang) {
        alert("Source and target languages cannot be the same.");
        return;
      }
      
      const apiKey = result.tmtApiKey;
      const srcLang = result.tmtSrcLang || 'en';
      const tgtLang = result.tmtTgtLang || 'ne';
      
      // Translate the body
      await translateNode(document.body, apiKey, srcLang, tgtLang);
    });
  }
});
