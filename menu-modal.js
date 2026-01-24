// モーダル要素を取得
const modal = document.getElementById("modal");
const modalImage = document.getElementById("modal-image");
const closeButton = document.querySelector(".modal-close");

// メニュー画像をクリックしたらモーダル表示
document.querySelectorAll(".menu-item img").forEach(img => {
  img.addEventListener("click", () => {
    modalImage.src = img.src;
    modal.classList.add("active");
  });
});

// ×ボタンで閉じる
closeButton.addEventListener("click", () => {
  modal.classList.remove("active");
});

// 背景クリックで閉じる
modal.addEventListener("click", (e) => {
  if (e.target === modal) {
    modal.classList.remove("active");
  }
});
