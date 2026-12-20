<a name="top"></a>

<div align="center">

<img src="./docs/assets/microscope.webp" width="148" alt="Fix Lab microscope" />

# Fix Lab

**Browser Tools · GitHub Projects**<br/>
**WhatsApp Bots · Media Plugins**

<a href="./plugins_social/youtube.js" title="YouTube"><img src="./docs/assets/social/youtube.svg" width="52" height="52" alt="YouTube" /></a>
<a href="./plugins_social/instagram.js" title="Instagram"><img src="./docs/assets/social/instagram.svg" width="52" height="52" alt="Instagram" /></a>
<a href="./plugins_social/facebook.js" title="Facebook"><img src="./docs/assets/social/facebook.svg" width="52" height="52" alt="Facebook" /></a>
<a href="./plugins_social/spotify.js" title="Spotify"><img src="./docs/assets/social/spotify.svg" width="52" height="52" alt="Spotify" /></a>
<a href="./plugins_social/pinterest.js" title="Pinterest"><img src="./docs/assets/social/pinterest.svg" width="52" height="52" alt="Pinterest" /></a>

[![Stars](https://img.shields.io/github/stars/fix-git/fix-lab?style=flat&logo=github&color=2383e2)](https://github.com/fix-git/fix-lab/stargazers)
[![Forks](https://img.shields.io/github/forks/fix-git/fix-lab?style=flat&color=7655ce)](https://github.com/fix-git/fix-lab/forks)
[![License MIT](https://img.shields.io/badge/License-MIT-079d73)](./LICENSE)<br/>
[![2 tools](https://img.shields.io/badge/Tools-2-2383e2)](./tools/README.md)
[![5 plugins](https://img.shields.io/badge/Plugins-5-7c52cd)](./plugins_social/README.md)
[![16 commands and aliases](https://img.shields.io/badge/Commands-16_names-149e84)](./plugins_social/README.md#commands)

<img src="./docs/assets/stack.svg" width="316" alt="JavaScript, Node.js, HTML5, CSS, GitHub API, Axios, FFmpeg, CodeMirror, Baileys, Markdown" />

[**العربية**](#العربية)　·　[**English**](#install-fix-lab)　·　[**Contributing**](#contributing)

</div>

Fix Lab includes two browser tools and five WhatsApp bot plugins. Download a tool to run locally, or choose a plugin to add to your bot.

<div align="center">

<table>
<tr>
<td width="210" align="center">
<p><strong><a href="./tools/README.md">Web Tools</a></strong></p>
<sub><a href="https://github.com/fix-git/fix-lab/raw/refs/heads/main/tools/explorer.1.zip">Explorer</a><br/><a href="https://github.com/fix-git/fix-lab/raw/refs/heads/main/tools/orbit.3.5.zip">Orbit</a><br/>ZIP files</sub>
</td>
<td width="210" align="center">
<p><strong><a href="./plugins_social/README.md">Bot Plugins</a></strong></p>
<sub>Search &amp;<br/>download<br/><a href="./plugins_social/README.md#commands">Commands</a></sub>
</td>
<td width="210" align="center">
<p><strong><a href="https://t.me/bmg_Inc">Channels</a></strong></p>
<a href="https://t.me/bmg_Inc"><img src="https://img.shields.io/badge/Telegram-168AC4?logo=telegram&amp;logoColor=white" alt="Telegram" /></a><br/>
<a href="https://whatsapp.com/channel/0029Vb82GRL0AgW61X3c3d0M"><img src="https://img.shields.io/badge/WhatsApp-108746?logo=whatsapp&amp;logoColor=white" alt="WhatsApp" /></a>
</td>
</tr>
</table>

</div>

**Open source under [MIT](./LICENSE).** Explorer runs locally. Orbit connects to GitHub. To use the plugins, connect them to your own WhatsApp bot.

<div align="center">

**Supported platforms**

[![Facebook](https://img.shields.io/badge/Facebook-1877F2?style=flat-square&logo=facebook&logoColor=white)](./plugins_social/facebook.js)
[![Instagram](https://img.shields.io/badge/Instagram-C13584?style=flat-square&logo=instagram&logoColor=white)](./plugins_social/instagram.js)
[![Pinterest](https://img.shields.io/badge/Pinterest-BD081C?style=flat-square&logo=pinterest&logoColor=white)](./plugins_social/pinterest.js)<br/>
[![Spotify](https://img.shields.io/badge/Spotify-108746?style=flat-square&logo=spotify&logoColor=white)](./plugins_social/spotify.js)
[![YouTube](https://img.shields.io/badge/YouTube-E62117?style=flat-square&logo=youtube&logoColor=white)](./plugins_social/youtube.js)

[★ Stars](https://github.com/fix-git/fix-lab/stargazers) · [Star history](https://www.star-history.com/?repos=fix-git%2Ffix-lab&type=date&legend=top-left) · [Latest commits](https://github.com/fix-git/fix-lab/commits/main/) · [Issues](https://github.com/fix-git/fix-lab/issues)

</div>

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
