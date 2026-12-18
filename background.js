// Create the context menu when the extension is installed
chrome.runtime.onInstalled.addListener(() => {
  chrome.contextMenus.create({
    id: "quickNoteSave",
    title: "Save as Note",
    contexts: ["selection"]
  });
});

// Runs when the menu item is clicked
chrome.contextMenus.onClicked.addListener((info, tab) => {
  if (info.menuItemId === "quickNoteSave") {
    const newNote = {
      id: Date.now(),
      text: info.selectionText,
      url: tab.url,
      date: new Date().toLocaleString('en-US'),
      title: tab.title || "Untitled Page"
    };

    // Load existing notes and add the new one
    chrome.storage.local.get({ notes: [] }, (result) => {
      const updatedNotes = [newNote, ...result.notes];
      chrome.storage.local.set({ notes: updatedNotes }, () => {
        console.log("Note saved successfully.");
      });
    });
  }
});