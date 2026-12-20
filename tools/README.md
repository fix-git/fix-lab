<a name="top"></a>

<div align="center">

<a href="../README.md"><img src="../docs/assets/mark.svg" width="120" alt="Fix Lab" /></a>

# Browser Tools

**Color Explorer · GitHub Manager**<br/>
**Arabic UI · Runs in your browser**

[![Explorer 1](https://img.shields.io/badge/Explorer-v1-3979d3?logo=googlechrome&logoColor=white)](#explorer)
[![Orbit 3.5](https://img.shields.io/badge/Orbit-v3.5-7459cd?logo=github)](#orbit)<br/>
[![License MIT](https://img.shields.io/badge/License-MIT-007ec6)](../LICENSE)
[![Report issue](https://img.shields.io/badge/GitHub-Report_issue-e05d62?logo=github)](https://github.com/fix-git/fix-lab/issues/new)

![JavaScript](https://img.shields.io/badge/JavaScript-f7df1e?style=flat-square&logo=javascript&logoColor=161b22)
![HTML5](https://img.shields.io/badge/HTML5-D74420?style=flat-square&logo=html5&logoColor=white)
![CSS](https://img.shields.io/badge/CSS-663399?style=flat-square&logo=css&logoColor=white)<br/>
![GitHub API](https://img.shields.io/badge/GitHub_API-24292f?style=flat-square&logo=github)
![CodeMirror](https://img.shields.io/badge/CodeMirror-bd2744?style=flat-square&logo=codemirror)
![JSZip](https://img.shields.io/badge/JSZip-09886a?style=flat-square)<br/>
<img src="../docs/assets/fix-lab.webp" width="100%" alt="Fix Lab" />

[Fix Lab](../README.md)　·　[**العربية**](#العربية)　|　[**English**](#english)　·　[Plugins](../plugins_social/README.md)

<table>
<tr>
<td width="50%" align="center">
<a href="#explorer"><img src="../docs/assets/explorer.svg" width="50" alt="" /><br/><strong>Explorer 1</strong></a><br/>
<code>index.html</code><br/><br/>
<a href="https://github.com/fix-git/fix-lab/raw/refs/heads/main/tools/explorer.1.zip"><img src="https://img.shields.io/badge/%E2%86%93_ZIP-13.4_KiB-087eb4" alt="Download Explorer ZIP · 13.4 KiB" /></a>
</td>
<td width="50%" align="center">
<a href="#orbit"><img src="../docs/assets/orbit.svg" width="50" alt="" /><br/><strong>Orbit 3.5</strong></a><br/>
<code>orbit.html</code><br/><br/>
<a href="https://github.com/fix-git/fix-lab/raw/refs/heads/main/tools/orbit.3.5.zip"><img src="https://img.shields.io/badge/%E2%86%93_ZIP-239.7_KiB-6549ce" alt="Download Orbit ZIP · 239.7 KiB" /></a>
</td>
</tr>
</table>


</div>

<div dir="rtl">

## العربية

تأتي كل أداة في ملف ZIP بواجهة عربية. فكّ الضغط في مجلد مستقل وافتح ملف HTML في متصفح حديث. أبقِ ملفات التنسيق والبرامج النصية في مواقعها. لا تحتاج إلى تثبيت حزم أو تشغيل خادم محلي.

<a name="explorer"></a>

### مستكشف الألوان · Explorer

1. حمّل [explorer.1.zip](https://github.com/fix-git/fix-lab/raw/refs/heads/main/tools/explorer.1.zip) وافتح `index.html` بعد فكّ الضغط.
2. اكتب `#38BDF8` في حقل اللون. من **صيغ CSS** انسخ `rgb(56, 189, 248)`. ستجد صيغًا مثل CMYK وOKLCH في **صيغ علمية**.
3. افتح **التباين**. مع هذا الأزرق يحقّق الأسود نسبة **9.80:1** مقابل **2.14:1** للأبيض، فاختر الأسود للنص. من **التناغم** اضغط على أي درجة لنسخها.

</div>

<a name="color-example"></a>

![Explorer · #38BDF8 with black and white text, followed by its six shades](../docs/assets/contrast.svg)

<div dir="rtl">

جرّب أيضًا `tomato` أو `rgba(41, 41, 41, 0.5)`. يغيّر شريط الشفافية قيمة ألفا، بينما يحسب تبويب التباين النسب من قيم RGB دون دمج الشفافية مع الخلفية.

<a name="orbit"></a>

### إدارة المشاريع · Orbit

1. حمّل [orbit.3.5.zip](https://github.com/fix-git/fix-lab/raw/refs/heads/main/tools/orbit.3.5.zip) وفكّ الضغط عنه، ثم افتح `orbit.html` وأنت متصل بالإنترنت.
2. في **الإعداد** أدخل [رمز وصول شخصيًا من GitHub](https://github.com/settings/tokens) واضغط **تحقق**. اختر المستودع من القائمة.
3. في **الرفع** اختر المستودع أولًا، ثم غيّر الفرع من **التحكم** إذا لزم الأمر. اختيار مستودع من شاشة الرفع يعيد ضبط الفرع إلى الفرع الافتراضي لذلك المستودع.
4. اختر المجلد الهدف والملفات، ثم راجع اسم الفرع والمسار المعروضين قبل الضغط على **ابدأ الرفع**.

| الوضع | ما يصل إلى المستودع |
| --- | --- |
| رفع فردي | ملفات منفصلة يمكنك تصفّحها وتعديلها على GitHub. |
| رفع كـ ZIP | أرشيف واحد بالاسم الذي تختاره، مثل ملفّي الأداتين هنا. |

من **التحكم** يمكنك تصفّح الملفات وتعديلها وإنشاء الفروع. استخدم **الطلبات** لفتح طلب سحب، و**البلاغات** لتسجيل مشكلة، و**الإصدارات** لنشر إصدار.

</div>

> [!IMPORTANT]
> ترك خيار **تذكّر المفتاح لمدة 30 يومًا** دون تفعيل يمنع الحفظ الدائم للرمز. عند تفعيله يحفظ Orbit الرمز في `localStorage` بترميز Base64 مع تاريخ انتهاء. لا تفعّله على جهاز مشترك.

<div dir="rtl">

<details>
<summary><strong>لماذا غابت بعض الملفات أو تعطّل المحرر؟</strong></summary>

- عند اختيار مجلد، يتجاوز Orbit مجلدات مثل `.git` و`node_modules` و`dist` و`build`. راجع القائمة قبل الرفع.
- إن غاب التنسيق، فكّ الأرشيف كاملًا وتأكد من وجود مجلدي `css/` و`js/` بجوار `orbit.html`.
- يتصل Orbit بواجهة GitHub، ويحمّل محرر CodeMirror من `esm.sh` ومكتبة JSZip من `cdn.jsdelivr.net` عند استخدام ضغط الملفات. قد تعمل إحدى الميزات بينما يتعذر تحميل الأخرى.

</details>

</div>

## English

Both tools ship as ZIP archives with Arabic interfaces. Extract each archive into its own folder and keep the included files together. Open the HTML entry point directly in a modern browser.

<a name="explorer-en"></a>

### Explorer · Color formats

[Download Explorer 1](https://github.com/fix-git/fix-lab/raw/refs/heads/main/tools/explorer.1.zip) and open `index.html`.

1. Enter `#38BDF8`. Under **صيغ CSS** (CSS formats), copy `rgb(56, 189, 248)`. The **صيغ علمية** tab includes CMYK and OKLCH.
2. Compare black (**9.80:1**) and white (**2.14:1**) under **التباين** (contrast). Black gives stronger contrast on this blue. The ratio uses RGB values without compositing transparency.
3. Under **التناغم** (harmony), select a swatch to copy it. [See the six shades and text samples](#color-example).

Try a named color such as `tomato` or adjust the alpha slider. The other tabs show extra values and opacity variants. The calculations run locally.

<a name="orbit-en"></a>

### Orbit · GitHub projects

[Download Orbit 3.5](https://github.com/fix-git/fix-lab/raw/refs/heads/main/tools/orbit.3.5.zip) and open `orbit.html` with internet access.

1. In **الإعداد** (setup), enter a [GitHub personal access token](https://github.com/settings/tokens), click **تحقق** (verify) and select a repository.
2. In **الرفع** (upload), choose the repository first. This resets the branch to its default. Switch branches in **التحكم** (control) if needed.
3. Pick a destination and select files or a folder. Use **رفع فردي** for browsable files or **رفع كـ ZIP** to package the selection into a single archive.
4. Check the displayed branch and path before clicking **ابدأ الرفع** (start upload). Use the other tabs to edit files, open pull requests, manage issues and create releases.

> [!IMPORTANT]
> Leave the 30-day remember option off on shared devices. When enabled, Orbit stores a Base64-encoded token and an expiry time in `localStorage`.

<details>
<summary><strong>Missing files or editor features?</strong></summary>

- Folder selection skips directories including `.git`, `node_modules`, `dist` and `build`.
- Keep `css/` and `js/` next to `orbit.html` when extracting the archive.
- Orbit connects to the GitHub API. The CodeMirror editor loads from `esm.sh` and ZIP mode loads JSZip from `cdn.jsdelivr.net`.

</details>

---

<div align="center">

[Fix Lab](../README.md) · [Bot plugins](../plugins_social/README.md) · [Report an issue](https://github.com/fix-git/fix-lab/issues/new) · [↑ Top](#top)

</div>
