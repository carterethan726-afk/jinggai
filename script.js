/**
 * 个人作品集交互脚本 (纯原生 JavaScript，支持本地双击打开与静态部署)
 * - 作品详情弹窗 (Modal) 数据与交互
 * - 联系方式一键复制（兼容 HTTPS Clipboard API 与本地 file:// 回退方案）
 * - 深色 / 浅色主题切换
 * - 移动端折叠导航菜单
 */

// ============================================================================
// 1. 精选作品详情数据（可在此直接修改你的真实项目经历与封面图路径）
// ============================================================================
const PROJECTS_DATA = {
  "project-1": {
    category: "01 · AI 短剧全流程制作",
    title: "AI 短剧 01：《井盖与肥鯮》",
    coverClass: "cover-gradient-1",
    imageUrl: "./images/drama1-cover.jpeg",
    gallery: [
      { src: "./images/drama1-cover.jpeg", alt: "第一幕：开场" },
      { src: "./images/drama1-scene2.jpeg", alt: "第二幕：肥鯮掏刀" },
      { src: "./images/drama1-scene8.jpeg", alt: "第八幕：拿下肥鯮" },
      { src: "./images/drama1-end.jpeg", alt: "终幕：包饺子" }
    ],
    coverHint: "第一幕：开场关键帧",
    background:
      "尝试从零独立完成一部节奏紧凑、笑点连贯的 AI 剧情短剧，核心挑战在于保持两位主角（井盖、肥鯮）与背景乘客在多镜头切换下的外形一致，并将静态分镜顺畅转化为连贯成片。",
    workflow: [
      "角色资产固定：先独立生成『井盖』『肥鯮』『背景乘客』三张标准角色/场景参考图，作为全剧视觉锚点。",
      "9 幕关键帧分镜：依次产出从『开场』『肥鯮掏刀』『肥鯮威胁』『触发草人』到『拿下肥鯮』『终幕包饺子』共 9 张高完成度分镜图。",
      "分段图生视频：按剧情冲突节点拆分为 4 段动态视频分别生成，控制运镜与动作衔接自然。",
      "配乐与成品剪辑：搭配《关羽之歌 (Inst.)》背景音乐完成节奏卡点、字幕与整体成片导出。"
    ],
    tools: ["Gemini", "AI 图像生成", "图生视频模型", "剪辑合成 / BGM 卡点"],
    outcome:
      "独立跑通『角色设定 → 9 幕分镜 → 4 段动态视频 → 完整成片』闭环，积累了多幕剧情连贯性控制与节奏剪辑的实战经验。"
  },
  "project-2": {
    category: "02 · 多角色 AI 短剧制作",
    title: "AI 短剧 02：《魔界宫殿朝堂》",
    coverClass: "cover-gradient-2",
    imageUrl: "./images/drama2-cover.jpg",
    gallery: [
      { src: "./images/drama2-cover.jpg", alt: "第1幕：魔界宫殿" },
      { src: "./images/drama2-scene2.jpeg", alt: "第2幕：开会" },
      { src: "./images/drama2-scene9.jpeg", alt: "第9幕：大胆狗策划" },
      { src: "./images/drama2-scene14.jpeg", alt: "第14幕：奶妈出列" }
    ],
    coverHint: "第 1 幕：魔界宫殿全景",
    background:
      "在第一部作品基础上大幅升级复杂度，挑战『多人朝堂群像 + 多角色对白 + 强情绪转折』的古风玩梗短剧，解决群像站位混乱、音色串戏和动作衔接生硬等常见痛点。",
    workflow: [
      "群像与音色双重锚定：在脚本开头明确 7 名角色（井盖、啪啪丁、花花、奶妈、母鸡、鳗鱼、红狗）的发色、座次与专属年龄段音色，确保跨镜头不串戏。",
      "时间轴分镜表策划：撰写精确到秒的『时间段 | 景别/机位 | 核心动作 | 神态情绪 | 台词』五维分镜脚本，约束仅保留台词与交互音效（如展开卷轴、掀翻桌子）。",
      "18 幕分镜与动态生成：产出 18 张连续剧情画面，结合可灵 (Kling) 等工具生成 6+ 段关键动态镜头（如『众人低头惶恐』『掀桌暴怒』）。",
      "多版本成片优化：输出 24 帧 1080p 标准版与补帧流畅版成片，持续打磨观感与转场节奏。"
    ],
    tools: ["Kling 可灵", "Gemini", "结构化五维分镜表", "视频剪辑与补帧 (1080p)"],
    outcome:
      "成功完成 18 幕、7 角色规模的 AI 剧情短剧，验证了『文本前置约束 + 精确时间轴分镜 + 音效/BGM 解耦』方法能大幅减少废片率并提升成片戏剧张力。"
  },
  "project-3": {
    category: "03 · 工作流沉淀与快速原型",
    title: "AI 短剧分镜脚本与提效工作流",
    coverClass: "cover-gradient-3",
    imageUrl: "./images/drama2-scene2.jpeg",
    gallery: [],
    coverHint: "多角色站位与分镜模板示意",
    background:
      "在连续制作两部 AI 短剧后，发现每次重写角色描述、站位、景别与负面约束会重复耗费大量时间。因此将经验沉淀为可直接复用的标准工作流，并快速搭建个人作品集网页用于集中展示。",
    workflow: [
      "提炼角色设定块：将发色、服饰、站位顺序、性别与年龄段音色打包成统一前置声明，新镜头直接复用。",
      "固化分镜 Prompt 结构：采用『景别/机位 + 核心肢体动作 + 微表情情绪 + 台词 + 音效约束（无背景乐/无字幕）』五要素模板，便于后期自由配乐。",
      "废片控制策略：先用静帧锁定构图与情绪，再拆分为 3～10 秒短片段分段生视频，降低单次生成抽卡成本。",
      "零框架快速部署展示页：借助 Antigravity 与 Gemini 在短时间内搭建纯 HTML/CSS/JS 响应式作品集，支持深浅色切换与作品弹窗预览。"
    ],
    tools: ["Gemini", "Antigravity", "Markdown / Word 分镜模板", "HTML5 / CSS3 / JS"],
    outcome:
      "形成一套从『脑洞梗 → 分镜脚本 → 批量生成 → 展示网页』的可复制闭环方法论，显著提升了单人内容创作与原型验证效率。"
  }
};

