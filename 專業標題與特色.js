let gold = Number(localStorage.getItem('gold') || 0);

// 核心：每秒自動執行的地方，你之後的自動打怪就寫在這
setInterval(() => {
  gold += 1; // 之後改成你的 atk 計算
  localStorage.setItem('gold', gold); // 自動存檔，關掉網頁再開還在
  document.getElementById('gold').innerText = `金幣: ${gold}`;
}, 1000);

document.getElementById('attackBtn').onclick = () => {
  gold += 10;
}