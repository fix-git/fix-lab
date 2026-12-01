<div align="center">

# 🔬 fix-lab

### Open-source lab · معمل مفتوح المصدر

![Status](https://img.shields.io/badge/status-active-16a34a?style=for-the-badge)
![License](https://img.shields.io/badge/license-MIT-0ea5e9?style=for-the-badge)
![Language](https://img.shields.io/badge/language-JS%20%2F%20HTML%20%2F%20CSS-f7df1e?style=for-the-badge&logo=javascript&logoColor=222)

**بوتات · أدوات مطورين · مشاريع ويب**  
**Bots · Developer tools · Web projects**

Built with AI, reviewed and tested by hand.  
بُنيت بالذكاء الاصطناعي وروجعت واختُبرت يدويًا.

</div>

---

# 🇸🇦 العربية

## نبذة عن المشروع

`fix-lab` معمل مفتوح المصدر يجمع إضافات بوتات وأدوات ويب ومشاريع مساعدة. كل جزء موجود في مجلد مستقل مع توثيق خاص به.

## محتويات المستودع

| المجلد | المحتوى | الوصف |
|---|---|---|
| [`plugins_social/`](./plugins_social/) | 5 إضافات | إضافات التواصل الاجتماعي والوسائط (Facebook، Instagram، Pinterest، Spotify، YouTube). |
| [`tools/`](./tools/) | أداتان | أدوات ويب مستقلة: **Explorer** (مستكشف صيغ الألوان) و**Orbit** (رفع وإدارة مشاريع GitHub). |

## تفاصيل سريعة

### plugins_social
إضافات JavaScript للبوت، كل إضافة في ملف مستقل:
- `facebook.js` — تنزيل فيديوهات فيسبوك
- `instagram.js` — استخراج وسائط إنستغرام
- `pinterest.js` — بحث وتنزيل محتوى Pinterest
- `spotify.js` — بحث موسيقى ونتائج وسائط
- `youtube.js` — فحص الجودات وتنزيل فيديوهات يوتيوب

→ التفاصيل الكاملة في [`plugins_social/README.md`](./plugins_social/README.md)

### tools
أدوات ويب تعمل مباشرة في المتصفح:

| الأداة | الإصدار | الوظيفة |
|---|---|---|
| **Explorer** | 1 | مستكشف صيغ الألوان (HEX، RGB، HSL، CMYK...) مع تباين وتناغم |
| **Orbit** | 3.5 | رفع وإدارة مشاريع GitHub (ملفات، PRs، Issues، Releases) |

→ التفاصيل الكاملة في [`tools/README.md`](./tools/README.md)

## الترخيص

المشروع مرخّص تحت **MIT License**.  
انظر ملف [`LICENSE`](./LICENSE) للتفاصيل.

## ملاحظات عامة

- بعض إضافات `plugins_social` تعتمد على أدوات خارجية مثل `yt-dlp` و`ffmpeg`.
- أدوات مجلد `tools` تعمل في المتصفح بدون سيرفر.
- Orbit تحتاج GitHub Personal Access Token بصلاحية `repo`.

---

# 🇬🇧 English

## About

`fix-lab` is an open-source lab that collects bot plugins, developer tools, and web utilities. Each part lives in its own folder with dedicated documentation.

## Repository contents

| Folder | Contents | Description |
|---|---|---|
| [`plugins_social/`](./plugins_social/) | 5 plugins | Social media and media plugins (Facebook, Instagram, Pinterest, Spotify, YouTube). |
| [`tools/`](./tools/) | 2 tools | Standalone web tools: **Explorer** (color format explorer) and **Orbit** (GitHub project upload & management). |

## Quick overview

### plugins_social
JavaScript bot plugins, one file per integration:
- `facebook.js` — Download Facebook videos
- `instagram.js` — Extract Instagram media
- `pinterest.js` — Search and download Pinterest content
- `spotify.js` — Music search and media results
- `youtube.js` — Inspect qualities and download YouTube videos

→ Full details in [`plugins_social/README.md`](./plugins_social/README.md)

### tools
Browser-based web tools (no server required):

| Tool | Version | Purpose |
|---|---|---|
| **Explorer** | 1 | Color format explorer (HEX, RGB, HSL, CMYK…) with contrast and harmony |
| **Orbit** | 3.5 | GitHub project upload and management (files, PRs, Issues, Releases) |

→ Full details in [`tools/README.md`](./tools/README.md)

## License

This project is licensed under the **MIT License**.  
See the [`LICENSE`](./LICENSE) file for details.

## Notes

- Some `plugins_social` plugins depend on external tools such as `yt-dlp` and `ffmpeg`.
- Tools in the `tools` folder run directly in the browser.
- Orbit requires a GitHub Personal Access Token with the `repo` scope.

---

<div align="center">

**Maintained as an open-source lab.**  
**يُدار كمعمل مفتوح المصدر.**

</div>
