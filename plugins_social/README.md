<div align="center">

# 🌐 Social Plugins

### `plugins_social` — Social Media & Media Utilities

![Folder Status](https://img.shields.io/badge/plugins__social-5%20plugins-16a34a?style=for-the-badge&logo=javascript&logoColor=white)
![Runtime](https://img.shields.io/badge/Runtime-Node.js-43853d?style=for-the-badge&logo=node.js&logoColor=white)
![Language](https://img.shields.io/badge/Language-JavaScript-f7df1e?style=for-the-badge&logo=javascript&logoColor=222)

**مركز إضافات التواصل الاجتماعي والوسائط** · **Social media and media plugins collection**

</div>

---

# 🇸🇦 العربية

## نبذة عن المجلد

يحتوي مجلد `plugins_social` على إضافات JavaScript مسؤولة عن التعامل مع محتوى منصات التواصل الاجتماعي والوسائط. يضم المجلد حالياً **5 إضافات**، وكل إضافة موجودة في ملف مستقل.

## محتويات المجلد

| الملف | المنصة | الوظيفة |
|---|---|---|
| `facebook.js` | Facebook | تحميل مقاطع الفيديو من روابط فيسبوك المدعومة. |
| `instagram.js` | Instagram | استخراج وتنزيل الوسائط من روابط إنستغرام عبر خدمة SaveFrom. |
| `pinterest.js` | Pinterest | البحث عن محتوى Pinterest وتنزيل الصور ومقاطع الفيديو. |
| `spotify.js` | Spotify / YouTube | البحث عن الموسيقى والتعامل مع نتائج الوسائط وتنزيل الصوت وفق آلية الإضافة. |
| `youtube.js` | YouTube | فحص الفيديو وعرض الجودات المتاحة ثم تنزيل الجودة المختارة. |

## تفاصيل الإضافات

### 1. Facebook — `facebook.js`
- يستقبل رابط فيديو من Facebook أو `fb.watch`.
- يستخدم أداة `yt-dlp` لاستخراج الفيديو وتنزيله.
- يرسل الفيديو إلى المحادثة بصيغة MP4.
- يتضمن مهلة زمنية للتنزيل وحداً أقصى لحجم الملف قدره 100 MB.
- ينظف الملفات المؤقتة بعد انتهاء العملية.

**الأوامر:** `fbdl`، `fbvideo`، `فيديوفيس`.

### 2. Instagram — `instagram.js`
- يتعامل مع روابط Instagram.
- يعتمد على خدمة SaveFrom (`savefromins.com`) لاستخراج رابط الوسائط.
- يتعرف على صيغ الصور والفيديو والصوت من ترويسة الملف.
- يستخدم أدوات تنزيل خارجية وملفات مؤقتة لمعالجة الوسائط.

**الأمر:** `انستا <رابط Instagram>`.

### 3. Pinterest — `pinterest.js`
- يدعم البحث عن محتوى Pinterest.
- يتعامل مع روابط Pins المباشرة.
- يحتوي على مسارات لتنزيل الصور ومقاطع الفيديو.
- يستخدم `axios` وعمليات معالجة خارجية للوسائط.

**الأوامر:** `بنترست`، `بينترست`، `بينتر`، `pinterest`، `بنترست_فيديو`، `بينترست_فيديو`.

### 4. Spotify — `spotify.js`
- يحتوي على وظائف للبحث عن الموسيقى عبر Spotify.
- يتعامل مع نتائج الوسائط وإرسال الملفات الصوتية.
- يستخدم `axios` و`Jimp` وأدوات نظام لمعالجة بعض مراحل العمل.

**اسم الإضافة:** `سبوتي`  
**Aliases:** `spotify`، `سبوتيفاي`.

### 5. YouTube — `youtube.js`
- يستخرج معلومات الفيديو والجودات المتاحة باستخدام `yt-dlp`.
- يعرض قائمة تفاعلية لاختيار جودة التنزيل.
- يدعم الجودات التي يتم اكتشافها من بيانات الفيديو، حتى 2160p.
- يستخدم ذاكرة مؤقتة للاحتفاظ باختيارات الجودة لفترة محدودة.
- يرفض قوائم التشغيل والبث المباشر وفق الفحوص الموجودة في الملف.

**اسم الإضافة:** `يوتيوب`  
**Aliases:** `youtube`، `yt`.

## متطلبات التشغيل والملاحظات

- تشغيل المشروع باستخدام إصدار Node.js متوافق مع بقية البوت.
- تثبيت حزم JavaScript التي تستوردها الملفات، مثل `axios` و`jimp` عند الحاجة.
- بعض الإضافات تعتمد على برامج خارجية؛ من أمثلتها `yt-dlp` و`curl` و`ffmpeg` بحسب مسار التنفيذ.
- يجب أن تكون البرامج الخارجية متاحة في `PATH` الخاص ببيئة تشغيل البوت.
- تعتمد بعض الوظائف على خدمات أو واجهات خارجية؛ لذلك قد يتأثر عملها بتغيّر تلك الخدمات أو قيود الوصول.
- لا يضمن وجود الإضافة وحده نجاح التنزيل لكل رابط؛ فالنتيجة تعتمد على دعم المصدر وتوفر المحتوى.

## بنية المجلد

```text
plugins_social/
├── facebook.js
├── instagram.js
├── pinterest.js
├── spotify.js
├── youtube.js
└── README.md
```

---

# 🇬🇧 English

## About

The `plugins_social` directory contains JavaScript plugins for working with social-media content and media files. It currently includes **five standalone plugins**, with each integration maintained in its own file.

## Directory contents

| File | Platform | Purpose |
|---|---|---|
| `facebook.js` | Facebook | Downloads supported Facebook video links. |
| `instagram.js` | Instagram | Extracts and downloads media from Instagram links through SaveFrom. |
| `pinterest.js` | Pinterest | Searches Pinterest content and downloads images and videos. |
| `spotify.js` | Spotify / YouTube | Provides music search and media-result/audio handling workflows. |
| `youtube.js` | YouTube | Inspects videos, lists available qualities, and downloads the selected quality. |

## Plugin details

### 1. Facebook — `facebook.js`
- Accepts supported Facebook and `fb.watch` video URLs.
- Uses `yt-dlp` to extract and download video media.
- Sends the result to the chat as MP4.
- Defines a download timeout and a maximum buffer size of 100 MB.
- Removes temporary files after processing.

**Commands:** `fbdl`, `fbvideo`, `فيديوفيس`.

### 2. Instagram — `instagram.js`
- Handles Instagram URLs.
- Uses the SaveFrom service (`savefromins.com`) to resolve media links.
- Detects image, video, and audio formats from file signatures.
- Uses external download utilities and temporary files during media processing.

**Command:** `انستا <Instagram URL>`.

### 3. Pinterest — `pinterest.js`
- Includes Pinterest content search functionality.
- Handles direct Pin URLs.
- Provides separate image and video download flows.
- Uses `axios` and external media-processing utilities.

**Commands:** `بنترست`, `بينترست`, `بينتر`, `pinterest`, `بنترست_فيديو`, `بينترست_فيديو`.

### 4. Spotify — `spotify.js`
- Includes Spotify music-search functionality.
- Handles media results and audio-file delivery.
- Uses `axios`, `Jimp`, and system utilities in parts of its workflow.

**Plugin name:** `سبوتي`  
**Aliases:** `spotify`, `سبوتيفاي`.

### 5. YouTube — `youtube.js`
- Uses `yt-dlp` to retrieve video information and available formats.
- Displays an interactive quality-selection menu.
- Supports detected video qualities up to 2160p.
- Uses an in-memory cache for temporary quality selections.
- Rejects playlists and live streams according to the checks implemented in the file.

**Plugin name:** `يوتيوب`  
**Aliases:** `youtube`, `yt`.

## Runtime requirements and notes

- Run under a Node.js version compatible with the main bot project.
- Install the JavaScript packages imported by the plugins, such as `axios` and `jimp`, where required.
- Some workflows depend on external executables, including `yt-dlp`, `curl`, and `ffmpeg`.
- Make sure required executables are available through the bot process `PATH`.
- Some features rely on third-party services or APIs and may be affected by service changes or access restrictions.
- Having a plugin installed does not guarantee that every URL can be downloaded; support depends on the source and media availability.

## Directory structure

```text
plugins_social/
├── facebook.js
├── instagram.js
├── pinterest.js
├── spotify.js
├── youtube.js
└── README.md
```

---

<div align="center">

**Maintained as part of the bot's social-media plugin collection.**  
**مجموعة إضافات التواصل الاجتماعي والوسائط الخاصة بالبوت.**

</div>