// ============================================================================
// 2. DOM 元素引用
// ============================================================================
document.addEventListener("DOMContentLoaded", () => {
  // 自动更新页脚年份
  const yearEl = document.getElementById("currentYear");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // ---------- 主题切换 (深色极简 / 浅色科技) ----------
  const themeToggle = document.getElementById("themeToggle");
  const rootHtml = document.documentElement;

  try {
    const savedTheme = localStorage.getItem("portfolio-theme");
    if (savedTheme === "light" || savedTheme === "dark") {
      rootHtml.setAttribute("data-theme", savedTheme);
    }
  } catch (_) {
    // 本地 file:// 禁用存储时静默忽略
  }

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const current = rootHtml.getAttribute("data-theme") === "light" ? "light" : "dark";
      const next = current === "dark" ? "light" : "dark";
      rootHtml.setAttribute("data-theme", next);
      try {
        localStorage.setItem("portfolio-theme", next);
      } catch (_) {}
    });
  }

  // ---------- 移动端导航菜单展开/收起 ----------
  const menuToggle = document.getElementById("menuToggle");
  const siteNav = document.getElementById("siteNav");

  if (menuToggle && siteNav) {
    menuToggle.addEventListener("click", () => {
      const isOpen = siteNav.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    siteNav.querySelectorAll(".nav-link").forEach((link) => {
      link.addEventListener("click", () => {
        siteNav.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // ---------- 作品详情弹窗 (Modal) ----------
  const modal = document.getElementById("projectModal");
  const modalClose = document.getElementById("modalClose");
  const modalCover = document.getElementById("modalCover");
  const modalCategory = document.getElementById("modalCategory");
  const modalTitle = document.getElementById("modalTitle");
  const modalBackground = document.getElementById("modalBackground");
  const modalWorkflow = document.getElementById("modalWorkflow");
  const modalTools = document.getElementById("modalTools");
  const modalOutcome = document.getElementById("modalOutcome");

  let lastFocusedElement = null;

  function openProjectModal(projectId) {
    const data = PROJECTS_DATA[projectId];
    if (!data || !modal) return;

    lastFocusedElement = document.activeElement;

    // 设置封面或占位符
    modalCover.className = `modal-cover ${data.coverClass || "cover-gradient-1"}`;
    if (data.imageUrl) {
      modalCover.innerHTML = `<img src="${data.imageUrl}" alt="${data.title}" />`;
    } else {
      modalCover.innerHTML = `
        <div class="cover-placeholder">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true">
            <rect x="3" y="3" width="18" height="18" rx="2"></rect>
            <circle cx="8.5" cy="8.5" r="1.5"></circle>
            <path d="M21 15l-5-5L5 21"></path>
          </svg>
          <span>${data.coverHint || "作品封面图占位符"}</span>
        </div>
      `;
    }

    // 填充文本字段
    modalCategory.textContent = data.category;
    modalTitle.textContent = data.title;
    modalBackground.textContent = data.background;
    modalOutcome.textContent = data.outcome;

    // 填充工作流步骤（若有分镜缩略图则一并展示在封面下方）
    const existingGallery = modalCover.parentNode.querySelector(".modal-gallery");
    if (existingGallery) {
      existingGallery.remove();
    }
    if (Array.isArray(data.gallery) && data.gallery.length > 0) {
      const galleryEl = document.createElement("div");
      galleryEl.className = "modal-gallery";
      galleryEl.style.padding = "0 32px";
      data.gallery.forEach((item) => {
        const img = document.createElement("img");
        img.src = item.src;
        img.alt = item.alt || data.title;
        img.title = item.alt || "";
        img.style.cursor = "pointer";
        img.addEventListener("click", () => {
          modalCover.innerHTML = `<img src="${item.src}" alt="${item.alt || data.title}" />`;
        });
        galleryEl.appendChild(img);
      });
      modalCover.insertAdjacentElement("afterend", galleryEl);
    }

    modalWorkflow.innerHTML = "";
    data.workflow.forEach((stepText, idx) => {
      const li = document.createElement("li");
      const numSpan = document.createElement("span");
      numSpan.className = "workflow-step-num";
      numSpan.textContent = String(idx + 1);

      const textSpan = document.createElement("span");
      textSpan.textContent = stepText;

      li.appendChild(numSpan);
      li.appendChild(textSpan);
      modalWorkflow.appendChild(li);
    });

    // 填充工具标签
    modalTools.innerHTML = "";
    data.tools.forEach((toolName) => {
      const chip = document.createElement("span");
      chip.className = "tool-chip";
      chip.textContent = toolName;
      modalTools.appendChild(chip);
    });

    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    modalClose.focus();
  }

  function closeProjectModal() {
    if (!modal || !modal.classList.contains("open")) return;
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    if (lastFocusedElement && typeof lastFocusedElement.focus === "function") {
      lastFocusedElement.focus();
    }
  }

  document.querySelectorAll(".project-card").forEach((card) => {
    const projectId = card.getAttribute("data-project-id");
    card.addEventListener("click", () => openProjectModal(projectId));
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openProjectModal(projectId);
      }
    });
  });

  if (modalClose) {
    modalClose.addEventListener("click", closeProjectModal);
  }

  if (modal) {
    modal.addEventListener("click", (e) => {
      if (e.target === modal) {
        closeProjectModal();
      }
    });
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeProjectModal();
    }
  });

  // ---------- 联系方式一键复制 & Toast 提示 ----------
  const toast = document.getElementById("copyToast");
  const toastMessage = document.getElementById("toastMessage");
  let toastTimer = null;

  function showToast(msg) {
    if (!toast || !toastMessage) return;
    toastMessage.textContent = msg;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove("show");
    }, 2200);
  }

  async function copyTextToClipboard(text) {
    // 优先使用现代 Clipboard API
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
    // 兼容本地直接双击打开 (file://) 的回退复制方案
    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.setAttribute("readonly", "");
    textarea.style.position = "fixed";
    textarea.style.top = "-9999px";
    textarea.style.opacity = "0";
    document.body.appendChild(textarea);
    textarea.select();
    textarea.setSelectionRange(0, textarea.value.length);
    const ok = document.execCommand("copy");
    document.body.removeChild(textarea);
    if (!ok) {
      throw new Error("Copy command failed");
    }
    return true;
  }

  document.querySelectorAll(".btn-copy").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const targetText = btn.getAttribute("data-copy-target") || "";
      const label = btn.getAttribute("data-copy-label") || "内容";
      const textSpan = btn.querySelector(".copy-btn-text");

      try {
        await copyTextToClipboard(targetText);
        btn.classList.add("copied");
        if (textSpan) textSpan.textContent = "已复制";
        showToast(`${label}已复制：${targetText}`);

        setTimeout(() => {
          btn.classList.remove("copied");
          if (textSpan) textSpan.textContent = "一键复制";
        }, 2000);
      } catch (_) {
        showToast(`复制失败，请手动选择复制：${targetText}`);
      }
    });
  });
});
