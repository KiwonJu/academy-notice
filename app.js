// 화면 그리기 (보통은 이 파일을 고칠 필요가 없습니다. 내용은 data.js 에서 수정하세요.)
const MENUS = [
  { id: "notice",   name: "공지사항" },
  { id: "progress", name: "진도" },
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

  // 모바일 왼쪽 메뉴: 반 목록 + 지금 보는 반의 세부 메뉴
  document.getElementById("drawerNav").innerHTML = classIds
    .map(id => {
      const on = id === cls;
      const subs = on
        ? MENUS.map(m => `<a class="d-sub ${m.id === menu ? "active" : ""}" href="#${id}/${m.id}">${m.name}</a>`).join("")
        : "";
      return `<a class="d-class ${on ? "active" : ""}" href="#${id}/${menu}">${escapeHtml(DATA[id].name)}</a>${subs}`;
    })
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

  // 진도·테스트: 적힌 순서대로, 제목을 누르면 펼쳐지는 목록
  if (menu === "progress" || menu === "test") {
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

// 모바일 메뉴 열기/닫기
const drawer = document.getElementById("drawer");
const menuBtn = document.getElementById("menuBtn");
function setDrawer(open) {
  drawer.classList.toggle("open", open);
  document.body.classList.toggle("drawer-open", open);
  menuBtn.setAttribute("aria-expanded", open);
  menuBtn.setAttribute("aria-label", open ? "메뉴 닫기" : "메뉴 열기");
}
menuBtn.addEventListener("click", () => setDrawer(!drawer.classList.contains("open")));
document.getElementById("drawerBackdrop").addEventListener("click", () => setDrawer(false));
document.getElementById("drawerClose").addEventListener("click", () => setDrawer(false));
document.addEventListener("keydown", e => { if (e.key === "Escape") setDrawer(false); });
// 세부 메뉴를 누르면 닫힘 (반 이름을 누르면 열린 채로 세부 메뉴가 펼쳐짐)
document.getElementById("drawerNav").addEventListener("click", e => {
  if (e.target.closest(".d-sub")) setDrawer(false);
});
document.querySelector(".brand").addEventListener("click", () => setDrawer(false));

// 세부 메뉴(공지사항·진도·테스트 등)는 뒤로가기 기록을 쌓지 않음:
// 같은 반 안에서 메뉴를 바꾸면 현재 기록만 교체하고, 반(상단 탭)을 바꿀 때만 기록이 쌓입니다.
function replaceNav(e) {
  const a = e.target.closest("a[href^='#']");
  if (!a || !(a.closest("#menu") || a.classList.contains("d-sub"))) return;
  e.preventDefault();
  history.replaceState(null, "", a.getAttribute("href"));
  render();
}
document.getElementById("menu").addEventListener("click", replaceNav);
document.getElementById("drawerNav").addEventListener("click", replaceNav);

window.addEventListener("hashchange", render);
render();
