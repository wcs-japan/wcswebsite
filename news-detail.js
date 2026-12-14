
const params = new URLSearchParams(window.location.search);
const newsId = params.get("id");

const detail = document.getElementById("news-detail");

function renderNewsDetail(lang = "ja") {
  const news = getLocalizedNews(lang).find(
    (item) => item.id === newsId
  );

  if (news) {
    document.title = `${news.title} | White Coat Society Japan`;

    detail.innerHTML = `
      <p class="detail-date">${news.date}</p>

      <h1 class="detail-title">${news.title}</h1>

      <div class="detail-line"></div>

      <div class="detail-content">
        ${news.content}
      </div>
    `;
  } else {
    const message =
      lang === "en"
        ? "Article not found."
        : "お知らせが見つかりませんでした。";

    document.title = `${message} | White Coat Society Japan`;

    detail.innerHTML = `
      <h1 class="detail-title">${message}</h1>
    `;
  }
}

renderNewsDetail(localStorage.getItem("wcs-language") || "ja");

document.addEventListener("languageChanged", (event) => {
  renderNewsDetail(event.detail.language);
});
