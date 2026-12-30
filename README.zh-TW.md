# 跨 Agent 專案執行規範（`harness-guideline`）

[English](./README.md) | **繁體中文**

> **版本**：`v2026.12`（2026年12月版）· 查看 [CHANGELOG.md](./CHANGELOG.md) · [SECURITY.md](./SECURITY.md)

這是一套給 **Antigravity**、**dsh** 與 **Cursor** 共用的**單一真相來源（Single Source of Truth）**，核心採用**可迭代的三部曲迴圈**：

> **Make it work（先跑通）→ Make it right（再做對）→（按需）Make it fast（最後提速）**

不需要把 60 多個重裝工程 Skill 全塞進全域，本專案刻意拆成三層：
- **1 份極薄全域 Rule**（`templates/global-rule.md`，約 16 行），含小任務逃生口。
- **1 個輕量路由 Skill**（`skills/project-lifecycle/SKILL.md`），讓全域 metadata 維持極小。
- **3 份純 Markdown 劇本**（`phases/`），任何 Agent 與人類都能直接讀，每次只讀當下那一部。

## 迭代原則（不是瀑布流）
- **每個新專案或新功能切片**，各自跑一次輕量迴圈：**`01-make-it-work` → `02-make-it-right`（含回歸驗證）**。
- 只有當已驗證的流程**變慢、燒額度，或重複 ≥ 3 次**，才進入 **`03-make-it-fast`**。

## 目錄結構

```text
harness-guideline/
├── README.md                              # 總覽與安裝指南（English）
├── README.zh-TW.md                        # 總覽與安裝指南（繁體中文）
├── CHANGELOG.md                           # 版本紀錄（vYYYY.MM）
├── SECURITY.md                            # 安全與 Prompt-Injection 防護清單
├── .gitignore                             # 防止誤提交 .env / 金鑰 / 暫存檔
├── AGENTS.md                              # 跨工具瘦身總入口（< 60 行）
│
├── templates/
│   ├── global-rule.md                     # 常駐極薄全域 Rule（約 15 行）
│   └── project-init/                      # 開新專案必建的 3 個狀態檔範本
│       ├── GOAL.md                        # 目標、非目標、驗收標準
│       ├── TODO.md                        # 目前切片、待辦清單與交接備註
│       └── DONE.md                        # 已驗證紀錄 + 1 行決策/踩坑 Notes
│
├── skills/
│   └── project-lifecycle/
│       └── SKILL.md                       # 單一路由 Skill -> 指向 3 部曲
│
├── phases/                                # 純 Markdown 3 部曲劇本
│   ├── 01-make-it-work.md                 # 對齊 + 最小藍圖 + 最小垂直切片
│   ├── 02-make-it-right.md                # 實測證據 + 回歸驗證 + unslop + 安全發布
│   └── 03-make-it-fast.md                 # 按需提速：降級路由、hooks、/swarm、回顧
│
├── references/
│   └── antigravity-exm7777-notes.md       # @EXM7777 工作流與 hooks 筆記
│
└── .cursor/
    └── rules/
        └── agent-ref.mdc                  # Cursor 薄轉接規則
```

---

## 安裝指南

### 步驟 1：Clone 專案（建議釘選版本 Tag）

```bash
git clone --branch v2026.12 https://github.com/lkc0317/harness-guideline.git
cd harness-guideline
```

### 步驟 2：接入你的 Agent 工具

#### 方案 A — Antigravity（全域 Skill ＋ 極薄全域 Rule）
1. 將 `skills/project-lifecycle` 裝進 `~/.agents/skills/`：

**Windows（PowerShell）：**
```powershell
# 建議（穩定）：直接複製
Copy-Item -Recurse ".\skills\project-lifecycle" "$HOME\.agents\skills\project-lifecycle"

# 替代方案（自動同步）：建立 Junction（拉取更新前請先 git diff 審查）
New-Item -ItemType Junction -Path "$HOME\.agents\skills\project-lifecycle" -Target "$PWD\skills\project-lifecycle"
```

**macOS / Linux：**
```bash
# 複製
cp -r ./skills/project-lifecycle ~/.agents/skills/project-lifecycle

# 或建立 Symlink
ln -s "$(pwd)/skills/project-lifecycle" ~/.agents/skills/project-lifecycle
```

2. *（選用 — 開新專案/新功能自動生效）* 將 `templates/global-rule.md` 複製到 `~/.gemini/config/rules/project-lifecycle-gate.md`。

#### 方案 B — Antigravity（僅單一專案）
```bash
mkdir -p /path/to/your-project/.agents/skills
cp -r ./skills/project-lifecycle /path/to/your-project/.agents/skills/project-lifecycle
```

#### 方案 C — Cursor
將 `.cursor/rules/agent-ref.mdc` 複製到目標專案的 `.cursor/rules/`（亦可把 `templates/global-rule.md` 貼進 Cursor 的 User Rules）。

#### 方案 D — dsh / 其他 CLI Agent
啟動時指向本地 clone 的 `AGENTS.md`，或在目標專案的 `AGENTS.md` 加上這 2 行指標：

```markdown
Follow the shared 3-act playbook at `<path-to-harness-guideline>/AGENTS.md`.
Read only the active act under `phases/01-make-it-work.md` .. `03-make-it-fast.md`.
```

### 步驟 3：驗證安裝
在任意專案詢問 Agent：
- *「開始一個新功能切片，寫程式前先讀取第一部 `01-make-it-work.md`。」*
- 確認 Agent 只讀取 `01-make-it-work.md`，沒有把其他階段全部倒出來。

### 步驟 4：安全更新
```bash
git fetch --tags
git diff v2026.12..origin/main
git checkout <new-tag>
```

---

## 安全與 Public Repo 維護原則
- 絕不提交 `.env`、API Key、Token、私有網址或個人本機路徑。
- 讓 `AGENTS.md` 保持在 **60 行以內**；詳細 SOP 放進 `phases/`、領域 Skill 或 `references/`。
- 完整安全清單請見 [SECURITY.md](./SECURITY.md)。
