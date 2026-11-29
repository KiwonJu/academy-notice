// 화면 그리기 (보통은 이 파일을 고칠 필요가 없습니다. 내용은 data.js 에서 수정하세요.)
const MENUS = [
  { id: "notice",   name: "공지사항" },
  { id: "progress", name: "진도" },
  { id: "homework", name: "과제" },
  { id: "test",     name: "테스트" },
  { id: "solution", name: "문제 풀이 노트" },
];

const classIds = Object.keys(DATA);

function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

// 본문 안의 http 주소를 자동으로 링크로 바꿈
function linkify(s) {
  return escapeHtml(s).replace(/(https?:\/\/[^\s<]+)/g, '<a href="$1" target="_blank" rel="noopener">$1</a>');
}

function render() {
  const [hashClass, hashMenu] = location.hash.slice(1).split("/");
  const isHome = !classIds.includes(hashClass);
  const cls = isHome ? null : hashClass;
  const menu = MENUS.some(m => m.id === hashMenu) ? hashMenu : MENUS[0].id;

  document.getElementById("classTabs").innerHTML = classIds
    .map(id => `<a href="#${id}/${menu}" class="${id === cls ? "active" : ""}">${escapeHtml(DATA[id].name)}</a>`)
    .join("");

  // 첫 페이지: 반을 고르지 않았을 때
  document.getElementById("home").hidden = !isHome;
  document.getElementById("board").hidden = isHome;
  if (isHome) {
    document.title = "주기원T의 학원 알림";
    return;
  }

  document.getElementById("menu").innerHTML = MENUS
    .map(m => `<a href="#${cls}/${m.id}" class="${m.id === menu ? "active" : ""}">${m.name}</a>`)
    .join("");

  const menuName = MENUS.find(m => m.id === menu).name;
  document.getElementById("pageTitle").textContent = `${DATA[cls].name} · ${menuName}`;
  document.title = `${DATA[cls].name} ${menuName} | 학원 알림`;

  const list = DATA[cls][menu] || [];

  // 진도: 적힌 순서대로, 제목을 누르면 펼쳐지는 목록
  if (menu === "progress") {
    document.getElementById("posts").innerHTML = list.length
      ? list.map(p => `
          <details class="fold">
            <summary>${escapeHtml(p.title)}${p.date ? `<span class="date">${escapeHtml(p.date)}</span>` : ""}</summary>
            <div class="body">${linkify(p.body || "")}</div>
          </details>`).join("")
      : `<p class="empty">아직 등록된 내용이 없습니다.</p>`;
    return;
  }

  const posts = list.slice().sort((a, b) => (b.date || "").localeCompare(a.date || ""));
  document.getElementById("posts").innerHTML = posts.length
    ? posts.map(p => `
        <article class="post">
          <h2>${escapeHtml(p.title)}</h2>
          <div class="date">${escapeHtml(p.date || "")}</div>
          <div class="body">${linkify(p.body || "")}</div>
        </article>`).join("")
    : `<p class="empty">아직 등록된 내용이 없습니다.</p>`;
}

window.addEventListener("hashchange", render);
render();
