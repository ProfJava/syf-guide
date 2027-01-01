/* guide-settings.js — what every setting does, for guide-slides.html
 * (v0.140.2). Same rule as guide-data.js: ONE list, each entry carries both languages,
 * so the Arabic and English guides cannot document different settings.
 *
 * Labels are quoted exactly as the UI shows them (src/rail.js, src/help.js,
 * src/ai-keys.js, src/app.js). A setting renamed in the UI must be renamed here.
 * v0.164.1 — follows the settings window as it is since v0.161–0.164: sections
 * عام · الأدوات (الاختصارات · روابط مخصّصة) · المظهر (الشريط · الاستايل · الخطوط · الوقت) ·
 * المفاتيح · من أنا.
 * v0.210.0 (phase 22) — the backup moved to the extension's own page (v0.202.0: one
 * «افتح النسخ الاحتياطي» button here), the keys screen's labels as they read today, every
 * shipped one-key default and the three browser shortcuts (manifest «commands»), Western
 * digits, and the English glossary «bar» · «browser toolbar» · «Work Mode».
 * v0.227.2 — follows phases 30–38: new rows are appended (pins stay by index) with a null pin until their screens are re-shot; new group «device»; renames «قائمة الأدوات» · «لوحة المفاتيح» · «المظهر» · «الإعدادات العامة» · «إسكات ساعتين» (was «وضع العرض»).
 *
 * g(id, icon, [arName, arWhere], [enName, enWhere], [[arLabel, arWhat, enLabel, enWhat], …]) */
