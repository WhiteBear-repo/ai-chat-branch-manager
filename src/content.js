// content.js - 这个脚本会自动注入到网页中
console.log("我的插件已注入到这个页面！");

// 修改页面背景色试试
document.body.style.backgroundColor = "#f0f9ff";

// 在页面右上角添加一个提示框
const box = document.createElement("div");
box.textContent = "插件正在运行 🚀";
box.style.cssText = `
  position: fixed;
  top: 10px;
  right: 10px;
  background: #10a37f;
  color: white;
  padding: 8px 16px;
  border-radius: 8px;
  font-size: 14px;
  z-index: 9999;
  font-family: sans-serif;
`;
document.body.appendChild(box);

// content.js - 修正版

// 监听来自 popup 的消息
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  console.log("content 收到消息:", request);

  if (request.action === "changeColor") {
    // 改变页面背景色
    document.body.style.backgroundColor = request.color;
    sendResponse({ status: "颜色已改为 " + request.color });
  } else if (request.action === "getTitle") {
    // 返回页面标题
    sendResponse({ title: document.title });
  } else {
    sendResponse({ error: "未知操作" });
  }

  return true; // 重要：表示会异步响应
});

console.log("content script 已加载，等待消息...");
