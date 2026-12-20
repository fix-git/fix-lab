<a name="top"></a>

<div align="center">

<img src="./docs/assets/mark.svg" width="98" alt="Fix Lab" />

# fix-lab

**أدوات للمتصفح وإضافات لبوتات واتساب**  
**Browser tools · WhatsApp bot plugins**

[**العربية**](#العربية)　|　[**English**](#english)

[![Stars](https://img.shields.io/github/stars/fix-git/fix-lab?logo=github&color=2383e2)](https://github.com/fix-git/fix-lab/stargazers)
[![Forks](https://img.shields.io/github/forks/fix-git/fix-lab?color=7655ce)](https://github.com/fix-git/fix-lab/forks)
[![License MIT](https://img.shields.io/badge/license-MIT-079d73)](./LICENSE)  
[![Last commit](https://img.shields.io/github/last-commit/fix-git/fix-lab?logo=git&logoColor=white&color=087ec1)](https://github.com/fix-git/fix-lab/commits/main/)
[![Issues](https://img.shields.io/github/issues/fix-git/fix-lab?color=5064d9)](https://github.com/fix-git/fix-lab/issues)

![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=161b22)
![Node.js](https://img.shields.io/badge/Node.js-328045?style=flat-square&logo=nodedotjs&logoColor=white)
![HTML5](https://img.shields.io/badge/HTML5-D74420?style=flat-square&logo=html5&logoColor=white)
![CSS](https://img.shields.io/badge/CSS-663399?style=flat-square&logo=css&logoColor=white)

<img src="./docs/assets/fix-lab.webp" width="100%" alt="Fix Lab · ثعلب أبيض بسماعات أمام لوحة مفاتيح تحت سماء مرصعة بالنجوم" />

<table>
<tr>
<td align="center" width="33%">
<a href="./tools/README.md#explorer"><img src="./docs/assets/explorer.svg" width="46" alt="" /><br/><strong>Explorer</strong></a><br/>
الألوان<br/>
<a href="https://github.com/fix-git/fix-lab/raw/refs/heads/main/tools/explorer.1.zip">↓ ZIP · v1</a>
</td>
<td align="center" width="33%">
<a href="./tools/README.md#orbit"><img src="./docs/assets/orbit.svg" width="46" alt="" /><br/><strong>Orbit</strong></a><br/>
مستودعات<br/>
<a href="https://github.com/fix-git/fix-lab/raw/refs/heads/main/tools/orbit.3.5.zip">↓ ZIP · v3.5</a>
</td>
<td align="center" width="33%">
<a href="./plugins_social/README.md"><img src="./docs/assets/plugins.svg" width="46" alt="" /><br/><strong>Plugins</strong></a><br/>
إضافات<br/>
<a href="./plugins_social/README.md#commands">5 plugins</a>
</td>
</tr>
</table>

</div>

<div dir="rtl">

## العربية

يجمع **fix-lab** أداتين تعملان من المتصفح وخمس إضافات يمكنك دمجها في بوت واتساب. اختر ما تريد تجربته من الجدول أعلاه.

### جرّب أداة في المتصفح

نزّل ملف ZIP وفكّ الضغط عنه بالكامل. لا تحتاج إلى تثبيت Node.js لتشغيل الأداتين.

- **للألوان** · افتح `index.html` في [Explorer](./tools/README.md#explorer) وأدخل `#38BDF8`. جرّب تبويب **التباين** لتعرف أيهما أوضح على هذا اللون، النص الأبيض أم الأسود.
- **لمشاريع GitHub** · افتح `orbit.html` في [Orbit](./tools/README.md#orbit)، ثم اربط حسابك برمز وصول شخصي. راجع الفرع والوجهة قبل رفع الملفات.

### أضف أمرًا إلى البوت

تدعم الإضافات [فيسبوك](./plugins_social/facebook.js) و[إنستغرام](./plugins_social/instagram.js) و[بنترست](./plugins_social/pinterest.js) و[سبوتيفاي](./plugins_social/spotify.js) و[يوتيوب](./plugins_social/youtube.js).

> [!IMPORTANT]
> تحتاج الإضافات إلى بوت مضيف. ثلاث منها تصدّر دالة، واثنتان تصدّران كائنًا فيه `execute(ctx)`. راجع [متطلبات الدمج](./plugins_social/README.md#integration) قبل نسخ الملفات.

[دليل الأدوات](./tools/README.md#العربية) · [جدول الأوامر](./plugins_social/README.md#commands) · [الإبلاغ عن مشكلة](https://github.com/fix-git/fix-lab/issues/new)

</div>

## English

**fix-lab** brings together two browser tools and five WhatsApp bot plugins. Use the cards above to download a tool or look up a command.

### Try a browser tool

Extract the entire ZIP and open the HTML file. Both interfaces are in Arabic and run without a local server.

- **Explore a color** · Open `index.html` in [Explorer](./tools/README.md#explorer-en). Enter `#38BDF8` and use the contrast tab to compare black and white text against the same blue.
- **Manage a GitHub project** · Open `orbit.html` in [Orbit](./tools/README.md#orbit-en). Connect with a personal access token and check the target branch and folder before uploading.

### Add a bot command

The [command reference](./plugins_social/README.md#english) covers Facebook, Instagram, Pinterest, Spotify and YouTube. Three plugins export a function and two export an object with `execute(ctx)`. Check the [host requirements](./plugins_social/README.md#integration-en) before copying a plugin into your bot.

## المساهمة · Contributing

<div dir="rtl">

عند [فتح بلاغ](https://github.com/fix-git/fix-lab/issues/new)، اذكر اسم الأداة أو الأمر، وخطوات تكرار المشكلة، والنتيجة المتوقعة. احذف أي رمز وصول أو بيانات شخصية من الصور والسجلات.

</div>

[Open an issue](https://github.com/fix-git/fix-lab/issues/new) with the tool or command, steps to reproduce and expected result. Remove tokens and personal details from screenshots and logs.

<details>
<summary><strong>تاريخ النجوم · Star history</strong></summary>

[![Star history for fix-git/fix-lab](https://api.star-history.com/svg?repos=fix-git/fix-lab&type=Date)](https://star-history.com/#fix-git/fix-lab&Date)

[GitHub stargazers](https://github.com/fix-git/fix-lab/stargazers)

</details>

---

<div align="center">

[![GitHub](https://img.shields.io/badge/GitHub-fix--git-24292f?logo=github)](https://github.com/fix-git)
[![Telegram](https://img.shields.io/badge/Telegram-bmg__Inc-168bc4?logo=telegram&logoColor=white)](https://t.me/bmg_Inc)
[![WhatsApp](https://img.shields.io/badge/WhatsApp-Channel-138a54?logo=whatsapp&logoColor=white)](https://whatsapp.com/channel/0029Vb82GRL0AgW61X3c3d0M)

طُوّرت المشاريع بمساعدة الذكاء الاصطناعي، وروجعت واختُبرت يدويًا.  
Built with AI, reviewed and tested by hand.

[MIT © 2026 FIX](./LICENSE) · [العودة للأعلى ↑](#top) · [Back to top ↑](#top)

</div>
