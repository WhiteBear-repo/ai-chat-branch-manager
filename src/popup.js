// popup.js

// ============ 通信相关（之前学的） ============

async function getCurrentTab() {
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  return tab;
}

async function sendToContentScript(message) {
  const tab = await getCurrentTab();
  return new Promise((resolve) => {
    chrome.tabs.sendMessage(tab.id, message, (response) => {
      if (chrome.runtime.lastError) {
        resolve({ error: chrome.runtime.lastError.message });
      } else {
        resolve(response);
      }
    });
  });
}

function showResult(text, isError = false) {
  const resultDiv = document.getElementById("result");
  resultDiv.textContent = text;
  resultDiv.style.display = "block";
  resultDiv.style.backgroundColor = isError ? "#ffebee" : "#f0f0f0";
  resultDiv.style.color = isError ? "#c62828" : "#333";
  setTimeout(() => {
    resultDiv.style.display = "none";
  }, 3000);
}

// 按钮：变蓝色
document.getElementById("btnBlue").addEventListener("click", async () => {
  const response = await sendToContentScript({
    action: "changeColor",
    color: "#e3f2fd",
  });
  showResult(response?.status || "已改变颜色");
});

// 按钮：变绿色
document.getElementById("btnGreen").addEventListener("click", async () => {
  const response = await sendToContentScript({
    action: "changeColor",
    color: "#e8f5e9",
  });
  showResult(response?.status || "已改变颜色");
});

// 按钮：获取页面标题
document.getElementById("btnGetTitle").addEventListener("click", async () => {
  const response = await sendToContentScript({ action: "getTitle" });
  showResult(`页面标题：${response?.title || "获取失败"}`);
});

// ============ 存储相关（新学的） ============

// 保存数据
document.getElementById("btnSave").addEventListener("click", async () => {
  const input = document.getElementById("noteInput");
  const text = input.value.trim();

  if (!text) {
    showResult("请输入要保存的文字", true);
    return;
  }

  // 保存到 chrome.storage
  await chrome.storage.local.set({
    myNote: text,
    lastSavedTime: Date.now(),
  });

  showResult(`✓ 已保存: "${text}"`);
  input.value = ""; // 清空输入框
});

// 读取数据
document.getElementById("btnLoad").addEventListener("click", async () => {
  // 从 chrome.storage 读取
  const result = await chrome.storage.local.get(["myNote", "lastSavedTime"]);

  if (result.myNote) {
    const date = result.lastSavedTime
      ? new Date(result.lastSavedTime).toLocaleTimeString()
      : "未知";
    showResult(`📝 保存的内容: "${result.myNote}"\n⏰ 保存时间: ${date}`);
  } else {
    showResult("没有找到保存的数据", true);
  }
});

// 删除数据
document.getElementById("btnDelete").addEventListener("click", async () => {
  // 删除指定的数据
  await chrome.storage.local.remove("myNote");
  showResult("✓ 已删除保存的数据");
});