(function () {
  'use strict';
  function g(id, icon, ar, en, items) {
    return {
      id: id, icon: icon,
      ar: { n: ar[0], where: ar[1] }, en: { n: en[0], where: en[1] },
      items: items.map(function (x) { return { ar: [x[0], x[1]], en: [x[2], x[3]] }; })
    };
  }

  var RAIL_AR = 'زرّ ⚙ في آخر الشريط ← «الإعدادات»';
  var RAIL_EN = 'The ⚙ button at the end of the floating bar → “Settings”';
  var OPT_AR = 'زرّ «إعدادات أخرى ←» في قسم «عام» بنافذة الإعدادات، أو صفحة الإضافات في متصفّحك ← SYF Tools ← الخيارات';
  var OPT_EN = 'The “More settings →” button in the General section of the settings window, or your browser\'s extensions page → SYF Tools → Options';

  window.SYF_GUIDE_SETTINGS = [

    g('setup', '🧭', ['الإعداد بعد التثبيت', 'تفتح وحدها مرة واحدة بعد تثبيت الإضافة. لفتحها لاحقًا: ⚙ ← «الإعدادات» ← عام ← «أعد الإعداد»'], ['Setup after installing', 'Opens by itself once after you install the extension. Later: ⚙ → “Settings” → General → “Run setup again”'], [
      ['اللغة', 'العربية أو English. يُحفظ كل جواب عند الضغط على «التالي»، ويبقى على جهازك.',
       'Language', 'Arabic or English. Each answer is saved when you press “Next” and stays on your device.'],
      ['البلد', 'يضبط رمز الهاتف والعملة وطريقة حساب مواقيت الصلاة.',
       'Country', 'Sets the phone code, the currency and the prayer time method.'],
      ['الأدوات الإسلامية', '«لا» تخفي زرّها من الشريط وتوقف الأذان والتذكيرات. وإن تخطّيت الإعداد تبقى مفعّلة.',
       'Islamic tools', '“No” hides their button and stops the adhan and the reminders. If you skip the setup they stay on.'],
      ['المدينة', 'لا يُرفع الأذان حتى تختارها. لا يظهر السؤال إذا أخفيت الأدوات الإسلامية أو اخترت «بلد آخر».',
       'City', 'There is no adhan until you choose one. The question is left out if you hide the Islamic tools or choose “Another country”.'],
      ['أدوات المطوّرين', 'مخفية حتى تفعّلها. وبعدها تظهر قائمة أدواتك، وبجانب كل أداة زر «فيديو».',
       'Developer tools', 'Hidden until you turn them on. Then you see the list of your tools, with a “Video” button beside each one (the videos are in Arabic).']
    ]),

    g('gen', '⚙', ['عام', RAIL_AR + ' ← عام (القسم الأول، يفتح افتراضيًا)'], ['General', RAIL_EN + ' → General (the first section, open by default)'], [
      ['اللغة — Language', 'العربية أو English. يقلب اتجاه الواجهة، ويغلق النوافذ المفتوحة، ويعيد بناء الشريط. أول تثبيت يخمّنها من لغة متصفّحك ويسألك مرّة.',
       'Language', 'Arabic or English. Flips the interface direction, closes open windows and rebuilds the bar. A fresh install guesses from your browser language and asks you once.'],
      ['قوائم اختيار أسهل، فيها خانة بحث داخل كل قائمة', 'كل قائمة اختيار في الأدوات وصفحات الإضافة تفتح قائمة أوضح، وفيها خانة بحث متى زادت خياراتها على سبعة (تفهم الهمزة والتشكيل). الأسهم وEnter وEsc تعمل. لا تمسّ قوائم المواقع التي تتصفّحها. مفعّلة افتراضيًا، ويسري الإطفاء فورًا.',
       'Easier drop-down lists, with a search box inside each list', 'Every drop-down list in the tools and extension pages opens a clearer list, with a search box once it has more than seven options. Arrows, Enter and Esc work. The lists of the sites you browse are left alone. On by default; switching it off applies at once.'],
      ['الدليل المصوّر · جولة البداية', 'تحت «الدليل والمساعدة»: «الدليل المصوّر» يفتح هذا الدليل، و«جولة البداية» يعيد جولة أول استخدام، و«اعرض التعريف مرة أخرى» يعيد تعريف الشريط. وفي كل نافذة أداة زرّ «?» يفتح شريحتها من الدليل.',
       'Illustrated guide · Getting-started tour', 'Under “Guide & help”: “Illustrated guide” opens this guide, “Getting-started tour” runs the first-use tour again, and “Show the introduction again” brings back the bar\'s introduction. Each tool window also has a “?” button that opens its slide of the guide.'],
      ['افتح النسخ الاحتياطي', 'تحت «النسخ الاحتياطي»: يفتح صفحة الإضافة نفسها، بعيدًا عن الموقع الذي تتصفّحه. فيها «⬇ احفظ نسخة في ملف»، و«⬆ استرجِع من ملف» (ترى ما سيتغيّر قبل أي تغيير)، و«↺ إعادة التعيين» — وقبلها تُحفظ نسخة تلقائية تستطيع التراجع إليها بضغطة. الخزنة ومفاتيح المساعد ودفتر المال والأقفال لا تدخل الملف.',
       'Open backup', 'Under “Backup”: opens the extension\'s own page, away from the site you are browsing. It has “⬇ Save a copy to a file”, “⬆ Restore from a file” (you see what will change before anything changes) and “↺ Reset” — an automatic copy is saved first, and one press undoes it. The vault, the assistant keys, the money book and the locks never go into the file.'],
      ['وضع مبسّط', 'أدوات أقل، وأسماء تحت الأيقونات، وخط أكبر (125%) وأزرار أكبر. تبقى أقسام الإسلاميات والوقت والملاحظات والقسم الذي فيه الآلة الحاسبة، وتختفي من الشريط أزرار وضع العمل والعرض والقراءة والإسكات. أطفئه لترجع إعداداتك كما كانت. المفتاح نفسه في «الإعدادات العامة» وفي جولة البداية.',
       'Simple mode', 'Fewer tools, names under the icons, larger text (125%) and larger buttons. The Islamic, time and notes sections stay, with the section that holds the calculator; the Work Mode, view & reading and silence buttons leave the bar. Turn it off and your settings go back as they were. The same switch is in “General settings” and in the getting-started tour.'],
      ['حجم الأيقونات والنص', '«عادي» أو «كبير» أو «كبير جداً»: يكبّر أيقونات الشريط ونصّه معًا (النص 100% أو 125% أو 150%). لضبط كلٍّ وحده: «حجم الأيقونات» في «المظهر ← الشريط»، و«حجم النص» في «المظهر ← الخطوط».',
       'Icon and text size', '“Normal”, “Large” or “Extra large”: grows the bar\'s icons and its text together (text at 100%, 125% or 150%). To set each alone: “Icon size” in “Appearance → Bar” and “Text size” in “Appearance → Fonts”.'],
      ['الأذان والأذكار ← · إعدادات أخرى ←', 'الأول يفتح إعدادات الأذان والأذكار، والثاني يفتح صفحة «الإعدادات العامة» في الإضافة.',
       'Adhan and adhkar → · More settings →', 'The first opens the adhan and adhkar settings; the second opens the extension\'s “General settings” page.']
    ]),

    g('tools', '🔧', ['الأدوات ← قائمة الأدوات', RAIL_AR + ' ← الأدوات ← قائمة الأدوات'], ['Tools → Tool list', RAIL_EN + ' → Tools → Tool list'], [
      ['مفتاح القسم', 'يُظهر القسم كله على الشريط أو يخفيه، والعدد بجانبه = أدواته الظاهرة من مجموعها. انقر اسم القسم لفتح أدواته. «المطوّرون» و«المساعد الذكي» مخفيّان في التثبيت الجديد.',
       'Section switch', 'Shows or hides the whole section on the bar; the number beside it = its tools shown out of its total. Click the name to open its tools. “Developers” and “AI assistant” start hidden on a fresh install.'],
      ['مفتاح الأداة', 'يُظهر أداة واحدة أو يخفيها. التثبيت الجديد يبدأ بمجموعة أساسية، وباقي الأدوات مخفيّة حتى تُظهرها.',
       'Tool switch', 'Shows or hides a single tool. A fresh install starts with a basic set; the other tools stay hidden until you show them.'],
      ['مقبض السحب (النقاط الست) والزرّان ▲ ▼', 'اسحب رأس القسم لترتيب الأقسام على الشريط، واسحب سطر الأداة لترتيبها داخل قسمها — أو استعمل الزرّين ▲ و▼ بدل السحب.',
       'Drag handle (six dots) and ▲ ▼', 'Drag a section header to reorder the sections on the bar; drag a tool row to reorder it inside its section — or use the ▲ and ▼ buttons instead of dragging.'],
      ['⌨ زرّ الاختصار', 'اضغطه ثم اضغط التوليفة التي تريدها لفتح الأداة. Esc يلغي، وBackspace يحذف الاختصار.',
       '⌨ Shortcut button', 'Press it, then press the combination that should open the tool. Esc cancels; Backspace removes the shortcut.'],
      ['★ النجمة', 'تضيف الأداة إلى رفّ المفضّلة في أعلى الشريط.',
       '★ Star', 'Adds the tool to the favourites shelf at the top of the bar.'],
      ['العدد تحت «قائمة الأدوات»', 'كم أداة ظاهرة على الشريط من كل الأدوات. و«روابط مخصّصة» تحته يعرض عدد روابطك.',
       'The number under “Tool list”', 'How many tools are shown on the bar out of all of them. “Custom links” below it shows how many links you added.'],
      ['أظهر كل الأدوات · ارجع إلى الأدوات الأساسية', 'زرّان فوق القائمة: الأول يُظهر كل الأدوات على الشريط، والثاني يعيد المجموعة الأساسية، وبعده «تراجع».',
       'Show all tools · Back to the basic tools', 'Two buttons above the list: the first shows every tool on the bar, the second returns to the basic set, with “Undo” after it.'],
      ['قائمة الزر الأيمن', 'زرّ فوق القائمة يفتح نافذة تختار منها ما يظهر في قائمة الزر الأيمن وتضيف عناصرك. منها «انسخ مع المصدر» (مطفأ افتراضيًا): ينسخ النص المحدّد ومعه عنوان الصفحة ورابطها وتاريخ اليوم.',
       'Right-click menu', 'A button above the list opens a window where you choose what appears in the right-click menu and add your own items. One of them is “Copy with source” (off by default): it copies the selected text with the page title, its address and today\'s date.']
    ]),

    g('links', '🔗', ['الأدوات ← روابط مخصّصة', RAIL_AR + ' ← الأدوات ← روابط مخصّصة'], ['Tools → Custom links', RAIL_EN + ' → Tools → Custom links'], [
      ['＋ إضافة رابط', 'اكتب اسمًا ورابطًا ثم «إضافة رابط» — يظهر زرّ يفتح موقعك داخل فئة «روابط». الرابط يُفحص قبل حفظه، و«إلغاء التعديل» يترك رابطًا تعدّله كما كان.',
       '＋ Add a link', 'Type a name and a URL, then “Add a link” — a button that opens your site appears in the “Links” category. The URL is checked before it is saved, and “Cancel edit” leaves a link you are editing as it was.'],
      ['ترتيب الروابط وحذفها', 'اسحب الرابط من ⋮⋮ لترتيبه أو استعمل ▲▼؛ Enter يفتحه، وDelete أو ✕ يحذفه من القائمة ومن الشريط.',
       'Reorder and delete links', 'Drag a link by ⋮⋮ to reorder it, or use ▲▼; Enter opens it, and Delete or ✕ removes it from the list and from the bar.'],
      ['أين تُفتح الروابط وأيّ حساب Google…', 'يفتح قسم الروابط في صفحة مفاتيح المساعد: أين يُفتح كل موقع، وبأيّ حساب Google.',
       'Where links open and which Google account…', 'Opens the links part of the assistant keys page: where each site opens, and with which Google account.']
    ]),
    g('mine', '🗂', ['الأدوات ← تصنيفاتي', RAIL_AR + ' ← الأدوات ← تصنيفاتي'], ['Tools → My categories', RAIL_EN + ' → Tools → My categories'], [
      ['تفعيل التصنيفات الخاصة', 'تصنيفات تنشئها بنفسك، تظهر في الشريط بعد المفضّلة. مطفأة افتراضيًا. تُحفظ على جهازك وتدخل ملف النسخ الاحتياطي.',
       'Turn on custom categories', 'Categories you make yourself, shown on the bar after Favourites. Off by default. They are kept on your machine and go into the backup file.'],
      ['+ تصنيف جديد · اسم التصنيف · الأيقونة · اللون', 'أنشئ تصنيفًا (حتى 12)، ثم اكتب اسمه واختر له أيقونة ولونًا. «حذف التصنيف» يحذفه، وبعده «تراجع».',
       '+ New category · Category name · Icon · Colour', 'Create a category (up to 12), then type its name and pick an icon and a colour. “Delete category” removes it, with “Undo” after it.'],
      ['رابط · كود أو نص · أداة من الإضافة', 'اختر نوع العنصر، واكتب «الاسم الظاهر» ثم «إضافة» (حتى 60 عنصرًا). الرابط يُفتح في تبويب جديد (Ctrl أو ⌘ مع النقر: في التبويب نفسه). الكود أو النص يُكتب في الحقل الذي فيه المؤشّر، وإلا يُنسخ. الأداة تفتح أداة من الإضافة وتبقى في قسمها أيضًا.',
       'Link · Code or text · Extension tool', 'Pick the item type, type its “Display name”, then “Add” (up to 60 items). A link opens in a new tab (Ctrl or ⌘ + click: in this tab). Code or text is typed into the field the caret is in, otherwise copied. A tool opens an extension tool, which also stays in its own section.'],
      ['ترتيب العناصر وتعديلها', '▲▼ ترتّب العنصر، والتعديل يملأ الخانات به فتغيّره ثم «حفظ التعديل» أو «إلغاء التعديل»، والحذف يأتي ومعه «تراجع».',
       'Reorder and edit items', '▲▼ reorder an item; editing fills the boxes with it so you change it, then “Save changes” or “Cancel edit”; deleting comes with “Undo”.'],
      ['على الشريط', 'لكل تصنيف زرّ بلونه وأيقونته يفتح عناصره، وفي آخرها «تعديل التصنيف». وزرّ «+» بعدها يفتح «تصنيف جديد» هنا مباشرة.',
       'On the bar', 'Each category has a button in its colour and icon that opens its items, with “Edit category” at the end. The “+” button after them opens “New category” here directly.']
    ]),

    g('win', '🪟', ['رأس نافذة الأداة', 'أعلى كل نافذة أداة تفتحها — على الشريط وفي وضع العمل'], ['The tool window\'s head', 'The top of every tool window you open — on the floating bar and in Work Mode'], [
      ['✕ إغلاق', 'يغلق النافذة. سحب الرأس ينقلها، والمقبض في زاويتها السفلى يغيّر حجمها.',
       '✕ Close', 'Closes the window. Drag the head to move it; the grip in its bottom corner resizes it.'],
      ['★ المفضّلة', 'يضيف الأداة إلى رفّ المفضّلة أعلى الشريط أو يزيلها منه.',
       '★ Favourite', 'Adds the tool to the favourites shelf at the top of the bar, or removes it.'],
      ['? شرح الأداة', 'يفتح دليل الاستخدام في تبويب جديد على شريحة هذه الأداة نفسها.',
       '? Explain this tool', 'Opens the user guide in a new tab, on this very tool\'s slide.'],
      ['📷 تصوير الأداة ونسخ الصورة', 'يلتقط النافذة كما تراها وينسخها صورةً إلى الحافظة — الصقها مباشرة في محادثة أو مستند. لا يُنزَّل ملف، ولا يُصوَّر إلا التبويب الظاهر أمامك. ✓ على الزرّ يعني أنها نُسخت.',
       '📷 Snap this tool and copy the picture', 'Captures the window exactly as you see it and copies it to the clipboard as an image — paste it straight into a chat or a document. No file is downloaded, and only the tab in front of you is ever captured. A ✓ on the button means it was copied.'],
      ['▢ تكبير', 'يملأ الصفحة بالنافذة، وضغطة ثانية تعيد حجمها.',
       '▢ Maximise', 'Fills the page with the window; press again to restore its size.'],
      ['▭ تصغير', 'يطوي النافذة إلى شريط أسفل الشاشة؛ انقره لتعود. ترتيب هذه الأزرار وشكلها من «المظهر ← المظهر ← شكل أزرار النافذة».',
       '▭ Minimise', 'Folds the window into a strip at the bottom of the screen; click it to bring it back. The order and look of these buttons come from “Appearance → Appearance → Window buttons”.'],
      ['افتح في وضع العمل', 'ينقل الأداة إلى وضع العمل بتبويبها ونصّها. لا يظهر في الأدوات التي لا تعمل في وضع العمل.',
       'Open in Work Mode', 'Moves the tool to Work Mode with its tab and its text. It does not appear on tools Work Mode cannot run.']
    ]),

    g('bar', '🧭', ['الشريط', RAIL_AR + ' ← المظهر ← الشريط'], ['Bar', RAIL_EN + ' → Appearance → Bar'], [
      ['موضع الشريط', 'يمين أو يسار أو أعلى أو أسفل الشاشة. الافتراضي: أسفل، ومن اختار جهة من قبل تبقى له. وعندما يكون في الأسفل تُترك مسافة في آخر الصفحة فلا يغطي شيئًا منها.',
       'Bar position', 'Right, left, top or bottom of the screen. Default: bottom; a side you chose before stays. At the bottom, a space is left at the end of the page so that the bar covers nothing.'],
      ['حجم الأيقونات', 'من 100% إلى 220% (الافتراضي 120%). إن لم تتّسع الشاشة يُعرض أكبر حجم ممكن ويقترح إخفاء فئة.',
       'Icon size', 'From 100% to 220% (default 120%). If the screen cannot fit it, the largest size that fits is used and hiding a category is suggested.'],
      ['الشفافية', 'من 35% إلى 100% — شفافية الشريط فوق الصفحة.',
       'Opacity', 'From 35% to 100% — how see-through the bar is over the page.'],
      ['تأثير التمرير', 'حركة الأيقونات تحت الماوس: تكبير Mac، تكبير، ارتفاع (الافتراضي)، توهّج، ارتداد، بدون.',
       'Hover effect', 'How icons react under the pointer: Mac magnify, zoom, lift (default), glow, jelly, none.'],
      ['عرض أدوات القسم', '«أيقونة + اسم» قائمة بأسماء الأدوات (الافتراضي)، أو «أيقونات فقط» شريط مضغوط تظهر الأسماء فيه عند التمرير.',
       'Show the section\'s tools', '“Icon + name” lists the tool names (default); “Icons only” is a compact strip with names on hover.'],
      ['إخفاء عند الحافة', 'يلتصق الشريط بحافة الشاشة ويعود حين يقترب الماوس — يوفّر المساحة.',
       'Tuck to the edge', 'The bar tucks against the screen edge and slides back when the pointer comes near — saves space.'],
      ['طيّ الشريط', 'الشارة الصغيرة على الشريط تطويه إلى أيقونة واحدة وتفتحه.',
       'Fold the bar', 'The small badge on the bar folds it down to one icon and back.'],
      ['الشكل المخصّص للساعة · الشكل المخصّص لأزرار «العرض والقراءة»', 'مفتاح لكل جزء، ومعه «الشكل»: «أخضر» أو «فاتح». الإطفاء يعيد الشكل السابق.',
       'Custom look for the clock · Custom look for the “View & reading” buttons', 'One switch per part, with its “Look”: “Green” or “Light”. Switching it off brings the previous look back.']
    ]),

    g('colors', '🎨', ['المظهر', RAIL_AR + ' ← المظهر ← المظهر'], ['Appearance', RAIL_EN + ' → Appearance → Appearance'], [
      ['اللون', 'عشرون لوناً جاهزاً لهويّة الشريط ونوافذ الأدوات (تركوازي هو الافتراضي): أحمر، عنابي، فوشيا، نيلي، كحلي، أزرق مخضر، زيتي، ليموني، كهرماني، بني، مرجاني، فحمي وغيرها.',
       'Colour', 'Twenty ready accent colours for the bar and tool windows (teal is the default): red, maroon, fuchsia, indigo, navy, teal, olive, lime, amber, brown, coral, charcoal and more.'],
      ['لون مخصّص', 'اختر أي لون من المنتقي — تتلوّن الواجهة وأنت تسحب ويُحفظ عند الإفلات — أو اكتب رمزه في الحقل بجانبه مثل #e11d48 (بـ# أو بدونها). الرمز الخاطئ يُعلَّم بالأحمر ولا يُحفظ.',
       'Custom colour', 'Pick any colour from the picker — the interface recolours as you drag and saves when you let go — or type its code in the field beside it, e.g. #e11d48 (with or without #). A wrong code is marked red and not saved.'],
      ['نمط الأزرار', 'خمسة عشر نمطًا: صلب، زجاجي، ثلجي، زجاج سائل، محدّد، داكن، واضح، نيون، متدرّج، هادئ، ناعم بارز، مجسّم، دائري، بسيط، ذهبي — شكل رسم أزرار الشريط. «ثلجي» أو «واضح» أوضح على المواقع المزدحمة.',
       'Button style', 'Fifteen styles: solid, glass, frosted, liquid glass, outlined, dark, clear, neon, gradient, tonal, soft 3D, 3D key, round, minimal, gold — how the bar\'s buttons are drawn. “Frosted” or “clear” read better on busy sites.'],
      ['شكل أزرار التصنيفات', 'أربعة أشكال لأزرار الشريط الرئيسية: «لون الشريط» (الافتراضي، ويتبع اللون ونمط الأزرار)، أو «لون لكل تصنيف»، أو «أبيض بلونين»، أو «أخضر وذهبي». الثلاثة الأخيرة ألوانها ثابتة. يسري الشكل على وضع العمل أيضًا.',
       'Category buttons', 'Four faces for the bar\'s main buttons: “Bar colour” (default, follows the colour and the button style), “A colour each”, “White, two-tone” or “Green and gold”. The last three have fixed colours. Work Mode wears the same face.'],
      ['شكل أيقونات الأدوات', 'خمسة أشكال: «لونان» (الافتراضي)، أو «بلاطة ملوّنة»، أو «خطوط رفيعة»، أو «أخضر وذهبي»، أو «الشكل السابق». لكل قسم لونه، وتسري على الشريط والبحث ونوافذ الأدوات ووضع العمل. شعارات الشركات تبقى كما هي.',
       'Tool icons', 'Five looks: “Two-tone” (default), “Colour tile”, “Thin lines”, “Green and gold” or “Previous look”. Each category has its own colour; the look covers the bar, the search, the tool windows and Work Mode. Company logos stay the same.'],
      ['الهوية الإسلامية', 'شكل نوافذ الأدوات الإسلامية وحدها: «القوس» (الافتراضي)، أو «الكلاسيكي» (الشكل السابق)، أو «أندلسية»، أو «عثمانية (إزنيق)»، أو «مملوكية»، أو «حجازية» — ألوان وزخارف وخطّ عناوين لكل هوية. لا يتغيّر شكل بقية الأدوات.',
       'Islamic identity', 'The look of the Islamic tools\' windows only: “Arch” (default), “Classic” (the look before it), “Andalusian”, “Ottoman (Iznik)”, “Mamluk” or “Hijazi” — each with its colours, ornament and heading font. The other tools keep their look.'],
      ['شكل أزرار النافذة', '«مع فاصل» (الافتراضي: أزرار النافذة ثم خطّ ثم أزرار الأداة)، أو «بدون فاصل»، أو «إشارات ماك» (دوائر حمراء وصفراء وخضراء).',
       'Window buttons', '“With divider” (default: the window buttons, a hairline, then the tool buttons), “No divider”, or “Mac lights” (red, yellow and green dots).'],
      ['شكل القائمة الجانبية', 'شكل قائمة نافذة الإعدادات نفسها: «أيقونات + عمود» (الافتراضي)، أو «قائمة بعناوين»، أو «لوحة ملوّنة». يتغيّر فورًا.',
       'Side menu style', 'The look of this settings window\'s own menu: “Icons + column” (default), “Headed list”, or “Coloured panel”. Changes at once.'],
      ['الشكل الزجاجي للأزرار مع الأيقونات', 'أزرار ومفاتيح زجاجية بأيقونة مرسومة لكل زرّ في الأدوات وصفحات الإضافة. مفعّل افتراضيًا؛ إطفاؤه يعيد كل زرّ إلى شكله الأصلي.',
       'Glass buttons with icons', 'Glass buttons and switches, with a drawn icon on every button in the tools and extension pages. On by default; switching it off returns each button to its own look.']
    ]),

    g('fonts', '🔤', ['الخطوط', RAIL_AR + ' ← المظهر ← الخطوط'], ['Fonts', RAIL_EN + ' → Appearance → Fonts'], [
      ['خط الواجهة', 'خط النظام (الافتراضي) أو واحد من 12 خطًا عربيًا مدمجًا (تجوّل، القاهرة، المراعي…). يسري على الشريط والنوافذ وصفحات الإضافة، ويعمل بلا إنترنت.',
       'Interface font', 'The system font (default) or one of 12 bundled Arabic fonts (Tajawal, Cairo, Almarai…). Applies to the bar, the windows and the extension pages, and works offline.'],
      ['خط مثبّت على جهازك', 'اكتب اسم أي خط موجود على جهازك ثم «تطبيق».',
       'A font installed on this device', 'Type the name of any font on your machine, then “Apply”.'],
      ['طبّق الخط أيضاً على المواقع التي أتصفّحها', 'يفرض الخط المختار على نصوص المواقع أيضًا، ويترك أيقونات المواقع والكود كما هي. مطفأ افتراضيًا.',
       'Use this font on the sites I browse too', 'Forces the chosen font on website text too, leaving icon fonts and code alone. Off by default.'],
      ['حجم النص', '«عادي» أو «كبير» أو «كبير جداً» (100% أو 125% أو 150%) لنص الشريط ونوافذ الأدوات والرسائل.',
       'Text size', '“Normal”, “Large” or “Extra large” (100%, 125% or 150%) for the text of the bar, the tool windows and the messages.']
    ]),

    g('clock', '🕒', ['الوقت', RAIL_AR + ' ← المظهر ← الوقت'], ['Time', RAIL_EN + ' → Appearance → Time'], [
      ['عرض الوقت والتاريخ على الشريط', 'يُظهر شريحة الساعة على الشريط أو يخفيها (مفعّل افتراضيًا).',
       'Show the time and date on the bar', 'Shows or hides the clock chip on the bar (on by default).'],
      ['الشكل', 'بارز، مركّب، بلون الهوية، بلا خلفية، نتيجة، رقمي.',
       'Look', 'Bold, stacked, accent, no fill, calendar, digital.'],
      ['ماذا يُعرض', 'وقت وتاريخ، أو الوقت فقط، أو التاريخ فقط، أو الصلاة القادمة.',
       'What it shows', 'Time and date, time only, date only, or the next prayer.'],
      ['صيغة الوقت', '12 ساعة (الافتراضي) أو 24 ساعة.',
       'Time format', '12-hour (default) or 24-hour.'],
      ['صيغة التاريخ', 'يوم وشهر، أو هجري، أو اسم اليوم.',
       'Date format', 'Day and month, Hijri, or weekday.'],
      ['نقرة على الساعة', 'تبدّل بين 12 و24 ساعة، والمرور فوقها يفتح بطاقة اليوم: الميلادي والهجري والطقس والصلاة القادمة والمناسبات والتذكيرات.',
       'Click the clock', 'Toggles 12/24-hour; hovering opens today\'s card: Gregorian and Hijri dates, the weather, the next prayer, occasions and reminders.'],
      ['عرض الطقس بجوار اسم اليوم في بطاقة اليوم', 'أيقونة الطقس ودرجة الحرارة بجوار اسم اليوم في بطاقة اليوم، لمدينة مواقيت الصلاة. الضغط عليها يفتح لوحة الطقس: الحالة والمحسوسة والعظمى والصغرى والرطوبة والرياح واحتمال المطر، والساعات القادمة خلف زرّ «التفاصيل». مفعّل افتراضيًا.',
       'Show the weather beside the weekday in the day card', 'A weather icon and the temperature beside the weekday in the day card, for your prayer-times city. Clicking it opens the weather panel: conditions, feels-like, high and low, humidity, wind and chance of rain, with the coming hours behind the “Details” button. On by default.'],
      ['إظهار لوحة الطقس كاملة في البطاقة', 'تظهر لوحة الطقس دائمًا داخل بطاقة اليوم. بدونها تظهر اللوحة عند الضغط على الحرارة بجوار اليوم. مطفأ افتراضيًا.',
       'Show the full weather panel in the card', 'The weather panel always shows inside the day card. Without it, the panel opens when you click the temperature beside the day. Off by default.'],
      ['وحدة الحرارة', '°C (الافتراضي) أو °F. البيانات من Open-Meteo بإحداثيات المدينة فقط، وتُحفظ 30 دقيقة.',
       'Temperature unit', '°C (default) or °F. The data comes from Open-Meteo with the city\'s coordinates only, and is kept for 30 minutes.']
    ]),

    g('keys', '⌨', ['لوحة المفاتيح', RAIL_AR + ' ← لوحة المفاتيح'], ['Keyboard', RAIL_EN + ' → Keyboard'], [
      ['سجّل الاختصار', 'اختر أداة من القائمة، اضغط «سجّل الاختصار»، ثم اضغط Ctrl أو Alt مع حرف. Esc يلغي. الاختصار المستخدم ينتقل إلى الأداة الجديدة، وكل اختصار في القائمة يُحذف بزرّه.',
       'Record shortcut', 'Pick a tool, press “Record shortcut”, then press Ctrl or Alt with a letter. Esc cancels. A shortcut already in use moves to the new tool, and each one in the list has its own delete button.'],
      ['الاختصارات الافتراضية لكل الأدوات', 'Alt+K ثم حرف القسم ثم حرف الأداة — لكل أداة اختصار بلا إعداد، والاختصارات التي سجّلتها بنفسك تسبقها، وإطفاؤه يعيد Alt+K للموقع. تحته خانة «Ctrl+K (⌘K) يفتح البحث في الأدوات على كل المواقع»: مطفأة في الأصل فيبقى Ctrl+K للمواقع، وإن شغّلتها فلك أن توقف Ctrl+K في موقع بعينه ليبقى له. واختصار المتصفّح للبحث (أدناه) يعمل دائمًا.',
       'Built-in shortcuts for every tool', 'Alt+K, then the section letter, then the tool letter — every tool has a shortcut with no setup, and the shortcuts you recorded yourself come first; turning it off gives Alt+K back to the site. Below it, the box “Ctrl+K (⌘K) opens tool search on every site” is off by default, so sites keep Ctrl+K; if you turn it on, you can still stop Ctrl+K on one site so the site keeps it. The browser shortcut for search (below) always works.'],
      ['⌨ اعرض قائمة الاختصارات الافتراضية', 'يفتح لوحة الحروف على الشاشة لترى كل اختصار.',
       '⌨ Show the built-in shortcut list', 'Opens the letter sheet on screen so you can see every shortcut.'],
      ['اختصارات جاهزة بحرف واحد', 'Alt+H يخفي الشريط ويُظهره · Alt+Q يغلق كل النوافذ · Alt+E يخفي الشريط عند الحافة · Alt+R شريط الالتقاط العائم · Alt+W يفتح واتساب ويب · Alt+B تمويه واتساب · Alt+M يفتح ماسنجر · Alt+N تمويه ماسنجر · Alt+F ملء الفورم بلمسة · Alt+P إظهار كلمات المرور وإخفاؤها · Alt+Y تحويل الصفحة إلى Markdown · Alt+G تبديل غضّ البصر · ⌘K/Ctrl+K البحث في الأدوات (إن شغّلت خانته). لا تعمل وأنت تكتب داخل حقل، إلا B وN وF وP فتعمل فيه أيضًا. تظهر في القائمة بعلامة «افتراضي»، وتغيّرها أو تحذفها هنا. وخارج القائمة: Ctrl+Alt+J داخل أي حقل يحوّل لغة الكيبورد للنص (على Mac: Control+Option+J).',
       'One-key shortcuts that ship', 'Alt+H hides and shows the bar · Alt+Q closes every window · Alt+E tucks the bar at the edge · Alt+R the floating capture bar · Alt+W opens WhatsApp Web · Alt+B the WhatsApp blur · Alt+M opens Messenger · Alt+N the Messenger blur · Alt+F fills the form in one press · Alt+P shows and hides passwords · Alt+Y converts the page to Markdown · Alt+G toggles gaze blur · ⌘K/Ctrl+K searches the tools (once you tick its box). They do nothing while you type in a field, except B, N, F and P, which work there too. They show in the list marked “default”; change or remove them here. Outside the list: Ctrl+Alt+J inside any field converts the keyboard language of the text (on a Mac: Control+Option+J).'],
      ['اختصارات المتصفّح', 'Alt+Shift+S يفعل ما تفعله أيقونة الإضافة · Alt+Shift+Y يُخفي الشريط ويُظهره · Alt+Shift+K يفتح البحث في الأدوات (وفي صفحة لا يظهر فيها الشريط يُفتح «وضع العمل») · Alt+Shift+L يحوّل لغة الكيبورد للنص في الحقل. تعمل في أي صفحة، حتى وأنت تكتب داخل حقل. على Mac اضغط Ctrl+Shift بدل Alt+Shift. ليست في هذه الشاشة: تغيّرها من صفحة إدارة الإضافات في Chrome أو Edge ← «اختصارات لوحة المفاتيح».',
       'Browser shortcuts', 'Alt+Shift+S does what the extension\'s icon does · Alt+Shift+Y hides and shows the bar · Alt+Shift+K opens the tool search (on a page where the bar cannot appear, Work Mode opens) · Alt+Shift+L converts the keyboard language of the text in the field. They work on any page, even while you type in a field. On a Mac press Ctrl+Shift instead of Alt+Shift. They are not on this screen: change them on the “Manage extensions” page of Chrome or Edge → “Keyboard shortcuts”.']
    ]),

    g('options', '⚙', ['الإعدادات العامة', OPT_AR], ['General settings', OPT_EN], [
      ['إظهار الشريط على الصفحات', 'يشغّل الشريط على المواقع أو يطفئه كليًا — مثل Alt+H وAlt+Shift+Y وأيقونة الإضافة في شريط أدوات المتصفّح.',
       'Show the bar on pages', 'Turns the floating bar on or off on websites — same as Alt+H, Alt+Shift+Y and the extension\'s icon in the browser toolbar.'],
      ['الموضع الافتراضي / اللون الأساسي', 'نفس إعدادَي الموضع واللون في نافذة الإعدادات (واللون المخصّص يظهر باسم «لون مخصّص» ورمزه).',
       'Default position / accent colour', 'The same position and colour settings as the settings window (a custom colour shows as “Custom colour” with its code).'],
      ['اللغة · Language', 'العربية أو English — لغة الإضافة كلها: الشريط والأدوات وهذا الدليل، مثل «اللغة» في نافذة الإعدادات.',
       'Language · اللغة', 'Arabic or English — the language of the whole extension: the bar, the tools and this guide, like “Language” in the settings window.'],
      ['💾 افتح النسخ الاحتياطي', 'يفتح صفحة النسخ الاحتياطي: «⬇ احفظ نسخة في ملف»، و«⬆ استرجِع من ملف» مع معاينة ما سيتغيّر، و«↺ إعادة التعيين» مع نسخة تلقائية وتراجع بضغطة. الاسترجاع يدمج الملاحظات والتقويم وغيرهما مع ما على هذا الجهاز، وتختار ما تنقله. و«💽 المساحة على هذا الجهاز» يعرض ما يشغل المساحة. تغييرات هذه الصفحة تظهر في الصفحات المفتوحة فورًا، بلا إعادة تحميل.',
       '💾 Open backup', 'Opens the backup page: “⬇ Save a copy to a file”, “⬆ Restore from a file” with a preview of what will change, and “↺ Reset” with an automatic copy and one-press undo. A restore merges notes, the calendar and more with what is on this computer, and you choose what to bring. “💽 Space on this device” shows what takes up space. Changes on this page show on your open pages at once, with no reload.'],
      ['وضع مبسّط', 'أدوات أقلّ في الشريط، وأسماء تحت الأيقونات، وخط أكبر. أطفئه فيعود كل شيء كما كان.',
       'Simple mode', 'Fewer tools on the bar, names under the icons and larger text. Turn it off and everything goes back as it was.'],
      ['حجم النص', '«عادي» أو «كبير» أو «كبير جداً» (100% أو 125% أو 150%): يكبّر نص الشريط ونوافذ الأدوات في كل المواقع.',
       'Text size', '“Normal”, “Large” or “Very large” (100%, 125% or 150%): makes the text of the bar and the tool windows larger on every website.'],
      ['توفير البيانات', 'لباقة إنترنت محدودة أو اتصال ضعيف: يوقف التحميل المسبق للروابط، والتحديث التلقائي لقائمة الإعلانات، وتنزيل الآية التالية مسبقًا، ويجعل اختبار السرعة خفيفًا، ويسألك قبل تنزيل الملفات الكبيرة.',
       'Data saver', 'For a limited plan or a weak connection: stops preloading links, the automatic ad-list update and fetching the next verse ahead, makes the speed test light, and asks before downloading large files.']
    ]),

    g('device', '🔒', ['التنبيهات والجهاز المشترك', OPT_AR + ' — أسفل صفحة «الإعدادات العامة»'], ['Alerts and shared computers', OPT_EN + ' — lower on the “General settings” page'], [
      ['إسكات ساعتين', 'ضغطة واحدة تُسكت كل التنبيهات ساعتين، ثم تعود وحدها: الأذان يصير إشعارًا صامتًا، وتتوقّف نوافذ الأذكار والتلاوة وتنبيهات التقويم والمنبّهات، وتختفي الملاحظات العائمة. وفي الشريط زرّ «إسكات» يفعل الشيء نفسه، ويوقف أولًا الصوت الذي يعمل الآن، ويعرض «+ ساعة» لتمديده.',
       'Silence for 2 hours', 'One press silences every alert for 2 hours, then they return by themselves: the adhan becomes a silent notification, the adhkar and recitation popups and the calendar and alarm alerts stop, and floating notes are hidden. The “Silence” button on the bar does the same, stops any sound playing now first, and offers “+ 1 hour” to extend it.'],
      ['التنبيهات والأذان على هذا الملف الشخصي', 'عندك جهازان؟ أطفئه هنا ليرنّ الأذان في مكان واحد فقط. ينطبق على الأذان والتذكيرات معًا، على هذا الملف الشخصي من المتصفّح فقط، ولا ينتقل مع النسخة الاحتياطية. وبعد الاسترجاع تُسأل: هل ترنّ التنبيهات هنا أيضًا؟',
       'Alerts and adhan in this profile', 'Two computers? Turn it off here so the adhan rings in one place only. It covers the adhan and the reminders together, in this browser profile only, and it does not travel with a backup. After a restore you are asked whether alerts should ring here too.'],
      ['أخفِ عناوين التذكيرات في الإشعارات', 'يقول الإشعار «لديك تذكير» بلا عنوانه، فلا يقرؤه غيرك. أسماء الصلوات تبقى.',
       'Hide reminder titles in notifications', 'The notification says “You have a reminder” without its title, so nobody else reads it. Prayer names stay.'],
      ['اسم هذا الجهاز أو الملف الشخصي', 'مثل «البيت» أو «العمل»، لتعرف من أين جاء الإشعار أو ملف النسخة.',
       'Name of this computer or profile', 'Such as “Home” or “Work”, so you can tell where a notification or a backup file came from.'],
      ['عند الفتح من نافذة متخفّية، افتح واتساب والعارض والنوافذ الجانبية', '«داخل النافذة المتخفّية نفسها» أو «في نافذتي العادية». يعمل الشريط هناك فقط إن سمحت للإضافة بذلك من صفحة الإضافات في المتصفّح، ولا يُحفظ من النافذة المتخفّية إلا ما تضغط عليه «حفظ».',
       'When opened from an Incognito window, open WhatsApp, the viewer and side windows', '“Inside the same Incognito window” or “In my normal window”. The bar works there only if you allow the extension on the browser\'s extensions page, and in an Incognito window only what you click “Save” on is kept.'],
      ['قفل الجهاز المشترك', 'كلمة سرّ واحدة (4 أحرف على الأقل) تقفل الملاحظات ودفتر المال والتقويم وجلسات التبويبات، واستعمال مفتاح المساعد الذكي إن حفظته. «احفظ كلمة السر» يفعّله، ثم «اقفل الآن»، و«يُقفل بعد عدم الاستعمال» (5 دقائق أو 15 دقيقة أو ساعة)، و«أزل كلمة السر». هذا قفل للشاشة لا تشفير: البيانات تبقى غير مشفّرة في المتصفّح. ونسيان كلمة السر حلّه الوحيد «امسح بياناتي». والأداة المقفلة على موقع لا تطلب كلمة السر فوق الموقع: تعرض «اكتب كلمة السر في صفحة الإضافة، لا فوق موقع.» وزرّ «افتح صفحة الإضافة»، وبعد فتح القفل هناك تُفتح الأداة في نافذتها تلقائيًّا.',
       'Shared computer lock', 'One password (at least 4 characters) locks notes, the money book, the calendar and tab sessions, and the use of the AI assistant key if you saved one. “Save password” turns it on, then “Lock now”, “Lock after no use for” (5 minutes, 15 minutes or 1 hour) and “Remove password”. This is a screen lock, not encryption: the data stays unencrypted in the browser. A forgotten password has one way out: “Wipe my data”. A locked tool on a website never asks for the password over the site: it shows “Type the password on the extension page, not over a website.” and an “Open extension page” button; once unlocked there, the tool opens in its window by itself.'],
      ['امسح بياناتي', 'لجهاز مشترك، أو قبل أن تسلّم الجهاز لغيرك: يمسح كل ما حفظته الإضافة على هذا الملف الشخصي، ومعه الخزنة والمفاتيح وكل الإعدادات. للتأكيد اكتب «امسح». لا نسخة تلقائية قبله ولا «تراجع» بعده، فاحفظ نسخة في ملف أولًا إن أردت الاحتفاظ بشيء.',
       'Wipe my data', 'For a shared computer, or before you hand the computer to someone else: wipes everything the extension saved in this profile, including the vault, the keys and every setting. To confirm, type “WIPE”. No automatic copy before it and no “Undo” after it, so save a copy to a file first if you want to keep anything.']
    ]),

    g('aikeys', '🤖', ['مفاتيح المساعد الذكي', 'زرّ ⚙ داخل نافذة «المساعد الذكي» — تفتح في تبويب مستقل'], ['AI assistant keys', 'The ⚙ button inside the “AI assistant” window — opens in its own tab'], [
      ['المزوّد', 'بروف، أو Claude، أو ChatGPT، أو Gemini — من يجيب في المحادثة.',
       'Provider', 'PROF, Claude, ChatGPT or Gemini — who answers in the chat.'],
      ['الموديل', 'اسم النموذج لذلك المزوّد (لـClaude وChatGPT وGemini).',
       'Model', 'The model name for that provider (Claude, ChatGPT, Gemini).'],
      ['مفتاح API', 'مفتاحك أنت، يُحفظ على جهازك ولا يُرسَل إلا إلى المزوّد نفسه. «إظهار» يكشفه مؤقّتًا.',
       'API key', 'Your own key, stored on your machine and sent only to that provider. “Show” reveals it briefly.'],
      ['عنوان الـ API ومعرّف المساعد (token)', 'لمزوّد «بروف» فقط: عنوان الخادم ورمز المساعد.',
       'API URL and assistant token', 'For the PROF provider only: the server URL and the assistant token.'],
      ['حفظ / جرّب الاتصال / احذف المفتاح المحفوظ', '«حفظ» يكتب الحقول، و«جرّب الاتصال» يتأكّد أن المزوّد يجيب، و«احذف المفتاح المحفوظ» يمسح المفتاح بعد ضغطة تأكيد.',
       'Save / Test connection / Delete saved key', '“Save” writes the fields, “Test connection” checks that the provider answers, and “Delete saved key” erases the key after a confirming press.'],
      ['بريد حساب Google للروابط (Gmail وDrive وCalendar وYouTube والبحث وGemini وNotebookLM)', 'اكتب بريد الحساب كما يظهر في Google، فتُفتح هذه الروابط به. اتركه فارغًا لتختار من «أو الحساب بترتيبه في Google». يبقى على هذا الجهاز ولا يدخل النسخة الاحتياطية.',
       'Google account e-mail for the links (Gmail, Drive, Calendar, YouTube, Search, Gemini and NotebookLM)', 'Type the account\'s address as Google shows it, and these links open with it. Leave it empty to pick from “Or the account by its position in Google”. It stays on this computer and does not go into a backup.']
    ]),

    g('dock', '🗔', ['إعدادات وضع العمل', 'زرّ الإعدادات في شريط وضع العمل (الشاشة المستقلّة)'], ['Work Mode settings', 'The settings button on the Work Mode bar (its own screen)'], [
      ['اتجاه الشريط', 'أفقي (الافتراضي) أو عمودي — خاص بوضع العمل.',
       'Bar orientation', 'Horizontal (default) or vertical — Work Mode only.'],
      ['مظهر مشترك', 'تأثير التمرير، وحجم الأيقونات، وطريقة العرض، والشفافية، والإخفاء عند الحافة، والخط — نفس إعدادات الشريط.',
       'Shared look', 'Hover effect, icon size, list style, opacity, tuck to the edge and font — the same settings as the floating bar.'],
      ['أدوات وضع العمل', 'مربّع لكل أداة يخفيها من شريط وضع العمل وحده، وتبقى على الشريط العائم.',
       'Work Mode tools', 'A checkbox per tool hides it from the Work Mode bar only; it stays on the floating bar.']
    ])
  ];

  /* v0.140.11 — a screenshot of every settings screen (guide-img/set-<id>.png) and, per
     item in order, where its numbered pin sits on that picture: [x%, y%] of the image,
     or null when the setting is not on that screen (the fold badge lives on the rail).
     A third member `1` marks the END of a label's text (its left edge in Arabic): the
     pin sits just before it instead of centred on it, so it never covers the words
     however small the picture is drawn. Measured from the real UI (the rail's settings
     window, help.html, aikeys.html, app.html) — a screen that changes layout needs a
     new picture AND new numbers. v0.164.1: every rail screen re-shot and re-measured.
     v0.210.0 (phase 22): every screen re-shot (Arabic + English) and re-measured. The tools
     screen is shot with the categories folded, so the tool switch, ⌨ and ★ have no pin. */
  var PINS = {
    setup:   [null, [83.8, 22.4, 1], null, null, null],
    gen:     [[68.2, 43.2, 1], [45.9, 57.4, 1], [76.3, 75.4], [73.7, 94], [75, 14.5, 1], [66.5, 24, 1], [76.3, 35.9]],
    tools:   [[51, 30.6], null, [9.9, 30.6], null, null, [77.2, 16.4, 1], [55.6, 23.1], [11.9, 23.1]],
    links:   [[55.1, 33.5], [13.2, 57.6, 1], [32.7, 64.1]],
    /* v1.0.41 — «تصنيفاتي» (set-mine.png, real extension, one example category); the bar's own buttons are not on it */
    mine:    [[6.9, 18.8], [42.8, 27.1], [52.3, 90], [17.2, 61.5], null],
    win:   [[6.1, 5.8], [44.5, 5.8], [30.5, 5.8], [37.5, 5.8], [13.2, 5.8], [20.2, 5.8], [51.6, 5.8]],
    bar:     [[49.9, 11.9, 1], [49.2, 21, 1], [54, 31.1, 1], [51.9, 38.6, 1], [46, 50.9, 1], [14.6, 95.9, 1], null, [42, 64.2, 1]],
    colors: [[56.9,8.9,1],[45.7,17.3,1],[53.3,21.4,1],[47.4,37.5,1],[47.7,55.1,1],[50.4,72.1,1],[49.7,84.2,1],[48.1,90.4,1],[38.5,96.8,1]],
    fonts:   [[51.5, 18, 1], [9.9, 58.5], [29.3, 86.9, 1], [52.1, 73.7, 1]],
    /* v1.0.41 — items 7-9 (weather) came after this picture: no pin until set-clock is re-shot */
    clock:   [[35.9, 19.4, 1], [56, 34.3, 1], [52.5, 53.9, 1], [51.2, 73.6, 1], [50.8, 87.3, 1], [10.5, 23.6, 1], null, null, null],
    keys:    [[12.2, 21.1], [60.6, 69.4, 1], [44.2, 89.9], [36.1, 26.6, 1], null],
    options: [[80.9, 24.2, 1], [65.8, 20.6, 1], [35.7, 20.6, 1], null, [84.2, 47.4, 1], [70, 43.8, 1], [83.5, 74.4, 1]],
    device:  [[82.6, 4.7, 1], [61.3, 7, 1], [47, 7, 1], [81.3, 29.5, 1], [83.5, 39, 1], [81.2, 61.1, 1], [85.7, 79.3, 1]],
    aikeys:  [[89.7, 16.2, 1], null, [71.3, 40.9, 1], [84.5, 23.1, 1], [11.6, 57.5], [12.6, 72.2, 1]],
    dock:    [[75.2, 9.6, 1], [56.4, 6.8, 1], [66.2, 82.1, 1]]
  };
  /* v0.210.0 — the same pins on the English shots (guide-img/en/set-<id>.webp: the real
     English UI, laid out left-to-right). With a third member 1 the pin sits just AFTER the label's end
     (its right edge). An item missing here falls back to the Arabic pin mirrored (100 − x),
     which is right for a mirrored layout such as the window head (units). */
  var PINS_EN = {
    setup:   [null, [27.2, 20.8, 1], null, null, null],
    gen:     [[25.2, 41.3, 1], [68, 56.6, 1], [25.9, 77.6], [24, 94.5], [27.9, 13.2, 1], [32.4, 24.2, 1], [26.8, 34.8]],
    tools:   [[49, 35.5], null, [90.1, 35.5], null, null, [22.8, 14.9, 1], [46, 23.7], [47.5, 28.6]],
    links:   [[45.2, 32.5], [96.2, 56.3, 1], [67.3, 62.6]],
    win:     [[93.9, 5.9], [55.5, 5.9], [69.5, 5.9], [62.5, 5.9], [86.8, 5.9], [79.8, 5.9], [48.4, 5.9]],
    bar:     [[50.3, 11.4, 1], [47.2, 20, 1], [46.3, 31.6, 1], [50.6, 38.9, 1], [61.9, 50.1, 1], [88.2, 95.5, 1], null, [62.4, 62.8, 1]],
    colors: [[45.2,8.6,1],[57.7,16.8,1],[50.4,20.8,1],[55.5,36.5,1],[48.4,55,1],[53.4,72.9,1],[54.3,84.6,1],[53.9,90.7,1],[61.5,96.9,1]],
    fonts:   [[51.9, 17.8, 1], [89.8, 58.6], [73.5, 86.8, 1], [47.2, 73.9, 1]],
    clock:   [[70.3, 19.4, 1], [43.5, 37.5, 1], [52.1, 56.1, 1], [50.4, 74.7, 1], [50.1, 87.8, 1], [92.3, 25.2, 1], null, null, null],
    /* no English shot of «تصنيفاتي» yet: the page shows the Arabic picture, so the same (unmirrored) pins */
    mine:    [[6.9, 18.8], [42.8, 27.1], [52.3, 90], [17.2, 61.5], null],
    keys:    [[85.9, 20.2], [42, 67.4, 1], [55.8, 90.4], [70.1, 25.5, 1], null],
    options: [[19, 24.2, 1], [33.8, 20.6, 1], [67.6, 20.6, 1], null, [17.2, 47.4, 1], [29.2, 43.8, 1], [15.5, 74.4, 1]],
    device:  [[20.4, 4.5, 1], [39.1, 6.8, 1], [54.6, 6.8, 1], [19.5, 28.7, 1], [18.7, 37.9, 1], [20.6, 59.3, 1], [15.4, 78.5, 1]],
    aikeys:  [[13.1, 15.6, 1], null, [30.4, 39.4, 1], [12.9, 22.2, 1], [88.2, 57.1], [87.2, 72.2, 1]],
    dock:    [[32.1, 9.3, 1], [57.2, 6.7, 1], [36.8, 82.1, 1]]
  };
  /* v0.206.0 (lt-size): a screen whose picture is byte-identical to another file uses
     that file — «رأس نافذة الأداة» is shown over the units tool's window (set-win.png
     was an exact copy of units.png). A re-shot that differs → drop it from here. */
  var SAME_IMG = { win: 'units' };
  window.SYF_GUIDE_SETTINGS.forEach(function (s) {
    if (!PINS[s.id]) return;
    /* v0.210.0 — `base` feeds SYF_GUIDE_IMG (guide-data.js), which picks guide-img/en/<base>.webp in English */
    s.base = SAME_IMG[s.id] || 'set-' + s.id;
    s.img = 'guide-img/' + s.base + '.png';
    s.items.forEach(function (it, i) {
      it.pin = PINS[s.id][i] || null;
      var e = (PINS_EN[s.id] || [])[i];
      if (e) it.pinEn = e;
    });
  });
}());
