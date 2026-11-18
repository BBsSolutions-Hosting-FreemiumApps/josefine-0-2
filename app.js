(function () {
  "use strict";

  var DEFAULT_CONFIG = {
    DEMO_MODE: true,
    showUnconfirmedPrices: false,
    sourceListedRates: [],
    contactEmail: "stargazerjosie@gmail.com",
    social: { handle: "@josiestargazer", instagramUrl: "[VERIFIED_INSTAGRAM_URL]", facebookUrl: "[VERIFIED_FACEBOOK_URL]", linksEnabled: false },
    integrations: { serverFormEndpoint: null, aiFaqEndpoint: null, analytics: false, newsletter: false }
  };

  var cfg = Object.assign({}, DEFAULT_CONFIG, window.JOSIE_DEMO_CONFIG || {});
  if (cfg.DEMO_MODE) {
    cfg.integrations = { serverFormEndpoint: null, aiFaqEndpoint: null, analytics: false, newsletter: false };
  }

  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }

  var SERVICES = {
    reading: "Reading",
    meditation: "Meditation session"
  };

  var FORMATS = {
    "video-call": "Video call — live online, worldwide",
    "prerecorded": "Prerecorded personal video",
    "face-to-face": "Face-to-face in the Netherlands",
    "walking": "Outdoor walking reading/coaching (Netherlands)",
    "meditation-online-individual": "Meditation online — individual",
    "meditation-online-group": "Meditation online — small group",
    "meditation-inperson-individual": "Meditation in person — individual (Netherlands)",
    "meditation-inperson-group": "Meditation in person — small group (Netherlands)"
  };

  var READING_FORMATS = ["video-call", "prerecorded", "face-to-face", "walking"];

  var TIMEZONE_FALLBACK = [
    "UTC", "Europe/Amsterdam", "Europe/London", "Europe/Berlin", "Europe/Paris",
    "America/New_York", "America/Chicago", "America/Denver", "America/Los_Angeles",
    "America/Sao_Paulo", "Asia/Dubai", "Asia/Kolkata", "Asia/Tokyo",
    "Australia/Sydney", "Pacific/Auckland"
  ];

  function renderPrices() {
    var rates = {};
    (cfg.sourceListedRates || []).forEach(function (r) { rates[r.key] = r; });
    $$("[data-price-key]").forEach(function (el) {
      var rate = rates[el.getAttribute("data-price-key")];
      var show = cfg.showUnconfirmedPrices === true && rate && rate.verified === true && rate.amount != null;
      if (show) {
        el.textContent = rate.currency + " " + rate.amount + " — confirmed by Josie";
      } else if (rate && rate.note) {
        el.textContent = "Price to be confirmed — " + rate.note.toLowerCase();
      } else {
        el.textContent = "Price to be confirmed";
      }
    });
  }

  var DIALOGS = {
    "reading-video": {
      title: "Video-call reading — what to expect",
      body: [
        "A live one-to-one reading over video call, possible from anywhere in the world. You bring one clear question, and together you look at it using intuition and cards as a mirror.",
        "Practical preparation: a quiet spot, a stable connection and your question in mind. That is all. A reading is a moment of personal reflection — not a prediction and not a guarantee of an outcome.",
        "The price is confirmed personally by Josie; this demo shows “Price to be confirmed”."
      ]
    },
    "reading-prerecorded": {
      title: "Prerecorded reading — what to expect",
      body: [
        "A personal video reading recorded for you, so you can watch it whenever it suits you. The one-card, one-minute daycard is a short daily reflection to help you move forward.",
        "Send your question with your request; the video is recorded for you personally and delivered as a private video.",
        "The price is confirmed personally by Josie; this demo shows “Price to be confirmed”."
      ]
    },
    "reading-face-to-face": {
      title: "Face-to-face reading — what to expect",
      body: [
        "A relaxed in-person reading, available in the Netherlands only. Sessions last approximately 30 to 60 minutes.",
        "An outdoor walking reading/coaching session is possible as an option. The source site also mentions an optional small ritual with stones, minerals, candles, oils and music — whether it is currently offered and at what price, Josie confirms personally.",
        "The price is confirmed personally by Josie; this demo shows “Price to be confirmed”."
      ]
    },
    "meditation": {
      title: "Meditation — what to expect",
      body: [
        "Meditation sessions are offered individually or in a small group, online or in person (in person in the Netherlands). You learn to meditate, ground and breathe — at your own pace.",
        "Sessions are custom-made, so prices are arranged on request and confirmed personally by Josie.",
        "Meditation is offered as a practice of calm and focus, not as a medical or therapeutic treatment."
      ]
    }
  };

  function setupDialog() {
    var dlg = $("#service-dialog");
    if (!dlg) return;
    var lastOpener = null;
    var title = $("#service-dialog-title", dlg);
    var body = $("#service-dialog-body", dlg);
    $$("[data-dialog]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var data = DIALOGS[btn.getAttribute("data-dialog")];
        if (!data) return;
        lastOpener = btn;
        title.textContent = data.title;
        body.textContent = "";
        data.body.forEach(function (p) {
          var el = document.createElement("p");
          el.textContent = p;
          body.appendChild(el);
        });
        if (typeof dlg.showModal === "function") {
          dlg.showModal();
          var closeBtn = $("button", dlg);
          if (closeBtn) closeBtn.focus();
        }
      });
    });
    dlg.addEventListener("click", function (e) {
      if (e.target === dlg) dlg.close();
    });
    dlg.addEventListener("close", function () {
      if (lastOpener) lastOpener.focus();
    });
  }

  function setupTimezone() {
    var select = $("#timezone");
    var detectBtn = $("#detect-timezone");
    var output = $("#timezone-output");
    if (!select) return;

    var zones = TIMEZONE_FALLBACK.slice();
    try {
      if (typeof Intl !== "undefined" && typeof Intl.supportedValuesOf === "function") {
        zones = Intl.supportedValuesOf("timeZone");
      }
    } catch (err) { /* keep fallback list */ }

    zones.forEach(function (z) {
      var opt = document.createElement("option");
      opt.value = z;
      opt.textContent = z.replace(/_/g, " ");
      select.appendChild(opt);
    });

    function detected() {
      try {
        return Intl.DateTimeFormat().resolvedOptions().timeZone || "";
      } catch (err) {
        return "";
      }
    }

    function describe() {
      var tz = select.value;
      if (!tz) {
        output.textContent = "No timezone selected yet.";
        return;
      }
      var time = "";
      try {
        time = new Intl.DateTimeFormat("en-GB", {
          timeZone: tz, weekday: "short", day: "numeric", month: "short",
          hour: "2-digit", minute: "2-digit", timeZoneName: "short"
        }).format(new Date());
      } catch (err) {
        time = "";
      }
      output.textContent = time
        ? "Selected timezone: " + tz + " — current time there: " + time
        : "Selected timezone: " + tz;
    }

    select.addEventListener("change", describe);
    if (detectBtn) {
      detectBtn.addEventListener("click", function () {
        var tz = detected();
        if (tz) {
          var exists = Array.prototype.some.call(select.options, function (o) { return o.value === tz; });
          if (!exists) {
            var opt = document.createElement("option");
            opt.value = tz;
            opt.textContent = tz.replace(/_/g, " ");
            select.appendChild(opt);
          }
          select.value = tz;
          clearError(select);
        }
        describe();
      });
    }
    var initial = detected();
    if (initial) select.value = initial;
    describe();
  }

  function setError(input, msg) {
    var err = document.getElementById("err-" + input.id);
    if (err) err.textContent = msg;
    if (input.tagName === "SELECT" || input.tagName === "INPUT" || input.tagName === "TEXTAREA") {
      if (msg) input.setAttribute("aria-invalid", "true");
      else input.removeAttribute("aria-invalid");
    }
  }

  function clearError(input) {
    var err = document.getElementById("err-" + input.id);
    if (err) err.textContent = "";
    input.removeAttribute("aria-invalid");
  }

  function groupError(id, msg) {
    var err = document.getElementById("err-" + id);
    if (err) err.textContent = msg;
    return err;
  }

  function setupWizard() {
    var form = $("#request-form");
    if (!form) return;

    var stepEls = $$("fieldset[data-step]", form);
    var stepLis = $$(".wizard__steps li", form);
    var result = $("#request-result");
    var summary = $("#request-summary");
    var current = 1;

    function showStep(n) {
      current = n;
      stepEls.forEach(function (fs) {
        fs.hidden = Number(fs.getAttribute("data-step")) !== n;
      });
      stepLis.forEach(function (li) {
        if (Number(li.getAttribute("data-step")) === n) li.setAttribute("aria-current", "step");
        else li.removeAttribute("aria-current");
      });
      var back = $("#btn-back");
      if (back) back.hidden = n === 1;
      var next = $("#btn-next");
      if (next) next.hidden = n === stepEls.length;
      var sim = $("#btn-simulate");
      if (sim) sim.hidden = n !== stepEls.length;
      var legend = $("fieldset[data-step=\"" + n + "\"] legend", form);
      if (legend) {
        legend.setAttribute("tabindex", "-1");
        legend.focus();
      }
      var target = $("fieldset[data-step=\"" + n + "\"]", form);
      if (target) {
        var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        target.scrollIntoView({ block: "start", behavior: reduce ? "auto" : "smooth" });
      }
    }

    function todayLocal() {
      var d = new Date();
      var m = String(d.getMonth() + 1).padStart(2, "0");
      var day = String(d.getDate()).padStart(2, "0");
      return d.getFullYear() + "-" + m + "-" + day;
    }

    function validateStep(n) {
      var ok = true;
      var firstBad = null;
      if (n === 1) {
        var service = form.querySelector("input[name=\"service\"]:checked");
        var err = groupError("service", service ? "" : "Please choose a service.");
        if (!service) {
          ok = false;
          $$("input[name=\"service\"]", form).forEach(function (r) { r.setAttribute("aria-invalid", "true"); });
          firstBad = $("input[name=\"service\"]", form);
        } else {
          $$("input[name=\"service\"]", form).forEach(function (r) { r.removeAttribute("aria-invalid"); });
        }
      }
      if (n === 2) {
        var format = $("#format");
        var val = format.value;
        var service2 = form.querySelector("input[name=\"service\"]:checked");
        var msg = "";
        if (!val) msg = "Please choose a format.";
        else if (service2 && service2.value === "reading" && READING_FORMATS.indexOf(val) === -1) msg = "This format is for meditation — please choose a reading format, or change the service in step 1.";
        else if (service2 && service2.value === "meditation" && READING_FORMATS.indexOf(val) !== -1) msg = "This format is for readings — please choose a meditation format, or change the service in step 1.";
        setError(format, msg);
        if (msg) { ok = false; firstBad = format; }
      }
      if (n === 3) {
        var date = $("#preferred-date");
        var tz = $("#timezone");
        var dmsg = "";
        if (!date.value) dmsg = "Please choose a preferred date. This is a request, not a booking.";
        else if (date.value < todayLocal()) dmsg = "Please choose a date in the future. A request is not a booking and no availability is checked.";
        setError(date, dmsg);
        if (dmsg) { ok = false; firstBad = firstBad || date; }
        var tmsg = tz.value ? "" : "Please select your timezone (or use “Detect my timezone”).";
        setError(tz, tmsg);
        if (tmsg) { ok = false; firstBad = firstBad || tz; }
      }
      if (n === 4) {
        var name = $("#name");
        var email = $("#email");
        var nmsg = name.value.trim().length >= 2 ? "" : "Please enter your name (at least 2 characters).";
        setError(name, nmsg);
        if (nmsg) { ok = false; firstBad = firstBad || name; }
        var emsg = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim()) ? "" : "Please enter a valid email address, for example name@example.com.";
        setError(email, emsg);
        if (emsg) { ok = false; firstBad = firstBad || email; }
      }
      if (!ok && firstBad) firstBad.focus();
      return ok;
    }

    function buildSummary() {
      var service = form.querySelector("input[name=\"service\"]:checked");
      var format = $("#format");
      var date = $("#preferred-date");
      var time = $("#preferred-time");
      var tz = $("#timezone");
      var name = $("#name");
      var email = $("#email");
      var note = $("#note");

      var dateLabel = "—";
      if (date.value) {
        var parts = date.value.split("-");
        var d = new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
        dateLabel = isNaN(d.getTime()) ? date.value : d.toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
      }

      var rows = [
        ["Service", service ? SERVICES[service.value] : "—"],
        ["Format", FORMATS[format.value] || format.value || "—"],
        ["Preferred date (request only)", dateLabel],
        ["Preferred time (request only)", time.value || "—"],
        ["Your timezone", tz.value || "—"],
        ["Name", name.value.trim() || "—"],
        ["Email", email.value.trim() || "—"],
        ["Practical note", note.value.trim() || "—"]
      ];
      summary.textContent = "";
      var dl = document.createElement("dl");
      rows.forEach(function (r) {
        var dt = document.createElement("dt");
        dt.textContent = r[0];
        var dd = document.createElement("dd");
        dd.textContent = r[1];
        dl.appendChild(dt);
        dl.appendChild(dd);
      });
      summary.appendChild(dl);
    }

    $$("#btn-next", form).forEach(function (btn) {
      btn.addEventListener("click", function () {
        if (!validateStep(current)) return;
        if (current === 4) buildSummary();
        if (current < stepEls.length) showStep(current + 1);
      });
    });

    var back = $("#btn-back");
    if (back) {
      back.addEventListener("click", function () {
        if (current > 1) showStep(current - 1);
      });
    }

    var sim = $("#btn-simulate");
    if (sim) {
      sim.addEventListener("click", function () {
        var allOk = true;
        for (var s = 1; s <= 4; s++) {
          if (!validateStep(s)) allOk = false;
        }
        if (!allOk) {
          showStep(1);
          var first = form.querySelector("[aria-invalid=\"true\"]");
          if (first) first.focus();
          return;
        }
        buildSummary();
        var service = form.querySelector("input[name=\"service\"]:checked");
        var format = $("#format");
        var date = $("#preferred-date");
        var time = $("#preferred-time");
        var tz = $("#timezone");
        var name = $("#name");
        var email = $("#email");

        var parts = date.value.split("-");
        var d = new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
        var dateLabel = d.toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", year: "numeric" });

        var headline = $("#result-headline");
        var sample = $("#result-sample");
        headline.textContent = "Demo only — nothing has been sent or booked.";
        sample.textContent = "Sample confirmation (demo): Hi " + name.value.trim() +
          ", thank you for your request for a " + (SERVICES[service.value] || service.value).toLowerCase() +
          " — " + (FORMATS[format.value] || format.value) +
          ", preferred " + dateLabel + (time.value ? " at " + time.value : "") +
          " (" + tz.value + "). In the real service, Josie would confirm the exact details with you personally by email at " +
          email.value.trim() + ". No availability was checked and no booking was made. Refreshing this page clears everything.";
        result.hidden = false;
        result.setAttribute("tabindex", "-1");
        result.focus();
        result.scrollIntoView({ block: "nearest", behavior: "auto" });
      });
    }

    var reset = $("#btn-reset");
    function doReset() {
      form.reset();
      $$("[aria-invalid]", form).forEach(function (el) { el.removeAttribute("aria-invalid"); });
      $$(".form__error", form).forEach(function (el) { el.textContent = ""; });
      if (result) result.hidden = true;
      var tz = $("#timezone");
      if (tz) {
        try {
          var det = Intl.DateTimeFormat().resolvedOptions().timeZone;
          if (det) tz.value = det;
        } catch (err) { /* ignore */ }
        var output = $("#timezone-output");
        if (output) {
          try {
            output.textContent = "Selected timezone: " + tz.value + " — current time there: " +
              new Intl.DateTimeFormat("en-GB", { timeZone: tz.value, hour: "2-digit", minute: "2-digit", timeZoneName: "short" }).format(new Date());
          } catch (err) {
            output.textContent = "Selected timezone: " + tz.value;
          }
        }
      }
      showStep(1);
    }
    if (reset) reset.addEventListener("click", doReset);

    $$("input[name=\"service\"]", form).forEach(function (r) {
      r.addEventListener("change", function () {
        groupError("service", "");
        r.removeAttribute("aria-invalid");
      });
    });
    ["format", "preferred-date", "timezone", "name", "email"].forEach(function (id) {
      var el = document.getElementById(id);
      if (el) el.addEventListener("input", function () { clearError(el); });
    });

    $$("[data-service-link]").forEach(function (a) {
      a.addEventListener("click", function () {
        var sv = a.getAttribute("data-service-link");
        var fm = a.getAttribute("data-format-link");
        var radio = form.querySelector("input[name=\"service\"][value=\"" + sv + "\"]");
        if (radio) {
          radio.checked = true;
          groupError("service", "");
        }
        var format = $("#format");
        if (format && fm) format.value = fm;
        showStep(2);
      });
    });

    showStep(1);
  }

  var GUIDE_RULES = [
    {
      boost: 25,
      keys: ["price", "cost", "euro", "€", "eur", "pay", "payment", "tariff", "rate", "how much", "fee", "paypal", "tikkie"],
      answer: "Prices are confirmed personally by Josie. In this demo every format shows “Price to be confirmed” until the owner approves the rates. The source site mentions PayPal and Tikkie, but no verified payment links exist, so this demo has no payment step at all."
    },
    {
      keys: ["video call", "videocall", "video-call", "call", "online", "zoom", "skype", "meet", "live", "worldwide", "anywhere", "international"],
      answer: "Video-call readings are live one-to-one sessions online and are possible from anywhere in the world. Prerecorded readings are personal videos you can watch whenever it suits you."
    },
    {
      keys: ["prerecord", "pre-recorded", "pre recorded", "recorded", "daycard", "day card", "one card", "1 card", "1 minute", "minute"],
      answer: "A prerecorded reading is a personal video recorded for you. The source site also mentions a one-card, one-minute daycard reading — a short daily reflection. The price is confirmed personally by Josie; this demo shows “Price to be confirmed”."
    },
    {
      keys: ["face to face", "face-to-face", "in person", "in-person", "real life", "netherlands", "dutch", "nl", "irl", "location", "where"],
      answer: "Face-to-face readings are available in the Netherlands only — no town or address is published. Online sessions (video call or prerecorded video) and online meditation are possible from anywhere in the world."
    },
    {
      keys: ["walk", "walking", "outdoor", "outside", "nature", "coaching walk"],
      answer: "An outdoor walking reading or coaching session is possible as an option for face-to-face sessions in the Netherlands."
    },
    {
      keys: ["ritual", "stones", "minerals", "candles", "oils", "music"],
      answer: "The source site mentions an optional small ritual (stones, minerals, candles, oils, music) for face-to-face readings. Whether it is currently offered and at what price, Josie confirms personally — this demo does not list a price for it."
    },
    {
      keys: ["meditation", "meditate", "ground", "grounding", "breathe", "breathing", "learn"],
      answer: "Meditation sessions are offered individually or in a small group, online or in person (in person in the Netherlands). Sessions are custom-made; prices are on request and confirmed personally by Josie."
    },
    {
      keys: ["group", "small group"],
      answer: "Meditation can be booked individually or in a small group — online or in person in the Netherlands."
    },
    {
      keys: ["book", "request", "appointment", "schedule", "slot", "available", "availability", "reserve"],
      answer: "Use the request form on this page (in this demo it only simulates) or email stargazerjosie@gmail.com with your preferred date and time. A request is not a booking: no availability is checked here, and Josie confirms the details with you personally."
    },
    {
      keys: ["how", "process", "steps", "work", "start", "begin"],
      answer: "The process is simple: choose a session format, send a request with your preferred date and time, and Josie confirms the details with you personally by email."
    },
    {
      keys: ["privacy", "personal data", "sensitive", "gdpr", "data", "store", "save", "stored", "safety", "confidential"],
      answer: "This demo sends and stores nothing — the form works only in memory and refreshing clears it. In a real request, share only your name, email, preferred time and an optional short practical note. Please do not include sensitive personal information. See the draft privacy page for details."
    },
    {
      keys: ["contact", "email", "e-mail", "mail", "reach", "message", "phone"],
      answer: "You can reach Josie at stargazerjosie@gmail.com. The demo form on this page does not send email — it only shows what a request would look like."
    },
    {
      keys: ["question", "topic", "ask", "lifepath", "life path", "career", "soul", "love", "relationship", "spiritual", "tarot", "cards", "intuition"],
      answer: "You can bring questions about your life path, career, soul mission, relationships or spiritual path to a session. A reading is a personal reflection using intuition and cards as a mirror — not a prediction, and no outcome is guaranteed."
    },
    {
      keys: ["prepare", "preparation", "bring", "need", "require"],
      answer: "Just bring your question and, for a video call, a quiet spot and a stable connection. Please do not send birth dates, documents, health details or payment information with a request."
    }
  ];

  var GUIDE_BLOCKED = [
    /(draw|pull|lay)\b[^.]{0,25}\bcard|card reading|read my (cards|future|tarot|palm)/,
    /predict|prediction|foresee|horoscope|what will happen|will i|will he|will she/,
    /medical|medicine|diagnos|disease|illness|symptom|therapy|therapeutic|cure|heal/,
    /legal advice|lawyer|court|lawsuit/,
    /financial advice|invest|stock|crypto|bitcoin|trading|lottery|gambling/,
    /feeling|does he love|does she love|what is he thinking|what is she thinking|another person/,
    /break ?up|divorce|pregnan|death|died/
  ];

  var GUIDE_BLOCK_ANSWER = "I can only help here with practical questions about session formats, availability, the request process, privacy and contact. Please ask Josie directly so she can confirm.";
  var GUIDE_FALLBACK = "Please ask Josie directly so she can confirm.";

  function keyMatches(q, k) {
    k = k.toLowerCase();
    if (/[^a-z\s-]/.test(k)) return q.indexOf(k) !== -1;
    var body = k.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/ /g, "[^a-z0-9]+");
    return new RegExp("(?:^|[^a-z0-9])" + body + "(?:[^a-z0-9]|$)").test(q);
  }

  function guideAnswer(question) {
    var q = " " + question.toLowerCase().replace(/[^a-z0-9€\s-]/g, " ") + " ";
    for (var i = 0; i < GUIDE_BLOCKED.length; i++) {
      if (GUIDE_BLOCKED[i].test(question.toLowerCase())) return GUIDE_BLOCK_ANSWER;
    }
    var best = null;
    var bestScore = 0;
    GUIDE_RULES.forEach(function (rule) {
      var score = 0;
      rule.keys.forEach(function (k) {
        if (keyMatches(q, k)) score += k.length;
      });
      if (score > 0 && rule.boost) score += rule.boost;
      if (score > bestScore) { bestScore = score; best = rule; }
    });
    return best ? best.answer : GUIDE_FALLBACK;
  }

  function setupGuide() {
    var form = $("#guide-form");
    if (!form) return;
    var input = $("#guide-question");
    var log = $("#guide-log");
    var clear = $("#guide-clear");
    var err = $("#err-guide-question");

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var q = input.value.trim();
      if (!q) {
        if (err) err.textContent = "Type a question about formats, the request process, privacy or contact.";
        input.setAttribute("aria-invalid", "true");
        input.focus();
        return;
      }
      if (err) err.textContent = "";
      input.removeAttribute("aria-invalid");

      var li = document.createElement("li");
      var qp = document.createElement("p");
      qp.className = "guide__q";
      qp.textContent = "You asked: " + q;
      var ap = document.createElement("p");
      ap.className = "guide__a";
      ap.textContent = guideAnswer(q);
      li.appendChild(qp);
      li.appendChild(ap);
      log.appendChild(li);
      input.value = "";
      input.focus();
    });

    if (clear) {
      clear.addEventListener("click", function () {
        log.textContent = "";
        input.focus();
      });
    }
  }

  document.addEventListener("DOMContentLoaded", function () {
    renderPrices();
    setupDialog();
    setupTimezone();
    setupWizard();
    setupGuide();
  });

  if (cfg.DEMO_MODE && typeof window !== "undefined") {
    window.__josieDemo = { guideAnswer: guideAnswer, config: cfg };
  }
})();
