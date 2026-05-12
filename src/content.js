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
