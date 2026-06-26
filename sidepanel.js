const commandList = document.querySelector("#command-list");
const status = document.querySelector("#status");

commandList.addEventListener("click", async (event) => {
  const button = event.target.closest(
    "button[data-command]"
  );

  if (!button) {
    return;
  }

  const command = button.dataset.command;

  try {
    const [tab] = await chrome.tabs.query({
      active: true,
      currentWindow: true
    });

    if (!tab?.id) {
      status.textContent = "No active tab found.";
      return;
    }

    const response = await chrome.tabs.sendMessage(tab.id, {
      type: "SET_CHAT_TEXT",
      text: command
    });

    status.textContent = response?.ok
      ? `Placed ${command}`
      : response?.error ?? "Could not update the chat box.";
  } catch (error) {
    status.textContent =
      "Open or refresh a Twitch page, then try again.";

    console.error(error);
  }
});