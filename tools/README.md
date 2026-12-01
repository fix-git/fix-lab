<div align="center">

# 🛠️ Tools

### `tools` — Web Utilities & Project Tools

![Folder Status](https://img.shields.io/badge/tools-2%20tools-16a34a?style=for-the-badge&logo=javascript&logoColor=white)
![Runtime](https://img.shields.io/badge/Runtime-Browser-0ea5e9?style=for-the-badge&logo=googlechrome&logoColor=white)
![Language](https://img.shields.io/badge/Language-HTML%2FCSS%2FJS-f7df1e?style=for-the-badge&logo=javascript&logoColor=222)

**مركز الأدوات المساعدة والمشاريع** · **Web utilities and project tools collection**

</div>

---

# 🇸🇦 العربية

## نبذة عن المجلد

يحتوي مجلد `tools` على أدوات ويب مستقلة مبنية بـ HTML و CSS و JavaScript. يضم المجلد حالياً **أداتين**، كل أداة في مجلدها الخاص مع إصدار محدد.

## محتويات المجلد

| المجلد | الإصدار | الوظيفة |
|---|---|---|
| `explorer/` | 1 | مستكشف صيغ الألوان — تحويل وعرض الألوان بصيغ متعددة مع تحليل التباين والتناغم. |
| `orbit/` | 3.5 | أداة رفع وإدارة مشاريع GitHub — رفع ملفات، تحكم عن بُعد، طلبات سحب، بلاغات، وإصدارات. |

## تفاصيل الأدوات

### 1. Explorer — `explorer/` (إصدار 1)
- أداة ويب لاستكشاف وتحويل صيغ الألوان.
- تدعم إدخال الألوان بصيغ: HEX · RGB(A) · HSL(A) · HSV(A) · HWB · CMYK · أسماء ألوان CSS.
- تعرض نتائج منظمة في تبويبات: صيغ CSS، صيغ علمية، قيم إضافية، درجات الشفافية، التباين، والتناغم اللوني.
- تتضمن منتقي ألوان أصلي وشريط تحكم في الشفافية وأمثلة سريعة.
- واجهة عربية بالكامل مع اتجاه RTL.

**الملفات الرئيسية:** `index.html`، `script.js`، `style.css`.

### 2. Orbit — `orbit/` (إصدار 3.5)
- أداة ويب لرفع المشاريع وإدارتها على GitHub بدون سيرفر وسيط.
- تعتمد على GitHub Personal Access Token (صلاحية `repo`) وتعمل بالكامل من المتصفح.
- تدعم رفع الملفات والمجلدات (بما في ذلك وضع ZIP)، وتصفح المستودع وتحرير الملفات ونسخها ونقلها وحذفها.
- تتضمن إدارة طلبات السحب (Pull Requests) والبلاغات (Issues) والإصدارات (Releases).
- تحتوي على سجل أحداث مباشر وإعدادات لحفظ المفتاح مؤقتاً في المتصفح.
- مبنية بشكل معياري عبر عدة ملفات JavaScript (core، api، upload، remote، editor، repos، community).

**الملفات الرئيسية:** `orbit.html`، مجلد `js/`، مجلد `css/`، وملفات الشعار.

## متطلبات التشغيل والملاحظات

- تشغيل الأدوات يتم مباشرة في المتصفح (فتح ملف HTML).
- لا تحتاج إلى خادم أو تثبيت Node.js لتشغيلها.
- Orbit تتطلب اتصالاً بالإنترنت وصلاحية الوصول إلى GitHub API عبر توكن شخصي.
- المفتاح في Orbit يُحفظ اختيارياً في تخزين المتصفح فقط (لمدة 30 يوماً عند التفعيل).
- يُفضّل استخدام Fine-grained Token مقيّد بمستودع واحد عند حفظ المفتاح.
- Explorer تعمل بالكامل دون اتصال بعد تحميل الصفحة.

## بنية المجلد

```text
tools/
├── explorer/                 # إصدار 1
│   ├── index.html
│   ├── script.js
│   └── style.css
├── orbit/                    # إصدار 3.5
│   ├── orbit.html
│   ├── logo.svg
│   ├── logo-icon.svg
│   ├── footer.jpg
│   ├── orbit.css
│   ├── orbit-icons.css
│   ├── css/
│   │   ├── orbit.css
│   │   └── orbit-icons.css
│   └── js/
│       ├── api.js
│       ├── community.js
│       ├── core.js
│       ├── editor.js
│       ├── remote.js
│       ├── repos.js
│       └── upload.js
└── README.md
```

---

# 🇬🇧 English

## About

The `tools` directory contains standalone web utilities built with HTML, CSS, and JavaScript. It currently includes **two tools**, each in its own folder with a specific version.

## Directory contents

| Folder | Version | Purpose |
|---|---|---|
| `explorer/` | 1 | Color format explorer — converts and displays colors in multiple formats with contrast and harmony analysis. |
| `orbit/` | 3.5 | GitHub project upload and management tool — file upload, remote control, pull requests, issues, and releases. |

## Tool details

### 1. Explorer — `explorer/` (Version 1)
- Web tool for exploring and converting color formats.
- Supports input in: HEX · RGB(A) · HSL(A) · HSV(A) · HWB · CMYK · CSS named colors.
- Organizes results into tabs: CSS formats, scientific formats, extra values, alpha variants, contrast, and color harmony.
- Includes a native color picker, alpha slider, and quick example chips.
- Fully Arabic RTL interface.

**Main files:** `index.html`, `script.js`, `style.css`.

### 2. Orbit — `orbit/` (Version 3.5)
- Web tool for uploading and managing projects on GitHub without an intermediate server.
- Uses a GitHub Personal Access Token (`repo` scope) and runs entirely in the browser.
- Supports uploading files and folders (including ZIP mode), browsing the repository, editing, copying, moving, and deleting files.
- Includes management of Pull Requests, Issues, and Releases.
- Features a live event log and optional token persistence in browser storage.
- Modular architecture across multiple JavaScript files (core, api, upload, remote, editor, repos, community).

**Main files:** `orbit.html`, `js/` directory, `css/` directory, and logo assets.

## Runtime requirements and notes

- Tools run directly in the browser by opening the HTML file.
- No server or Node.js installation is required to run them.
- Orbit requires an internet connection and a valid GitHub Personal Access Token.
- The token in Orbit is stored optionally in browser storage only (30-day TTL when enabled).
- Prefer a Fine-grained Token restricted to a single repository when remembering the token.
- Explorer works fully offline after the page is loaded.

## Directory structure

```text
tools/
├── explorer/                 # Version 1
│   ├── index.html
│   ├── script.js
│   └── style.css
├── orbit/                    # Version 3.5
│   ├── orbit.html
│   ├── logo.svg
│   ├── logo-icon.svg
│   ├── footer.jpg
│   ├── orbit.css
│   ├── orbit-icons.css
│   ├── css/
│   │   ├── orbit.css
│   │   └── orbit-icons.css
│   └── js/
│       ├── api.js
│       ├── community.js
│       ├── core.js
│       ├── editor.js
│       ├── remote.js
│       ├── repos.js
│       └── upload.js
└── README.md
```

---

<div align="center">

**Maintained as part of the project's tools collection.**  
**مجموعة الأدوات المساعدة الخاصة بالمشروع.**

</div>
