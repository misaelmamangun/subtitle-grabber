
let subtitleSet = new Set();

chrome.webRequest.onCompleted.addListener(
  (details) => {

    const url = details.url.toLowerCase();

    if (
      url.includes(".vtt") ||
      url.includes(".srt") ||
      url.includes(".ass") ||
      url.includes(".sub") ||
      url.includes(".m3u8")
    ) {

      subtitleSet.add(details.url);

      chrome.storage.local.set({
        subtitles: Array.from(subtitleSet)
      });

    }

  },
  { urls: ["<all_urls>"] }
);
