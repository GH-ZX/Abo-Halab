// Abo Halab: mode, copy, save and share. No libraries.
(function () {
  "use strict";

  var root = document.documentElement;

  // The page is Arabic only; these are the few words the script shows.
  var WORDS = {
    title: "أبو حلب",
    copy: "نسخ الرقم",
    copied: "تم النسخ",
    copiedToast: "تم نسخ رقم الحساب",
    saved: "تم حفظ الرمز",
    linkCopied: "تم نسخ رابط الصفحة",
    failed: "تعذّر ذلك، حاول مرة أخرى"
  };
  var t = function (key) { return WORDS[key] || ""; };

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

  setMeta(root.getAttribute("data-theme"));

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
      var label = copyBtn.querySelector("span");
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

})();
