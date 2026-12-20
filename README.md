<a name="top"></a>

<div align="center">

<img src="./docs/assets/mark.svg" alt="Fix Lab" width="120" />

# Fix Lab

**Browser Tools · GitHub Projects**<br/>
**WhatsApp Bots · Media Plugins**

[![GitHub stars](https://img.shields.io/github/stars/fix-git/fix-lab?style=flat&logo=github&color=2377c9)](https://github.com/fix-git/fix-lab/stargazers)
[![Last commit](https://img.shields.io/github/last-commit/fix-git/fix-lab?logo=github&color=7252bd)](https://github.com/fix-git/fix-lab/commits/main/)<br/>
[![License MIT](https://img.shields.io/badge/License-MIT-007ec6)](./LICENSE)
[![Commands](https://img.shields.io/badge/Commands-16_names-2f9d51)](./plugins_social/README.md#commands)

[![Tools](https://img.shields.io/badge/Web_Tools-Explorer_%26_Orbit-347cdb?logo=googlechrome&logoColor=white)](./tools/README.md)<br/>
[![Plugins](https://img.shields.io/badge/Bot_Plugins-5_modules-149e84?logo=whatsapp&logoColor=white)](./plugins_social/README.md)
[![Issues](https://img.shields.io/badge/GitHub-Report_issue-e05d62?logo=github&logoColor=white)](https://github.com/fix-git/fix-lab/issues/new)

<img src="./docs/assets/stack.svg" width="316" alt="JavaScript, Node.js, HTML5, CSS, GitHub API, Axios, FFmpeg, CodeMirror, Baileys, Markdown" /><br/>
<img src="./docs/assets/fix-lab.webp" width="100%" alt="Fix Lab · A blue-eyed magician reaching through a night sky framed in silver" />

[**العربية**](#العربية)　·　[**English**](#install-fix-lab)　·　[**Contributing**](#contributing)

</div>

Fix Lab includes two browser tools and five WhatsApp bot plugins. Download a tool to run locally, or choose a plugin to add to your bot.

<div align="center">

<table>
<tr>
<td width="210" align="center">
<a href="./tools/README.md"><img src="./docs/assets/explorer.svg" width="42" alt="" /></a>
<p><strong><a href="./tools/README.md">Web<br/>Tools</a></strong></p>
<sub><a href="https://github.com/fix-git/fix-lab/raw/refs/heads/main/tools/explorer.1.zip">Explorer</a><br/><a href="https://github.com/fix-git/fix-lab/raw/refs/heads/main/tools/orbit.3.5.zip">Orbit</a><br/>ZIP files</sub>
</td>
<td width="210" align="center">
<a href="./plugins_social/README.md"><img src="./docs/assets/plugins.svg" width="45" alt="" /></a>
<p><strong><a href="./plugins_social/README.md">Bot<br/>Plugins</a></strong></p>
<sub>Search &amp;<br/>download<br/><a href="./plugins_social/README.md#commands">Commands</a></sub>
</td>
<td width="210" align="center">
<a href="https://t.me/bmg_Inc"><img src="./docs/assets/channel.svg" width="40" alt="" /></a>
<p><strong><a href="https://t.me/bmg_Inc">Project<br/>Channels</a></strong></p>
<sub>Updates on<br/><a href="https://t.me/bmg_Inc">Telegram</a> &amp;<br/><a href="https://whatsapp.com/channel/0029Vb82GRL0AgW61X3c3d0M">WhatsApp</a></sub>
</td>
</tr>
</table>

</div>

**Open source under [MIT](./LICENSE).** Explorer runs locally. Orbit connects to GitHub. To use the plugins, connect them to your own WhatsApp bot.

<div align="center">

**Supported platforms**

<a href="./plugins_social/README.md#commands"><img src="./docs/assets/platforms.svg" width="346" alt="Facebook, Instagram, Pinterest, Spotify and YouTube" /></a>

<sub><a href="./plugins_social/facebook.js">Facebook</a> · <a href="./plugins_social/instagram.js">Instagram</a> · <a href="./plugins_social/pinterest.js">Pinterest</a> · <a href="./plugins_social/spotify.js">Spotify</a> · <a href="./plugins_social/youtube.js">YouTube</a></sub>

</div>

<a href="https://www.star-history.com/?repos=fix-git%2Ffix-lab&amp;type=date&amp;legend=top-left">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://api.star-history.com/chart?repos=fix-git/fix-lab&amp;type=date&amp;theme=dark&amp;legend=top-left" />
    <source media="(prefers-color-scheme: light)" srcset="https://api.star-history.com/chart?repos=fix-git/fix-lab&amp;type=date&amp;legend=top-left" />
    <img width="100%" alt="GitHub star history for fix-git/fix-lab" src="https://api.star-history.com/chart?repos=fix-git/fix-lab&amp;type=date&amp;legend=top-left" />
  </picture>
</a>

<a name="english"></a>

## Install Fix Lab

> [!IMPORTANT]
> Choose the tool or plugin you need. Explorer and Orbit open directly in a browser. The plugins need a compatible Node.js bot and its supporting modules. This repository does not include the bot itself.

### Recommended for browser tools

Download one ZIP and extract the entire folder. Open the entry file in a modern browser. Both interfaces are in Arabic.

| Download | Open | First step |
| --- | --- | --- |
| [Explorer 1](https://github.com/fix-git/fix-lab/raw/refs/heads/main/tools/explorer.1.zip) | `index.html` | Compare [text contrast](./tools/README.md#color-example) on `#38BDF8`. |
| [Orbit 3.5](https://github.com/fix-git/fix-lab/raw/refs/heads/main/tools/orbit.3.5.zip) | `orbit.html` | Follow the [GitHub setup](./tools/README.md#orbit-en) and verify the target branch. |

### Add a plugin to your bot

Clone the repository to inspect the source files.

```bash
git clone https://github.com/fix-git/fix-lab.git
cd fix-lab/plugins_social
```

Facebook, Instagram and Pinterest export handlers. Spotify and YouTube export objects with `execute(ctx)`. Follow the [host integration guide](./plugins_social/README.md#integration-en) for your chosen file, then send a command without arguments to display its usage.

<div dir="rtl">

## العربية

</div>

> [!IMPORTANT]
> يمكنك تشغيل كل أداة على حدة من المتصفح. أما الإضافات فتحتاج إلى بوت واتساب يدعم Node.js، وتحتاج بعض الإضافات إلى ملفات من مشروع البوت نفسه.

<div dir="rtl">

### تشغيل الأدوات

فكّ الضغط عن الأرشيف كاملًا، ثم افتح ملف التشغيل داخل المجلد.

- **[تحميل Explorer 1](https://github.com/fix-git/fix-lab/raw/refs/heads/main/tools/explorer.1.zip)** · افتح `index.html`، وأدخل `#38BDF8`. سيعرض تبويب **التباين** الفرق بين النص الأبيض والأسود على هذا اللون. [شاهد النتيجة](./tools/README.md#color-example).
- **[تحميل Orbit 3.5](https://github.com/fix-git/fix-lab/raw/refs/heads/main/tools/orbit.3.5.zip)** · افتح `orbit.html` واتبع [خطوات ربط GitHub](./tools/README.md#orbit). راجع الفرع والمجلد قبل رفع ملفاتك.

### ربط الإضافات بالبوت

اختر الإضافة من [جدول الأوامر](./plugins_social/README.md#commands). تصدّر إضافات فيسبوك وإنستغرام وبنترست دالة، بينما تصدّر إضافتا سبوتيفاي ويوتيوب كائنًا فيه `execute(ctx)`. اتبع [خطوات الدمج](./plugins_social/README.md#integration) ثم جرّب إرسال الأمر دون رابط أو كلمات بحث لتظهر رسالة الاستخدام.

</div>

<a name="contributing"></a>

## المساهمة · Contributing

<div dir="rtl">

عند [فتح بلاغ](https://github.com/fix-git/fix-lab/issues/new)، اذكر اسم الأداة أو الأمر، وخطوات تكرار المشكلة، والنتيجة المتوقعة. احذف أي رمز وصول أو بيانات شخصية من الصور والسجلات.

</div>

[Open an issue](https://github.com/fix-git/fix-lab/issues/new) with the tool or command, steps to reproduce and expected result. Remove tokens and personal details from screenshots and logs.

---

<div align="center">

Built with AI, reviewed and tested by hand.  
طُوّرت المشاريع بمساعدة الذكاء الاصطناعي، وروجعت واختُبرت يدويًا.

[FIX](https://github.com/fix-git) · [MIT © 2026](./LICENSE) · [العودة للأعلى ↑](#top) · [Back to top ↑](#top)

</div>
