<a name="top"></a>

<div align="center">

<a href="../README.md"><img src="../docs/assets/microscope.webp" width="148" alt="Fix Lab microscope" /></a>

# Social Plugins

**WhatsApp Bots · Media Search**<br/>
**Downloads · Interactive Menus**

<a href="./youtube.js" title="YouTube"><img src="../docs/assets/social/youtube.svg" width="52" height="52" alt="YouTube" /></a>
<a href="./instagram.js" title="Instagram"><img src="../docs/assets/social/instagram.svg" width="52" height="52" alt="Instagram" /></a>
<a href="./facebook.js" title="Facebook"><img src="../docs/assets/social/facebook.svg" width="52" height="52" alt="Facebook" /></a>
<a href="./spotify.js" title="Spotify"><img src="../docs/assets/social/spotify.svg" width="52" height="52" alt="Spotify" /></a>
<a href="./pinterest.js" title="Pinterest"><img src="../docs/assets/social/pinterest.svg" width="52" height="52" alt="Pinterest" /></a>

[![5 plugins](https://img.shields.io/badge/Plugins-5-7c52cd)](#integration)
[![16 commands and aliases](https://img.shields.io/badge/Commands-16_names-149e84)](#commands)
[![License MIT](https://img.shields.io/badge/License-MIT-079d73)](../LICENSE)

![Node.js](https://img.shields.io/badge/Node.js-328045?style=flat-square&logo=nodedotjs&logoColor=white)
![Baileys](https://img.shields.io/badge/Baileys-108746?style=flat-square&logo=whatsapp&logoColor=white)
![Axios](https://img.shields.io/badge/Axios-5A29E4?style=flat-square&logo=axios&logoColor=white)
![Jimp](https://img.shields.io/badge/Jimp-126bb7?style=flat-square)<br/>
![FFmpeg](https://img.shields.io/badge/FFmpeg-08884a?style=flat-square&logo=ffmpeg&logoColor=white)
![yt-dlp](https://img.shields.io/badge/yt--dlp-C82C31?style=flat-square&logo=youtube&logoColor=white)
![curl](https://img.shields.io/badge/curl-146091?style=flat-square&logo=curl&logoColor=white)
![JSZip](https://img.shields.io/badge/JSZip-7751bc?style=flat-square)

[Fix Lab](../README.md)　·　[**العربية**](#العربية)　|　[**English**](#english)　·　[Tools](../tools/README.md)

[Facebook](./facebook.js) · [Instagram](./instagram.js) · [Pinterest](./pinterest.js)<br/>
[Spotify](./spotify.js) · [YouTube](./youtube.js)

</div>

<div dir="rtl">

## العربية

تستقبل هذه الملفات رسائل من بوت موجود وتردّ عبر اتصاله بواتساب. اختر الإضافة المناسبة ثم راجع [طريقة تسجيلها في البوت](#integration). لا يحتوي المجلد على تطبيق بوت كامل أو ملف `package.json`.

<a name="commands"></a>

### دليل الأوامر

النقطة في الأمثلة بادئة الأمر. استبدل ما بين القوسين بالقيمة المطلوبة. يفتح اسم المنصة ملف الإضافة.

| المنصة | مثال |
| --- | --- |
| [Facebook](./facebook.js) | `.fbdl <URL>` |
| [Instagram](./instagram.js) | `.انستا <URL>` |
| [Pinterest](./pinterest.js) | `.pinterest <URL>` |
| [Pinterest](./pinterest.js) | `.بنترست_فيديو شلالات` |
| [Spotify](./spotify.js) | `.سبوتي عمرو دياب` |
| [YouTube](./youtube.js) | `.yt <URL>` |

</div>

> [!TIP]
> للبحث عن فيديوهات بنترست استخدم `بنترست_فيديو` أو `بينترست_فيديو` مع كلمات البحث. الأمر `pinterest` ينتظر رابطًا، وإرسال كلمات فقط إليه لن يعرض نتائج.

<div dir="rtl">

<details>
<summary><strong>كل الأسماء البديلة وحدود التنزيل</strong></summary>

- **فيسبوك** · `fbdl`، `fbvideo`، `فيديوفيس`. يقبل روابط `facebook.com` و`fb.watch`. المهلة 180 ثانية والحد الأقصى للملف 100 MiB.
- **إنستغرام** · `انستا`. أرسل رابط منشور أو Reel من `instagram.com` أو `www.instagram.com`. تعتمد الإضافة على خدمة SaveFromIns لاستخراج الوسائط.
- **بنترست** · `بنترست`، `بينترست`، `بينتر`، `pinterest` للروابط. يحاول استخراج صورة من رابط Pin، ويتعامل مع ملفات الصور والفيديو المباشرة على `pinimg.com`. يعرض بحث الفيديو حتى خمس بطاقات.
- **سبوتيفاي** · `سبوتي`، `سبوتيفاي`، `spotify`. يقبل اسمًا أو رابطًا ويبحث عبر SpotSaver. يطابق العنوان والفنان مع فيديو على YouTube للحصول على الصوت، لذلك قد تختلف النسخة. تعرض قائمة البحث حتى عشر نتائج، وتعرض قائمة الألبوم أو قائمة التشغيل حتى عشرين مسارًا مع خيار تحميل الكل في ZIP.
- **يوتيوب** · `يوتيوب`، `youtube`، `yt`. أرسل رابط HTTPS لفيديو واحد. يعرض الجودات المتاحة حتى 2160p، ويتحقق من حد 64 MiB بعد التنزيل. إذا تجاوز الفيديو الحد اختر جودة أقل. يرفض البث المباشر والنتائج المصنّفة كقوائم تشغيل.

</details>

<a name="integration"></a>

### دمج الإضافات

استخدم بوت Node.js يدعم وحدات ES. ضع الإضافة في مجلد `plugins_social/` بجوار مجلدات البوت، أو عدّل الاستيرادات لتطابق بنية مشروعك. ثبّت الحزم التي تحتاجها في مشروع البوت نفسه.

**١ · إضافات تصدّر دالة**

سجّل الدالة المصدّرة افتراضيًا باستخدام `handler.command`، ثم مرّر الرسالة وسياق الأمر.

- [Facebook](./facebook.js) يستقبل `m` و`{ args, conn, usedPrefix }`. يحتاج إلى `yt-dlp`.
- [Instagram](./instagram.js) يستقبل `m` و`{ conn, text }`. يحتاج إلى `fetch` و`curl`، ويستخدم `ffmpeg` عند دمج الصوت والفيديو. يجلب كودًا من خدمة خارجية ويشغّله باستخدام `node:vm`، لذا راجع هذا الجزء قبل تفعيله في بوتك.
- تستورد الإضافتان `theme` من `../core/theme.js` وتستدعيان `theme.build()`. وفّر هذه الوحدة في البوت.
- [Pinterest](./pinterest.js) يستقبل `m` و`{ conn, text, command }`. يحتاج إلى `axios` و`@whiskeysockets/baileys` و`ffmpeg` للفيديو. يتطلب عرض البطاقات دعم `waUploadToServer` و`relayMessage` على الاتصال.

**٢ · إضافات تصدّر كائنًا**

سجّل `name` و`aliases` لكل من [Spotify](./spotify.js) و[YouTube](./youtube.js)، ثم استدعِ `execute({ message, sock, args })`. تحتاج الرسالة إلى `chatId` و`reply`، ويُستخدم `sender` لتمييز اختيارات المستخدمين عند توفّره.

- وفّر `sendInteractive` و`listButton` من `../services/interactive.js` في مشروع البوت.
- يحتاج Spotify إلى `axios` و`jimp` و`curl`. يحمّل `jszip` عند طلب تنزيل مجموعة كاملة.
- يحتاج YouTube إلى `yt-dlp` و`ffmpeg` لتنزيل الوسائط ودمجها.

### اختبار سريع بعد التسجيل

أرسل أحد الأوامر التالية في محادثة البوت دون رابط أو كلمات بحث. المفترض أن تظهر رسالة الاستخدام قبل أي طلب لتنزيل الوسائط.

</div>

```text
.fbdl
.انستا
.pinterest
.سبوتي
.yt
```

<div dir="rtl">

إذا لم تصل رسالة، تأكّد من أن البوت حمّل الملف وتعرّف على بادئة الأمر. إذا ظهرت المساعدة وفشل التنزيل، راجع البرامج المطلوبة واتصال البوت بمصدر الوسائط.

</div>

> [!IMPORTANT]
> أزرار سبوتيفاي ويوتيوب ترسل أوامر تبدأ بنقطة مثل `.سبوتيفاي dl_0` و`.يوتيوب q_720`. إذا كان بوتك يستخدم بادئة أخرى، راجع معالجة ردود الأزرار. تنتهي صلاحية الاختيارات بعد عشر دقائق، ويمكنك إعادة إرسال الطلب لتجديدها.

## English

These are ES modules for an existing WhatsApp bot. This folder does not include a bot runtime, a package manifest or the host’s shared modules. Each platform links directly to its source.

### Command reference

The examples use a dot prefix. Replace `<URL>` with a supported link.

| Plugin | Usage |
| --- | --- |
| [Facebook](./facebook.js) | `.fbdl <URL>` accepts Facebook and fb.watch links. The timeout is 180 seconds and the file limit is 100 MiB. |
| [Instagram](./instagram.js) | `.انستا <URL>` extracts media from an Instagram post or Reel through SaveFromIns. |
| [Pinterest](./pinterest.js) | `.pinterest <URL>` handles Pin links and direct media. Use `.بنترست_فيديو waterfalls` for up to five video cards. |
| [Spotify](./spotify.js) | `.spotify <query>` accepts a name or Spotify URL. SpotSaver matches the artist and title to a YouTube video, so audio versions can differ. |
| [YouTube](./youtube.js) | `.yt <URL>` lists available qualities up to 2160p for an HTTPS video link. Choose a lower quality if the file exceeds 64 MiB. |

<details>
<summary><strong>All command names and menu limits</strong></summary>

- Facebook · `fbdl`, `fbvideo`, `فيديوفيس`
- Instagram · `انستا`
- Pinterest links · `بنترست`, `بينترست`, `بينتر`, `pinterest`. A Pin page is searched for an image. Direct `pinimg.com` URLs can point to images or video.
- Pinterest video search · `بنترست_فيديو`, `بينترست_فيديو`. Plain keywords with `pinterest` do not trigger search.
- Spotify · `سبوتي`, `سبوتيفاي`, `spotify`. Search menus show up to ten matches. Album and playlist menus list up to twenty tracks plus a ZIP option for the full selection.
- YouTube · `يوتيوب`, `youtube`, `yt`. Live streams and results identified as playlists are rejected.

</details>

<a name="integration-en"></a>

### Host integration

Use a Node.js host with ES module support. Install packages in the bot project, put external programs on its `PATH` and supply the missing relative imports or adapt them to your project.

**Function exports** · Match `handler.command` and call the default export with the message and context.

- **Facebook** · `handler(m, { args, conn, usedPrefix })` uses `yt-dlp`.
- **Instagram** · `handler(m, { conn, text })` uses global `fetch`, `curl` and, for merging streams, `ffmpeg`. Review its remote SDK loading before enabling it. The plugin executes third-party JavaScript using `node:vm`.
- Both import `theme` from `../core/theme.js` and call `theme.build()`.
- **Pinterest** · `handler(m, { conn, text, command })` uses `axios`, `@whiskeysockets/baileys` and `ffmpeg` for video. The carousel calls `conn.waUploadToServer` and `conn.relayMessage`.

**Object exports** · Register `name` and `aliases` for Spotify and YouTube. Call `execute({ message, sock, args })` with an argument array, a socket and a message providing `chatId` and `reply`. Supply `sender` to separate users’ menu selections.

- Both import `sendInteractive` and `listButton` from `../services/interactive.js`.
- **Spotify** uses `axios`, `jimp` and `curl`. Bulk downloads also load `jszip`.
- **YouTube** uses `yt-dlp` and `ffmpeg` for downloading and merging media.

### Quick check

Send a command without arguments, for example `.fbdl` or `.yt`. Each plugin should return its usage message before attempting a download. If there is no reply, check the plugin loader and prefix. If help works but a download fails, check the required programs and the upstream service.

> [!IMPORTANT]
> Menu replies use a literal dot prefix, such as `.سبوتيفاي dl_0` and `.يوتيوب q_720`. If a button does nothing, check how the bot routes these replies. Repeat the original request when the ten-minute selection window expires.

---

<div align="center">

[Fix Lab](../README.md) · [Browser tools](../tools/README.md) · [Report an issue](https://github.com/fix-git/fix-lab/issues/new) · [↑ Top](#top)

</div>
