function encodeText() {
  const input = document.getElementById("input-text").value;
  const resultBox = document.getElementById("result-text");

  if (input.trim() === "") {
    resultBox.textContent = "Vui lòng nhập nội dung trước!";
    return;
  }

  // Mã hóa chuỗi hỗ trợ cả tiếng Việt có dấu sang Base64
  const encoded = btoa(unescape(encodeURIComponent(input)));
  resultBox.textContent = "Chuỗi mã hóa: " + encoded;
}