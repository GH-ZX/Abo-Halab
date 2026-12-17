// Abo Halab: language, mode, copy, save and share. No libraries.
(function () {
  "use strict";

  var root = document.documentElement;

  var WORDS = {
    ar: {
      title: "أبو حلب",
      langShort: "EN",
      langAria: "English",
      modeAria: "تبديل الوضع الفاتح والداكن",
      name: "أبو حلب",
      nameFancy: "أبُـو حَـلَـب",
      tagline: "شحن ألعاب وتطبيقات، خدمات رقمية واشتراكات ذكاء اصطناعي.",
      svcGames: "ألعاب",
      svcApps: "تطبيقات",
      svcServices: "خدمات",
      svcAi: "ذكاء اصطناعي",
      contact: "تواصل معنا",
      telegram: "راسلنا على تلغرام",
      follow: "تابعنا",
      instagram: "إنستغرام",
      tiktok: "تيك توك",
      facebook: "فيسبوك",
      facebookMeta: "صفحتنا",
      payHeading: "الدفع",
      shamcash: "شام كاش",
      payNote: "امسح الرمز من تطبيق شام كاش لتحويل المبلغ مباشرة.",
      qrAlt: "رمز QR لحساب شام كاش",
      account: "رقم الحساب",
      copy: "نسخ الرقم",
      copied: "تم النسخ",
      copiedToast: "تم نسخ رقم الحساب",
      save: "حفظ الرمز",
      saved: "تم حفظ الرمز",
      share: "شارك الصفحة",
      linkCopied: "تم نسخ رابط الصفحة",
      failed: "تعذّر ذلك، حاول مرة أخرى"
    },
    en: {
      title: "Abo Halab",
      langShort: "ع",
      langAria: "العربية",
      modeAria: "Switch light and dark mode",
      name: "Abo Halab",
      nameFancy: "Abo Halab",
      tagline: "Game and app top-ups, digital services and AI subscriptions.",
      svcGames: "Games",
      svcApps: "Apps",
      svcServices: "Services",
      svcAi: "AI",
      contact: "Get in touch",
      telegram: "Message us on Telegram",
      follow: "Follow us",
      instagram: "Instagram",
      tiktok: "TikTok",
      facebook: "Facebook",
      facebookMeta: "Our page",
      payHeading: "Payment",
      shamcash: "ShamCash",
      payNote: "Scan the code in the ShamCash app to send the money directly.",
      qrAlt: "QR code for the ShamCash account",
      account: "Account number",
      copy: "Copy number",
      copied: "Copied",
      copiedToast: "Account number copied",
      save: "Save code",
      saved: "Code saved",
      share: "Share this page",
      linkCopied: "Page link copied",
      failed: "That didn't work, please try again"
    }
  };

  var lang = root.getAttribute("data-lang") === "en" ? "en" : "ar";
  var t = function (key) { return WORDS[lang][key] || WORDS.ar[key] || ""; };

  /* ---------- Language ---------- */

  function applyLang(next, animate) {
    lang = next;
    if (animate) flashTheming();
    root.lang = next;
    root.dir = next === "ar" ? "rtl" : "ltr";
    root.setAttribute("data-lang", next);
    document.title = t("title");
    document.querySelectorAll("[data-i18n]").forEach(function (el) { el.textContent = t(el.getAttribute("data-i18n")); });
    document.querySelectorAll("[data-i18n-aria]").forEach(function (el) { el.setAttribute("aria-label", t(el.getAttribute("data-i18n-aria"))); });
    document.querySelectorAll("[data-i18n-alt]").forEach(function (el) { el.setAttribute("alt", t(el.getAttribute("data-i18n-alt"))); });
    // The language button names the other language in its own script.
    document.getElementById("lang").setAttribute("lang", next === "ar" ? "en" : "ar");
  }

  document.getElementById("lang").addEventListener("click", function () {
    var next = lang === "ar" ? "en" : "ar";
    try { localStorage.setItem("lang", next); } catch (e) {}
    applyLang(next, true);
  });

  /* ---------- Mode ---------- */

  function flashTheming() {
    root.classList.add("theming");
    window.clearTimeout(flashTheming.timer);
    flashTheming.timer = window.setTimeout(function () { root.classList.remove("theming"); }, 500);
  }

  function setMeta(mode) {
    document.querySelectorAll('meta[name="theme-color"]').forEach(function (m) {
      m.setAttribute("content", mode === "dark" ? "#071012" : "#EDF2EF");
    });
  }

  document.getElementById("mode").addEventListener("click", function () {
    var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    flashTheming();
    root.setAttribute("data-theme", next);
    setMeta(next);
    try { localStorage.setItem("mode", next); } catch (e) {}
  });

  // Follow the phone's own setting until the visitor picks a mode here.
  var media = window.matchMedia("(prefers-color-scheme: dark)");
  var follow = function (e) {
    var saved = null;
    try { saved = localStorage.getItem("mode"); } catch (err) {}
    if (saved) return;
    flashTheming();
    root.setAttribute("data-theme", e.matches ? "dark" : "light");
  };
  if (media.addEventListener) media.addEventListener("change", follow);
  try { if (localStorage.getItem("mode")) setMeta(root.getAttribute("data-theme")); } catch (e) {}

  /* ---------- Toast ---------- */

  var toast = document.getElementById("toast");
  function say(text) {
    toast.textContent = text;
    toast.classList.add("is-on");
    window.clearTimeout(say.timer);
    say.timer = window.setTimeout(function () { toast.classList.remove("is-on"); }, 2200);
  }

  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(text);
    return new Promise(function (resolve, reject) {
      var area = document.createElement("textarea");
      area.value = text;
      area.setAttribute("readonly", "");
      area.style.position = "fixed";
      area.style.opacity = "0";
      document.body.appendChild(area);
      area.select();
      var ok = false;
      try { ok = document.execCommand("copy"); } catch (e) {}
      document.body.removeChild(area);
      ok ? resolve() : reject();
    });
  }

  /* ---------- Copy the account number ---------- */

  var copyBtn = document.getElementById("copy");
  var account = document.getElementById("account").getAttribute("data-value");
  copyBtn.addEventListener("click", function () {
    copyText(account).then(function () {
      var label = copyBtn.querySelector("[data-i18n]");
      copyBtn.classList.add("is-done");
      label.textContent = t("copied");
      say(t("copiedToast"));
      window.clearTimeout(copyBtn.timer);
      copyBtn.timer = window.setTimeout(function () {
        copyBtn.classList.remove("is-done");
        label.textContent = t("copy");
      }, 2200);
    }, function () { say(t("failed")); });
  });

  /* ---------- Save the code as a picture ----------
     A ready PNG on white, so the ShamCash app can pick it from the gallery.
     On a phone it opens the share sheet (Save Image); elsewhere it downloads. */

  var saveBtn = document.getElementById("save");
  saveBtn.addEventListener("click", function () {
    saveBtn.disabled = true;
    fetch("assets/shamcash-qr.png")
      .then(function (res) { if (!res.ok) throw new Error(); return res.blob(); })
      .then(function (blob) {
        var file = new File([blob], "Abo-Halab-ShamCash.png", { type: "image/png" });
        var touch = window.matchMedia("(pointer: coarse)").matches;
        if (touch && navigator.canShare && navigator.canShare({ files: [file] })) {
          return navigator.share({ files: [file] }).catch(function (err) {
            if (err && err.name === "AbortError") return;
            download(blob, file.name);
          });
        }
        download(blob, file.name);
        say(t("saved"));
      })
      .catch(function () { say(t("failed")); })
      .then(function () { saveBtn.disabled = false; });
  });

  function download(blob, name) {
    var url = URL.createObjectURL(blob);
    var a = document.createElement("a");
    a.href = url;
    a.download = name;
    document.body.appendChild(a);
    a.click();
    a.remove();
    window.setTimeout(function () { URL.revokeObjectURL(url); }, 4000);
  }

  /* ---------- Share the page ---------- */

  document.getElementById("share").addEventListener("click", function () {
    var url = location.origin + location.pathname;
    if (navigator.share) {
      navigator.share({ title: t("title"), url: url }).catch(function (err) {
        if (err && err.name === "AbortError") return;
        copyText(url).then(function () { say(t("linkCopied")); });
      });
      return;
    }
    copyText(url).then(function () { say(t("linkCopied")); }, function () { say(t("failed")); });
  });

  if (lang === "en") applyLang("en", false);
})();
