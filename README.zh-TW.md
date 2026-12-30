# 跨 Agent 專案執行規範（`harness-guideline`）

[English](./README.md) | **繁體中文**

> **版本**：`v2026.12.4`（2026年12月版）· [npm](https://www.npmjs.com/package/harness-guideline) · [CHANGELOG.md](./CHANGELOG.md) · [SECURITY.md](./SECURITY.md) · [MIT License](./LICENSE)

一套**自包含（Self-contained）、不綁特定工具與領域**的三部曲工作流，適用於各類 AI Agent（Antigravity、Cursor、Codex、Claude Code、CLI Agents）。

> **Make it work（先跑通）→ Make it right（再做對）→（按需）Make it fast（最後提速）**

- **自包含 Skill 資料夾**：`skills/project-lifecycle/` 內建 `SKILL.md`、3 份劇本與初始化範本（`GOAL.md`、`TODO.md`、`DONE.md`、`global-rule.md`），無論是 `npx skills add` 還是手動複製都能獨立運作。
- **通用、不寫死個人環境**：不包含特定私人 Skill、框架或模型名稱；Act 2 可按需委派給你環境裡已有的領域工具。
- **可迭代迴圈（非瀑布流）**：每個新功能切片各自跑 `01 → 02`（含回歸驗證）；只有已驗證流程變慢、太貴或重複 **3 次以上** 才進入 `03`。

## 目錄結構

```text
harness-guideline/
├── README.md                              # 總覽與安裝指南（English）
├── README.zh-TW.md                        # 總覽與安裝指南（繁體中文）
├── CHANGELOG.md                           # 版本紀錄（vYYYY.MM）
├── SECURITY.md                            # 安全與 Prompt-Injection 防護清單
├── LICENSE                                # MIT License
├── package.json                           # 零依賴 npm 套件設定
├── bin/
│   └── cli.js                             # CLI（`init` / `install-skill`）
├── .gitignore                             # 防止誤提交 .env / 金鑰 / 暫存檔
├── AGENTS.md                              # 跨工具瘦身總入口（< 60 行）
│
├── skills/
│   └── project-lifecycle/                 # 自包含、可直接安裝的 Skill
│       ├── SKILL.md                       # 單一路由 Skill -> 3 部曲
│       ├── phases/                        # 純 Markdown 3 部曲劇本
│       │   ├── 01-make-it-work.md         # 對齊 + 最小藍圖 + 最小垂直切片
│       │   ├── 02-make-it-right.md        # 實測證據 + 回歸檢查 + unslop + 安全發布
│       │   └── 03-make-it-fast.md         # 按需提速：降級路由、hooks、平行化、回顧
│       └── templates/
│           ├── global-rule.md             # 常駐極薄全域 Rule（約 15 行）
│           └── project-init/              # 開新專案必建的 3 個狀態檔範本
│               ├── GOAL.md                # 目標、非目標、驗收標準
│               ├── TODO.md                # 目前切片、待辦清單與交接備註
│               └── DONE.md                # 已驗證紀錄 + 1 行決策/踩坑 Notes
│
├── references/
│   └── antigravity-exm7777-notes.md       # 選讀工作流與 hooks 筆記
│
└── .cursor/
    └── rules/
        └── agent-ref.mdc                  # Cursor 薄轉接規則
```

---

## 安裝指南

### 方案 A — 透過 npm 快速使用（`npx`）
在任意專案一鍵建立 `GOAL.md`、`TODO.md`、`DONE.md`，或直接將 Skill 裝到全域：

```bash
# 在目前專案建立 GOAL.md、TODO.md、DONE.md（已存在檔案會自動跳過）
npx harness-guideline init

# 安裝 project-lifecycle 至 ~/.agents/skills/
npx harness-guideline install-skill
```

*（Windows PowerShell 若封鎖 `.ps1` 腳本，請改用 `npx.cmd`。）*

### 方案 B — 透過 Skills CLI 安裝（`skills.sh`）
因為 `skills/project-lifecycle/` 已完全自包含，也可以直接從 GitHub 安裝：

```bash
npx skills add lkc0317/harness-guideline
```

### 方案 C — 手動 Clone（建議釘選版本 Tag）

```bash
git clone --branch v2026.12.4 https://github.com/lkc0317/harness-guideline.git
cd harness-guideline
```

#### Antigravity（全域 Skill ＋ 選用極薄全域 Rule）
**Windows（PowerShell）：**
```powershell
# 建議（穩定）：複製
Copy-Item -Recurse ".\skills\project-lifecycle" "$HOME\.agents\skills\project-lifecycle"

# 替代方案（自動同步）：Junction（拉取更新前請先 git diff 審查）
New-Item -ItemType Junction -Path "$HOME\.agents\skills\project-lifecycle" -Target "$PWD\skills\project-lifecycle"
```

**macOS / Linux：**
```bash
cp -r ./skills/project-lifecycle ~/.agents/skills/project-lifecycle
# 或 symlink：
ln -s "$(pwd)/skills/project-lifecycle" ~/.agents/skills/project-lifecycle
```

*（選用）* 若要讓新專案／新功能自動套用 3 部曲閘門且不干擾小問答，把 `skills/project-lifecycle/templates/global-rule.md` 複製到 Agent 的全域規則目錄（例如 `~/.gemini/config/rules/project-lifecycle-gate.md`）。

#### Cursor
將 `.cursor/rules/agent-ref.mdc` 複製到目標專案的 `.cursor/rules/`（亦可將 `skills/project-lifecycle/templates/global-rule.md` 貼到 Cursor User Rules）。

#### CLI / 其他 Agent
啟動時指向 `AGENTS.md` 或 `skills/project-lifecycle/SKILL.md`，並只讀取 `skills/project-lifecycle/phases/` 內當下那一部。

### 驗證安裝
在任意專案開啟 Agent 並詢問：
- *「開始一個新功能切片，動手前先讀取第一部 `01-make-it-work.md`。」*
- 確認 Agent 只讀取 `01-make-it-work.md`，並檢查／建立 `GOAL.md`、`TODO.md` 與 `DONE.md`。

### 安全更新
```bash
git fetch --tags
git diff v2026.12.4..origin/main
git checkout <new-tag>
```

---

## 安全與 Public Repo 維護原則
- 絕不提交 `.env`、API Key、Token、私有網址或個人本機路徑。
- 讓 `AGENTS.md` 保持在 **60 行以內**；詳細 SOP 放進 `skills/project-lifecycle/phases/` 或獨立領域 Skill。
- 完整安全清單請見 [SECURITY.md](./SECURITY.md)。
