const CHAT_INPUT_SELECTOR =
  '[data-a-target="chat-input"][contenteditable="true"]';

chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.type !== "SET_CHAT_TEXT") {
    return;
  }

  const editor = document.querySelector(CHAT_INPUT_SELECTOR);

  if (!editor) {
    sendResponse({
      ok: false,
      error: "Chat input not found."
    });

    return;
  }

  const text = String(message.text ?? "");

  editor.focus();

  const selection = window.getSelection();
  const range = document.createRange();

  range.selectNodeContents(editor);
  selection.removeAllRanges();
  selection.addRange(range);

  // Let Slate/Twitch register the selection.
  document.dispatchEvent(
    new Event("selectionchange", {
      bubbles: true
    })
  );

  // Insert through Slate's beforeinput handler instead of directly
  // changing the DOM.
  editor.dispatchEvent(
    new InputEvent("beforeinput", {
      bubbles: true,
      cancelable: true,
      inputType: "insertText",
      data: text
    })
  );

  

  /*
   * Uncomment this block when you want the extension
   * to actually press the Chat button.
   *
   */
  setTimeout(() => {
    const sendButton = document.querySelector(
      '[data-a-target="chat-send-button"]'
    );

    if (!sendButton) {
      console.error("Chat send button not found.");
      return;
    }

    sendButton.click();
  }, 100);

  sendResponse({ ok: true });
});