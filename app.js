const scripts = {
  bus: `大家好，我是今天的徒步领队。今天我的职责是控制路线和节奏，确保大家安全、有序地完成活动。今天路线大约 X 公里，累计爬升 X 米，预计徒步 X 小时。请大家记住三点：不超过主领队，不落在尾队后；岔路口和休息点等齐再走；身体不适、想离队拍照或上厕所，第一时间告诉工作人员。`,
  warmup: `大家先不要急着出发，先到这边集合。我们现在做三件事：点名确认人数，检查鞋带、水和手机，然后做 8 分钟动态热身。今天前半段有上坡，下坡对膝盖和脚踝要求更高，动作不用做到很大，身体热起来就可以。`,
  trail: `下一段路约 X 分钟，路况是 X。大家短步慢走，不用追前面的人；下坡不要跑，脚踩实再换重心。我们会在前方岔路口等齐，任何人停下拍照或处理装备，都请告诉旁边队友或工作人员。`,
  summary: `今天大家辛苦了，我们全员安全完成了这次徒步。今天路线大约 X 公里，累计爬升 X 米，实际用时 X 小时。过程中大家在岔路口、下坡和休息点都很配合，这是团队徒步最重要的部分。回去后建议补水、轻柔拉伸，膝盖或脚踝明显疼痛请及时休息或就医。`
};

const toast = document.querySelector(".toast");
let toastTimer;

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2200);
}

document.querySelectorAll(".copy-script").forEach((button) => {
  button.addEventListener("click", async () => {
    const script = scripts[button.dataset.script];
    try {
      await navigator.clipboard.writeText(script);
      showToast("话术已复制，可以粘贴到活动执行群或备忘录。");
    } catch {
      showToast("浏览器限制了复制权限，请手动选中文案复制。");
    }
  });
});

const filterButtons = document.querySelectorAll(".filter-button");
const resourceCards = document.querySelectorAll(".resource-card");

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;

    filterButtons.forEach((item) => item.classList.remove("active"));
    button.classList.add("active");

    resourceCards.forEach((card) => {
      const categories = card.dataset.category.split(" ");
      const visible = filter === "all" || categories.includes(filter);
      card.classList.toggle("hidden", !visible);
    });
  });
});

const checks = document.querySelectorAll('.checklist-grid input[type="checkbox"]');
const progressText = document.querySelector("#progressText");
const progressBar = document.querySelector("#progressBar");

function updateProgress() {
  const total = checks.length;
  const done = Array.from(checks).filter((check) => check.checked).length;
  const percent = total ? (done / total) * 100 : 0;
  progressText.textContent = `${done} / ${total} 已完成`;
  progressBar.style.width = `${percent}%`;
}

checks.forEach((check) => check.addEventListener("change", updateProgress));
updateProgress();

const navToggle = document.querySelector(".nav-toggle");
const mobileNav = document.querySelector(".mobile-nav");

navToggle.addEventListener("click", () => {
  const open = mobileNav.classList.toggle("open");
  navToggle.setAttribute("aria-expanded", String(open));
});

mobileNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    mobileNav.classList.remove("open");
    navToggle.setAttribute("aria-expanded", "false");
  });
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    mobileNav.classList.remove("open");
    navToggle.setAttribute("aria-expanded", "false");
  }
});
