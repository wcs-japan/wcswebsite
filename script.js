const ROLE_INFO = {
  "メイン": {
    className: "role-main",
    targetId: "role-main"
  },
  "Website": {
    className: "role-website",
    targetId: "role-website"
  },
  "SNS": {
    className: "role-sns",
    targetId: "role-sns"
  }
};

const members = [
  { name: "飯島牡丹", roles: ["メイン", "Website"], photo: "" },
  { name: "森下綾水", roles: ["メイン"], photo: "" },
  { name: "岡下璃子", roles: ["メイン"], photo: "" },
  { name: "国沢怜奈", roles: ["メイン"], photo: "" },
  { name: "佐々木初", roles: ["Website"], photo: "" },
  { name: "松本佳菜子", roles: ["メイン"], photo: "" },
  { name: "佐藤真凛", roles: ["メイン", "SNS"], photo: "" },
  { name: "前田和花", roles: ["SNS"], photo: "" },
  { name: "萩原健登", roles: ["Website"], photo: "" },
  { name: "広瀬直喜", roles: ["Website"], photo: "" },
  { name: "山口蓮奈", roles: ["メイン", "SNS"], photo: "" },
  { name: "堤梨絵", roles: ["メイン"], photo: "" },
  { name: "高橋祐希", roles: ["メイン", "Website"], photo: "" },
  { name: "堤美音", roles: ["SNS"], photo: "" }
];

const membersGrid = document.getElementById("members-grid");

function createRoleBadge(role) {
  const info = ROLE_INFO[role];
  const className = info ? `role-badge ${info.className}` : "role-badge";

  if (info && info.targetId) {
    return `<a href="#${info.targetId}" class="${className}">${role}</a>`;
  }

  return `<span class="${className}">${role}</span>`;
}

function createMemberCard(member) {
  const photoHtml = member.photo
    ? `<img src="${member.photo}" alt="${member.name}" />`
    : `<span>写真</span>`;

  const rolesHtml = member.roles.map(createRoleBadge).join("");

  return `
    <article class="member-card">
      <div class="member-photo">${photoHtml}</div>
      <h3 class="member-name">${member.name}</h3>
      <div class="member-roles">${rolesHtml}</div>
    </article>
  `;
}

if (membersGrid) {
  membersGrid.innerHTML = members.map(createMemberCard).join("");
}
