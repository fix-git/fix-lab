<a name="fix-lab"></a>

<div align="center">

<img src="./docs/assets/fix-lab.webp" width="100%" alt="fix-lab — a little robot running a color experiment in space" />

**أداتان للمتصفح وخمس إضافات للبوتات**  
Two browser tools and five bot plugins

[**العربية**](#العربية) &nbsp; · &nbsp; [**English**](#english)

[![GitHub stars](https://img.shields.io/github/stars/fix-git/fix-lab?style=flat&logo=github&labelColor=171b32&color=86efcd)](https://github.com/fix-git/fix-lab/stargazers)
[![GitHub forks](https://img.shields.io/github/forks/fix-git/fix-lab?style=flat&logo=github&labelColor=171b32&color=bca5ff)](https://github.com/fix-git/fix-lab/forks)
[![MIT license](https://img.shields.io/badge/license-MIT-89dfff?labelColor=171b32)](./LICENSE)

<a href="https://github.com/fix-git/fix-lab/raw/refs/heads/main/tools/explorer.1.zip"><img src="./docs/assets/explorer.svg" width="208" alt="Download Explorer 1 (ZIP)" /></a>
<a href="https://github.com/fix-git/fix-lab/raw/refs/heads/main/tools/orbit.3.5.zip"><img src="./docs/assets/orbit.svg" width="208" alt="Download Orbit 3.5 (ZIP)" /></a>
<a href="./plugins_social/README.md"><img src="./docs/assets/plugins.svg" width="208" alt="Browse the five Node.js plugins" /></a>

![JavaScript](https://img.shields.io/badge/JavaScript-171b32?logo=javascript)
![HTML5](https://img.shields.io/badge/HTML5-171b32?logo=html5)
![CSS](https://img.shields.io/badge/CSS-171b32?logo=css&logoColor=89dfff)
![Node.js](https://img.shields.io/badge/Node.js-171b32?logo=nodedotjs&logoColor=86efcd)

</div>

<div dir="rtl">

## العربية

### أدوات المتصفح

حمّل الأداة وفكّ الضغط عن المجلد كاملًا، ثم افتح ملف HTML في متصفحك. تعمل الأداتان دون خادم محلي.

**[تحميل Explorer 1](https://github.com/fix-git/fix-lab/raw/refs/heads/main/tools/explorer.1.zip) · مستكشف الألوان**

افتح `index.html` وأدخل `#36E4BC`. ستجد القيمة `rgb(54, 228, 188)` في تبويب صيغ CSS. افتح **التباين** لمقارنة وضوح النص الأبيض والأسود على هذا اللون، أو **التناغم** لاختيار ألوان تتماشى معه.

**[تحميل Orbit 3.5](https://github.com/fix-git/fix-lab/raw/refs/heads/main/tools/orbit.3.5.zip) · إدارة مستودعات GitHub**

افتح `orbit.html` وانتقل إلى **الإعداد**. أدخل رمز وصول شخصيًا من GitHub واضغط **تحقق**، ثم اختر المستودع. يمكنك رفع مجلد، وتعديل الملفات، ومتابعة طلبات السحب والبلاغات والإصدارات.

> [!IMPORTANT]
> يحتاج Orbit إلى اتصال بالإنترنت. احتفظ برمز الوصول لنفسك واحذفه من أي لقطة شاشة قبل مشاركتها.

[دليل الأداتين](./tools/README.md)

### إضافات البوت

اختر الإضافة التي تحتاجها واربطها ببوت متوافق مع Node.js. يفتح اسم كل منصة ملف الإضافة، ويعرض الجدول أمرًا واحدًا لكل منها.

| الإضافة | الأمر ووظيفته |
| --- | --- |
| [Facebook](./plugins_social/facebook.js) | `fbdl` لتنزيل فيديو من رابط |
| [Instagram](./plugins_social/instagram.js) | `انستا` لاستخراج الوسائط من رابط |
| [Pinterest](./plugins_social/pinterest.js) | `بنترست` للبحث بالكلمات أو فتح رابط منشور |
| [Spotify](./plugins_social/spotify.js) | `سبوتي` للبحث عن أغنية |
| [YouTube](./plugins_social/youtube.js) | `yt` لعرض الجودات واختيار إحداها للتنزيل |

<details>
<summary><strong>ما الذي يحتاجه البوت لتشغيل الإضافات؟</strong></summary>

تحتاج هذه الإضافات إلى بوت مضيف لا يتضمّنه المستودع. راجع طريقة تسجيل الأوامر في بوتك ووفّر الملفات التي تستوردها الإضافة أو عدّل مساراتها.

- تعتمد إضافتا فيسبوك وإنستغرام على `../core/theme.js`.
- تعتمد إضافتا سبوتيفاي ويوتيوب على `../services/interactive.js`.
- تستخدم إضافة بنترست حزمتَي `axios` و`@whiskeysockets/baileys`، وتستخدم إضافة سبوتيفاي `axios` و`jimp`.
- قد تحتاج إلى `yt-dlp` أو `ffmpeg` أو `curl` في مسار تشغيل البوت حسب الإضافة.

</details>

[دليل الإضافات والأوامر](./plugins_social/README.md) · [الإبلاغ عن مشكلة](https://github.com/fix-git/fix-lab/issues/new)

</div>

## English

### Browser tools

Download a ZIP, extract the entire folder and open the HTML file in your browser. Both tools have Arabic interfaces and run without a local server.

**[Download Explorer 1](https://github.com/fix-git/fix-lab/raw/refs/heads/main/tools/explorer.1.zip) · Color explorer**

Open `index.html` and enter `#36E4BC`. The CSS tab shows `rgb(54, 228, 188)`. Use **التباين** (contrast) to compare black and white text against the color, or **التناغم** (harmony) to find matching colors.

**[Download Orbit 3.5](https://github.com/fix-git/fix-lab/raw/refs/heads/main/tools/orbit.3.5.zip) · GitHub project manager**

Open `orbit.html`. In **الإعداد** (setup), enter a GitHub personal access token and click **تحقق** (verify), then select a repository. You can upload a folder, edit files and manage pull requests, issues and releases.

> [!IMPORTANT]
> Orbit needs an internet connection. Keep your token private and remove it from screenshots before sharing them.

[Read the tools guide](./tools/README.md)

### Bot plugins

Pick a plugin to integrate into a compatible Node.js bot. Each platform links to its source file. The table shows one supported command per plugin.

| Plugin | Command and action |
| --- | --- |
| [Facebook](./plugins_social/facebook.js) | `fbdl` downloads a linked video |
| [Instagram](./plugins_social/instagram.js) | `انستا` extracts media from a link |
| [Pinterest](./plugins_social/pinterest.js) | `pinterest` searches by keyword or opens a Pin |
| [Spotify](./plugins_social/spotify.js) | `spotify` searches for a track |
| [YouTube](./plugins_social/youtube.js) | `yt` lists video qualities for download |

<details>
<summary><strong>What does my bot need?</strong></summary>

The host bot is not included. Check how your bot registers commands and supply the missing modules or adapt the imports.

- Facebook and Instagram import `../core/theme.js`.
- Spotify and YouTube import `../services/interactive.js`.
- Pinterest uses `axios` and `@whiskeysockets/baileys`. Spotify uses `axios` and `jimp`.
- Depending on the plugin, make `yt-dlp`, `ffmpeg` or `curl` available on the bot’s `PATH`.

</details>

[Plugin guide and commands](./plugins_social/README.md) · [Report an issue](https://github.com/fix-git/fix-lab/issues/new)

---

<div align="center">

**[FIX](https://github.com/fix-git) · [MIT License](./LICENSE)**

طُوّرت المشاريع بمساعدة الذكاء الاصطناعي، وروجعت واختُبرت يدويًا.  
Built with AI, reviewed and tested by hand.

[العودة للأعلى ↑](#fix-lab) · [Back to top ↑](#fix-lab)

</div>
