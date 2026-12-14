
const allNewsList = document.getElementById("all-news-list");

function renderNews(lang = "ja") {
  const localizedNews = getLocalizedNews(lang);

  allNewsList.innerHTML = localizedNews.map((news) => `
    <a href="news-detail.html?id=${news.id}" class="news-item">
      <span class="news-date">${news.date}</span>
      <span class="news-title">${news.title}</span>
      <i class="fa-solid fa-chevron-right"></i>
    </a>
  `).join("");
}

renderNews(localStorage.getItem("wcs-language") || "ja");

document.addEventListener("languageChanged", (event) => {
  renderNews(event.detail.language);
});
