/* ==========================================================================
 * SIGMA LABEL LLC â€” CONTRACT PREPARATION & PDF ENGINE (v2)
 * Implements the full 22-section Distribution and Licensing Agreement
 * (Exhibits Aâ€“E, Release Schedule, Multi-Artist Splits, Optional Recoupment,
 * Subtle Sigma Watermark on every page, Pre-Signing Validation) while
 * preserving legacy v1 agreements intact.
 * ========================================================================== */
(function (globalScope) {
  "use strict";

  const TEMPLATE_FULL_V2 = "sigma-full-v2";
  const TEMPLATE_LEGACY_V1 = "legacy-v1";
  const DEFAULT_SIGMA_EMAIL = "sigmalabelllc@gmail.com";
  const DEFAULT_REPORTING_DAYS = 30;
  const DEFAULT_REPORTING_PERIOD = "calendar quarter";
  const DEFAULT_CURRENCY = "USD";
  const DEFAULT_RECOUP_CATEGORIES = "Approved promotional campaigns, paid media placements, creator campaigns, and release artwork";

  // Exact 298x355 transparent PNG Sigma mark extracted from Sigma agreement source
  const SIGMA_MARK_DATA_URI = "data:image/png;base64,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";

  const CURRENCY_SYMBOLS = {
    USD: "$",
    EUR: "\u20AC",
    GBP: "\u00A3",
    ILS: "ILS ",
    CAD: "CA$",
    AUD: "A$"
  };

  function cleanPdfText(text) {
    if (text == null) return "";
    let s = String(text);

    const specificMap = {
      "\u0BF9": "u",
      "\u2013": "\u2013",
      "\u2014": "-",
      "\u2015": "-",
      "\u2212": "-",
      "\u201C": '"',
      "\u201D": '"',
      "\u201E": '"',
      "\u2018": "'",
      "\u2019": "'",
      "\u201A": "'",
      "\u2026": "...",
      "\u2022": "\u2022",
      "\u00D7": "\u00D7",
      "\u0141": "L",
      "\u0142": "l",
      "\u0110": "D",
      "\u0111": "d",
      "\u0126": "H",
      "\u0127": "h",
      "\u0131": "i",
      "\u0130": "I"
    };

    s = s.replace(/[\u0BF9\u2013\u2014\u2015\u2212\u201C\u201D\u201E\u2018\u2019\u201A\u2026\u2022\u00D7\u0141\u0142\u0110\u0111\u0126\u0127\u0131\u0130]/g, (m) => specificMap[m] || m);
    s = s.normalize("NFC");

    const allowedWinAnsi = new Set([
      338, 339, 352, 353, 376, 381, 382, 402, 710, 732,
      8211, 8212, 8216, 8217, 8218, 8220, 8221, 8222, 8224, 8225, 8226, 8230, 8240, 8249, 8250, 8364, 8482
    ]);

    let result = "";
    for (let i = 0; i < s.length; i++) {
      const code = s.charCodeAt(i);
      if (code <= 255 || allowedWinAnsi.has(code)) {
        result += s[i];
      } else {
        const decomposed = s[i].normalize("NFKD").replace(/[\u0300-\u036f]/g, "");
        let fallback = "";
        for (let j = 0; j < decomposed.length; j++) {
          const dCode = decomposed.charCodeAt(j);
          if (dCode <= 255 || allowedWinAnsi.has(dCode)) {
            fallback += decomposed[j];
          }
        }
        result += fallback || " ";
      }
    }
    return result;
  }

  function parseIsoDate(dateInput) {
    if (!dateInput) return null;
    if (typeof dateInput === "string" && /^\d{4}-\d{2}-\d{2}$/.test(dateInput.trim())) {
      const [y, m, d] = dateInput.trim().split("-").map((n) => parseInt(n, 10));
      const dt = new Date(y, m - 1, d);
      return Number.isNaN(dt.getTime()) ? null : dt;
    }
    const dt = new Date(dateInput);
    return Number.isNaN(dt.getTime()) ? null : dt;
  }

  function formatLongDate(dateInput) {
    const dt = parseIsoDate(dateInput);
    if (!dt) return "";
    const months = [
      "January", "February", "March", "April", "May", "June",
      "July", "August", "September", "October", "November", "December"
    ];
    return `${months[dt.getMonth()]} ${dt.getDate()}, ${dt.getFullYear()}`;
  }

  function formatDDMMYYYY(dateInput) {
    const d = parseIsoDate(dateInput) || new Date();
    const day = String(d.getDate()).padStart(2, "0");
    const month = String(d.getMonth() + 1).padStart(2, "0");
    const year = d.getFullYear();
    return `${day}/${month}/${year}`;
  }

  function addYearsToDate(dateInput, yearsToAdd = 3) {
    const d = parseIsoDate(dateInput) || new Date();
    const target = new Date(d);
    target.setFullYear(target.getFullYear() + yearsToAdd);
    const day = String(target.getDate()).padStart(2, "0");
    const month = String(target.getMonth() + 1).padStart(2, "0");
    const year = target.getFullYear();
    return `${day}/${month}/${year}`;
  }

  function formatPercent(val) {
    const num = Number(val);
    if (!Number.isFinite(num)) return "0";
    const rounded = Math.round(num * 100) / 100;
    return Number.isInteger(rounded) ? String(rounded) : String(rounded);
  }

  function formatMoneyAmount(amount) {
    const num = Number(amount);
    if (!Number.isFinite(num) || num <= 0) return "";
    const hasFraction = Math.abs(num - Math.round(num)) > 0.001;
    return num.toLocaleString("en-US", {
      minimumFractionDigits: hasFraction ? 2 : 0,
      maximumFractionDigits: 2
    });
  }

  function formatRecoupBadge(recoup, fallbackCurrency = DEFAULT_CURRENCY) {
    const amt = parseRecoupAmount(recoup?.amount);
    if (!amt) return "";
    const cur = (recoup?.currency || fallbackCurrency || DEFAULT_CURRENCY).toUpperCase();
    const sym = CURRENCY_SYMBOLS[cur];
    if (sym && sym.length === 1) return `${sym}${formatMoneyAmount(amt)} ${cur}`;
    return `${formatMoneyAmount(amt)} ${cur}`;
  }

  function parseRecoupAmount(val) {
    if (val === null || val === undefined || val === "") return 0;
    const cleaned = typeof val === "string" ? val.replace(/[$,\s]/g, "") : val;
    const num = Number(cleaned);
    if (!Number.isFinite(num) || num <= 0) return 0;
    return Math.round(num * 100) / 100;
  }

  function hasActiveRecoup(contract) {
    return parseRecoupAmount(contract?.recoup?.amount) > 0;
  }

  function isValidEmail(email) {
    const s = String(email || "").trim();
    if (!s) return false;
    return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(s);
  }

  function hasBracketPlaceholder(value) {
    return /\[[^\]]{2,}\]/.test(String(value || ""));
  }

  function getSubmissionArtists(item) {
    let list = [];
    if (Array.isArray(item?.artists) && item.artists.length > 0) {
      list = item.artists.map((a, idx) => ({
        index: idx + 1,
        stageName: String(a.artist_name || a.stageName || a.name || "").trim(),
        legalName: String(a.legal_name || a.legalName || "").trim(),
        email: String(a.email || (idx === 0 ? item.contact_email || "" : "")).trim(),
        isAltAccount: Boolean(a.is_alt_account || a.isAltAccount)
      })).filter((a) => a.stageName || a.legalName);
    }
    if (!list.length) {
      const primary = String(item?.primary_artist || "").trim();
      if (primary) {
        const names = primary.split(",").map((n) => n.trim()).filter(Boolean);
        list = names.map((n, idx) => ({
          index: idx + 1,
          stageName: n,
          legalName: "",
          email: idx === 0 ? String(item?.contact_email || "").trim() : "",
          isAltAccount: false
        }));
      }
    }
    if (!list.length) {
      list = [{
        index: 1,
        stageName: "",
        legalName: "",
        email: String(item?.contact_email || "").trim(),
        isAltAccount: false
      }];
    }
    return list;
  }

  function calculateEqualArtistSplits(artists, labelTotal = 40) {
    const count = artists.length || 1;
    const pool = Math.max(0, Math.round((100 - labelTotal) * 100) / 100);
    const rawShare = pool / count;
    const baseShare = Number.isInteger(rawShare) ? rawShare : Math.floor(rawShare * 100) / 100;
    return artists.map((a, idx) => {
      let share = baseShare;
      if (idx === count - 1) {
        share = Math.round((pool - baseShare * (count - 1)) * 100) / 100;
      }
      return { ...a, splitPercent: share };
    });
  }

  function buildDefaultRecordings(item, overrideTitle) {
    const title = String(overrideTitle || item?.release_title || "").trim();
    if (!title) return [];
    const list = [{
      title,
      version: "Original",
      isrc: "",
      explicit: false
    }];
    const versions = Array.isArray(item?.additional_versions) ? item.additional_versions : [];
    const seen = new Set(["original"]);
    versions.forEach((rawVer) => {
      const ver = String(rawVer || "").trim();
      if (!ver) return;
      const key = ver.toLowerCase();
      if (seen.has(key)) return;
      seen.add(key);
      list.push({
        title: `${title} (${ver})`,
        version: ver,
        isrc: "",
        explicit: false
      });
    });
    return list;
  }

  function getStoredRawContractData(item) {
    if (item?.contract_data && typeof item.contract_data === "object") {
      return item.contract_data;
    }
    if (item?.board_position?.contract_data && typeof item.board_position.contract_data === "object") {
      return item.board_position.contract_data;
    }
    return null;
  }

  function inferTemplateVersion(raw, item) {
    if (raw && typeof raw === "object") {
      if (raw.templateVersion === TEMPLATE_FULL_V2) return TEMPLATE_FULL_V2;
      if (raw.templateVersion === TEMPLATE_LEGACY_V1) return TEMPLATE_LEGACY_V1;
      // Existing saved contract_data created prior to the full-agreement update stays intact as legacy-v1
      return TEMPLATE_LEGACY_V1;
    }
    // Already completed/released items with no new v2 record keep legacy intact
    if (item?.status === "released") {
      return TEMPLATE_LEGACY_V1;
    }
    // All new contracts use the full 22-section Sigma agreement
    return TEMPLATE_FULL_V2;
  }

  function getDefaultContractData(item, forcedTemplateVersion) {
    const songTitle = String(item?.release_title || "").trim();
    const effectiveBaseDate = item?.accepted_at || item?.created_at || new Date().toISOString();
    const effectiveDate = String(effectiveBaseDate).split("T")[0];
    const preferredReleaseDate = item?.preferred_release_date || "";

    const baseArtists = getSubmissionArtists(item);
    const artistsWithSplits = calculateEqualArtistSplits(baseArtists, 40);

    const labels = [
      {
        labelName: "Sigma Label LLC",
        managerName: "Daniel Malakhov",
        email: DEFAULT_SIGMA_EMAIL,
        splitPercent: 40
      }
    ];

    const artists = artistsWithSplits.map((a) => ({
      stageName: a.stageName,
      legalName: a.legalName || "",
      email: a.email || "",
      isAltAccount: Boolean(a.isAltAccount),
      splitPercent: a.splitPercent
    }));

    const templateVersion = forcedTemplateVersion || (item?.status === "released" ? TEMPLATE_LEGACY_V1 : TEMPLATE_FULL_V2);

    return {
      templateVersion,
      songTitle,
      effectiveDate,
      releaseDate: preferredReleaseDate,
      reportingDays: DEFAULT_REPORTING_DAYS,
      reportingPeriod: DEFAULT_REPORTING_PERIOD,
      currency: DEFAULT_CURRENCY,
      territoryRestrictions: "",
      recordings: buildDefaultRecordings(item, songTitle),
      recoup: {
        amount: null,
        currency: DEFAULT_CURRENCY,
        approvedExpenses: ""
      },
      labels,
      artists
    };
  }

  function normalizeContractData(raw, item) {
    const inferredVersion = inferTemplateVersion(raw, item);
    const defaults = getDefaultContractData(item, inferredVersion);
    if (!raw || typeof raw !== "object") return defaults;

    const songTitle = String(raw.songTitle ?? defaults.songTitle ?? "").trim();
    const effectiveDate = raw.effectiveDate !== undefined ? (raw.effectiveDate || "") : defaults.effectiveDate;
    const releaseDate = raw.releaseDate !== undefined ? (raw.releaseDate || "") : defaults.releaseDate;

    const rawDays = parseInt(raw.reportingDays, 10);
    const reportingDays = Number.isFinite(rawDays) && rawDays > 0 ? rawDays : DEFAULT_REPORTING_DAYS;
    const reportingPeriod = String(raw.reportingPeriod || DEFAULT_REPORTING_PERIOD).trim() || DEFAULT_REPORTING_PERIOD;
    const currency = String(raw.currency || raw.recoup?.currency || DEFAULT_CURRENCY).trim().toUpperCase() || DEFAULT_CURRENCY;
    const territoryRestrictions = String(raw.territoryRestrictions || "").trim();

    const submissionArtists = getSubmissionArtists(item);

    let labels = Array.isArray(raw.labels) && raw.labels.length > 0 ? raw.labels : defaults.labels;
    labels = labels.map((l) => {
      const labelName = String(l.labelName || l.name || "Sigma Label LLC").trim();
      const isSigma = labelName.toLowerCase().includes("sigma");
      return {
        labelName,
        managerName: String(l.managerName || l.manager || "").trim(),
        email: String(l.email || (isSigma ? DEFAULT_SIGMA_EMAIL : "")).trim(),
        splitPercent: typeof l.splitPercent === "number" ? l.splitPercent : (parseFloat(l.splitPercent) || 0)
      };
    }).filter((l) => l.labelName);
    if (!labels.length) labels = defaults.labels;

    let artists = Array.isArray(raw.artists) && raw.artists.length > 0 ? raw.artists : defaults.artists;
    artists = artists.map((a, idx) => {
      const stageName = String(a.stageName || a.artist_name || a.name || "").trim();
      const legalName = String(a.legalName || a.legal_name || "").trim();
      // Backfill email from submission artist profile if legacy contract_data didn't store email
      const matchedSub = submissionArtists.find((sa) =>
        sa.stageName && stageName && sa.stageName.toLowerCase() === stageName.toLowerCase()
      ) || submissionArtists[idx];
      const email = String(a.email || matchedSub?.email || (idx === 0 ? item?.contact_email || "" : "")).trim();
      const isAltAccount = a.isAltAccount !== undefined ? Boolean(a.isAltAccount) : Boolean(matchedSub?.isAltAccount);
      const splitVal = typeof a.splitPercent === "number" ? a.splitPercent : parseFloat(a.splitPercent);
      return {
        stageName,
        legalName,
        email,
        isAltAccount,
        splitPercent: Number.isFinite(splitVal) ? splitVal : 0
      };
    });
    if (!artists.length) artists = defaults.artists;

    let recordings;
    if (Array.isArray(raw.recordings) && raw.recordings.length > 0) {
      recordings = raw.recordings.map((r) => ({
        title: String(r.title || "").trim(),
        version: String(r.version || "Original").trim(),
        isrc: String(r.isrc || "").trim(),
        explicit: Boolean(r.explicit)
      })).filter((r) => r.title || r.version);
    } else {
      recordings = buildDefaultRecordings(item, songTitle);
    }

    const rawRecoup = raw.recoup && typeof raw.recoup === "object" ? raw.recoup : {};
    const recoupAmt = parseRecoupAmount(rawRecoup.amount);
    const recoup = {
      amount: recoupAmt > 0 ? recoupAmt : null,
      currency: String(rawRecoup.currency || currency || DEFAULT_CURRENCY).trim().toUpperCase() || DEFAULT_CURRENCY,
      approvedExpenses: String(rawRecoup.approvedExpenses || "").trim()
    };

    return {
      templateVersion: inferredVersion,
      songTitle,
      effectiveDate,
      releaseDate,
      reportingDays,
      reportingPeriod,
      currency,
      territoryRestrictions,
      recordings,
      recoup,
      labels,
      artists
    };
  }

  function getEffectiveContractData(item) {
    const raw = getStoredRawContractData(item);
    if (raw) return normalizeContractData(raw, item);
    return getDefaultContractData(item);
  }

  // ========================================================================
  // PRE-SIGNING VALIDATION & CONFLICT DETECTION
  // ========================================================================
  function validateContractForReview(contract, item) {
    const blockers = [];
    const warnings = [];

    const labels = Array.isArray(contract?.labels) ? contract.labels : [];
    const artists = Array.isArray(contract?.artists) ? contract.artists : [];
    const recordings = Array.isArray(contract?.recordings) ? contract.recordings : [];
    const isFullV2 = contract?.templateVersion !== TEMPLATE_LEGACY_V1;

    // 1. Party & share checks
    if (!labels.length) {
      blockers.push({ code: "no-label", message: "At least one label / entity is required." });
    }
    if (!artists.length) {
      blockers.push({ code: "no-artist", message: "At least one artist is required." });
    }

    let labelSum = 0;
    labels.forEach((l, idx) => {
      const pct = Number(l.splitPercent);
      if (!Number.isFinite(pct) || pct < 0 || pct > 100) {
        blockers.push({ code: "invalid-label-split", message: `Label #${idx + 1} (${l.labelName || "Unnamed"}) has an invalid share percentage.` });
      } else {
        labelSum += pct;
      }
      if (!String(l.labelName || "").trim()) {
        blockers.push({ code: "missing-label-name", message: `Label #${idx + 1} is missing an entity name.` });
      }
      if (isFullV2) {
        if (!String(l.email || "").trim()) {
          warnings.push({ code: "missing-label-email", message: `${l.labelName || `Label #${idx + 1}`} is missing a notice email address for Exhibit C.` });
        } else if (!isValidEmail(l.email)) {
          warnings.push({ code: "invalid-label-email", message: `${l.labelName || `Label #${idx + 1}`} notice email ("${l.email}") is not a valid email format.` });
        }
      }
    });

    let artistSum = 0;
    const seenStages = new Map();
    const seenEmails = new Map();

    artists.forEach((a, idx) => {
      const label = a.stageName || `Artist #${idx + 1}`;
      const pct = Number(a.splitPercent);
      if (!Number.isFinite(pct) || pct < 0 || pct > 100) {
        blockers.push({ code: "invalid-artist-split", message: `${label} has an invalid share percentage.` });
      } else {
        artistSum += pct;
        if (pct === 0) {
          warnings.push({ code: "zero-artist-split", message: `${label} currently has a 0% revenue share â€” confirm this is intentional.` });
        }
      }

      if (!String(a.stageName || "").trim()) {
        warnings.push({ code: "missing-artist-stage", message: `Artist #${idx + 1} is missing a stage / professional name.` });
      } else {
        const stageKey = a.stageName.trim().toLowerCase();
        if (seenStages.has(stageKey)) {
          warnings.push({ code: "duplicate-artist-stage", message: `Duplicate artist name "${a.stageName}" appears more than once in Exhibit C.` });
        } else {
          seenStages.set(stageKey, idx + 1);
        }
      }

      if (!String(a.legalName || "").trim()) {
        warnings.push({ code: "missing-artist-legal", message: `${label} is missing a legal name for Exhibit C.` });
      }

      if (isFullV2) {
        const email = String(a.email || "").trim();
        if (!email) {
          warnings.push({ code: "missing-artist-email", message: `${label} is missing a notice email address for Exhibit C.` });
        } else if (!isValidEmail(email)) {
          warnings.push({ code: "invalid-artist-email", message: `${label} notice email ("${email}") is not a valid email format.` });
        } else {
          const emailKey = email.toLowerCase();
          if (seenEmails.has(emailKey) && !a.isAltAccount) {
            warnings.push({ code: "duplicate-artist-email", message: `Conflicting notice email: ${label} shares "${email}" with ${seenEmails.get(emailKey)}.` });
          } else {
            seenEmails.set(emailKey, label);
          }
        }
      }

      if (hasBracketPlaceholder(a.stageName) || hasBracketPlaceholder(a.legalName) || hasBracketPlaceholder(a.email)) {
        warnings.push({ code: "artist-placeholder", message: `${label} contains an unfilled bracket placeholder.` });
      }
    });

    labelSum = Math.round(labelSum * 100) / 100;
    artistSum = Math.round(artistSum * 100) / 100;
    const grandTotal = Math.round((labelSum + artistSum) * 100) / 100;

    if (Math.abs(grandTotal - 100) >= 0.01) {
      blockers.push({
        code: "shares-not-100",
        message: `Revenue shares total ${formatPercent(grandTotal)}% instead of 100% (Labels: ${formatPercent(labelSum)}%, Artists: ${formatPercent(artistSum)}%).`
      });
    }

    // 2. Release & date checks
    const songTitle = String(contract?.songTitle || "").trim();
    if (!songTitle || /^untitled$/i.test(songTitle) || hasBracketPlaceholder(songTitle)) {
      warnings.push({ code: "missing-title", message: "Release / song title is missing or still uses a placeholder." });
    }

    if (!contract?.effectiveDate) {
      warnings.push({ code: "missing-effective-date", message: "Effective date is missing." });
    }

    if (contract?.effectiveDate && contract?.releaseDate) {
      const eff = parseIsoDate(contract.effectiveDate);
      const rel = parseIsoDate(contract.releaseDate);
      if (eff && rel && eff.getTime() > rel.getTime()) {
        warnings.push({
          code: "date-conflict",
          message: `Conflicting dates: Effective date (${contract.effectiveDate}) is after the target release date (${contract.releaseDate}).`
        });
      }
    }

    // 3. Full-agreement specific checks (Exhibit A, Section 7.3, Recoupment)
    if (isFullV2) {
      if (!recordings.length) {
        warnings.push({ code: "missing-recordings", message: "Exhibit A release schedule has no recordings or versions listed." });
      } else {
        const seenRecs = new Set();
        recordings.forEach((rec, idx) => {
          const rTitle = String(rec.title || "").trim();
          const rVer = String(rec.version || "").trim();
          if (!rTitle) {
            warnings.push({ code: "empty-recording", message: `Exhibit A track #${idx + 1} is missing a recording title.` });
          }
          if (hasBracketPlaceholder(rTitle) || hasBracketPlaceholder(rVer) || hasBracketPlaceholder(rec.isrc)) {
            warnings.push({ code: "recording-placeholder", message: `Exhibit A track #${idx + 1} contains an unfilled bracket placeholder.` });
          }
          const key = `${rTitle.toLowerCase()}||${rVer.toLowerCase()}`;
          if (seenRecs.has(key)) {
            warnings.push({ code: "duplicate-recording", message: `Duplicate entry in Exhibit A release schedule: "${rTitle}" (${rVer || "Original"}).` });
          } else {
            seenRecs.add(key);
          }
        });
      }

      const days = parseInt(contract?.reportingDays, 10);
      if (!Number.isFinite(days) || days <= 0 || days > 180) {
        warnings.push({ code: "invalid-reporting-days", message: "Payment window (days after reporting period) must be between 1 and 180." });
      }
      if (!String(contract?.reportingPeriod || "").trim()) {
        warnings.push({ code: "missing-reporting-period", message: "Reporting period (Section 7.3) is missing." });
      }
      if (!String(contract?.currency || "").trim()) {
        warnings.push({ code: "missing-currency", message: "Payout currency (Section 7.3) is missing." });
      }

      const recoupAmt = parseRecoupAmount(contract?.recoup?.amount);
      const recoupDesc = String(contract?.recoup?.approvedExpenses || "").trim();
      if (recoupAmt > 0 && !recoupDesc) {
        warnings.push({
          code: "missing-recoup-categories",
          message: `Recoupment cap (${formatRecoupBadge(contract.recoup, contract.currency)}) is set without approved expense categories â€” default promotional categories will be used unless specified.`
        });
      }
      if (recoupAmt <= 0 && recoupDesc) {
        warnings.push({
          code: "recoup-conflict",
          message: "Conflicting recoupment terms: Approved expense categories were entered, but recoupment amount is empty/0. Recoupment clauses will be removed from the PDF unless a positive amount is entered."
        });
      }

      // Check artist count conflict against submission profile
      const subArtists = Array.isArray(item?.artists) ? item.artists.filter((a) => (a.artist_name || a.name || "").trim()) : [];
      if (subArtists.length > 0 && subArtists.length !== artists.length) {
        warnings.push({
          code: "artist-count-diff",
          message: `Release profile lists ${subArtists.length} artist(s), while this contract lists ${artists.length} artist(s) â€” confirm this difference is intentional.`
        });
      }
    }

    return {
      valid: blockers.length === 0,
      ready: blockers.length === 0 && warnings.length === 0,
      blockers,
      warnings,
      allIssues: [...blockers, ...warnings],
      totals: { labelSum, artistSum, grandTotal }
    };
  }

  // ========================================================================
  // FULL 22-SECTION SIGMA DISTRIBUTION AND LICENSING AGREEMENT PDF RENDERER
  // Visual reference: Sigma-Full-Agreement.pdf (A4, 54pt margins, subtle
  // 5.5% Sigma watermark on every page, header + footer, Exhibits A-E)
  // ========================================================================
  function generateFullSigmaAgreementPdf(item, contractInput) {
    const jsPDFClass = globalScope.jspdf?.jsPDF || globalScope.jsPDF;
    if (!jsPDFClass) {
      throw new Error("PDF generation library is not loaded. Please check your connection and try again.");
    }

    const contract = normalizeContractData(contractInput || getEffectiveContractData(item), item);
    const doc = new jsPDFClass({
      orientation: "portrait",
      unit: "pt",
      format: "a4"
    });

    const pageWidth = doc.internal.pageSize.getWidth();   // 595.28
    const pageHeight = doc.internal.pageSize.getHeight(); // 841.89
    const marginX = 54;
    const contentWidth = pageWidth - marginX * 2;         // 487.28
    const contentTopY = 88;
    const contentBottomY = pageHeight - 56;

    const COLOR_INK = [32, 36, 43];        // #20242B
    const COLOR_HEADING = [34, 60, 82];    // #223C52
    const COLOR_HEADER = [64, 74, 86];     // #404A56
    const COLOR_MUTED = [110, 118, 129];   // #6E7681
    const COLOR_RULE = [214, 220, 226];    // #D6DCE2
    const COLOR_TINT = [245, 247, 250];    // #F5F7FA

    const includeRecoup = hasActiveRecoup(contract);
    const currency = cleanPdfText((contract.currency || DEFAULT_CURRENCY).toUpperCase());
    const recoupCurrency = cleanPdfText((contract.recoup?.currency || currency).toUpperCase());
    const recoupAmount = parseRecoupAmount(contract.recoup?.amount);
    const recoupAmountFormatted = formatMoneyAmount(recoupAmount);
    const recoupCategories = cleanPdfText(
      contract.recoup?.approvedExpenses || DEFAULT_RECOUP_CATEGORIES
    );

    const effectiveDateLabel = cleanPdfText(formatLongDate(contract.effectiveDate) || formatLongDate(new Date()));
    const releaseDateLabel = contract.releaseDate ? cleanPdfText(formatLongDate(contract.releaseDate)) : "";
    const reportingDays = String(contract.reportingDays || DEFAULT_REPORTING_DAYS);
    const reportingPeriod = cleanPdfText(contract.reportingPeriod || DEFAULT_REPORTING_PERIOD);

    const labels = contract.labels && contract.labels.length
      ? contract.labels
      : [{ labelName: "Sigma Label LLC", managerName: "Daniel Malakhov", email: DEFAULT_SIGMA_EMAIL, splitPercent: 40 }];
    const artists = contract.artists && contract.artists.length
      ? contract.artists
      : [{ stageName: "Artist", legalName: "", email: "", splitPercent: 60 }];

    const recordings = (contract.recordings && contract.recordings.length)
      ? contract.recordings
      : buildDefaultRecordings(item, contract.songTitle || item?.release_title || "Release");

    const creditedArtistsLine = cleanPdfText(
      artists.map((a) => a.stageName).filter(Boolean).join(", ") || item?.primary_artist || "Artist"
    );

    // Draw watermark + header on the current page (called BEFORE any body text on that page)
    function drawPageChrome() {
      // 1. Subtle Sigma watermark centered on page (5.5% opacity matching PDF reference)
      try {
        doc.saveGraphicsState();
        if (typeof doc.GState === "function") {
          doc.setGState(new doc.GState({ opacity: 0.055 }));
        }
        const wmW = 281;
        const wmH = 334.75;
        const wmX = (pageWidth - wmW) / 2;
        const wmY = 253.1;
        doc.addImage(SIGMA_MARK_DATA_URI, "PNG", wmX, wmY, wmW, wmH, "sigma_mark", "FAST");
        doc.restoreGraphicsState();
      } catch (e) {
        // Fallback if GState unavailable
        try { doc.restoreGraphicsState(); } catch (_) {}
      }

      // 2. Top running header: Sigma icon + SIGMA LABEL LLC + DISTRIBUTION AND LICENSING AGREEMENT
      try {
        doc.addImage(SIGMA_MARK_DATA_URI, "PNG", 63, 27.5, 16, 19.05, "sigma_mark", "FAST");
      } catch (_) {}

      doc.setFont("helvetica", "bold");
      doc.setFontSize(8.5);
      doc.setTextColor(...COLOR_HEADER);
      doc.text("SIGMA LABEL LLC", 95, 42.5);
      doc.text("DISTRIBUTION AND LICENSING AGREEMENT", 245, 42.5);
    }

    let y = contentTopY;
    let isFirstPage = true;

    function startPage(bannerTitle) {
      if (!isFirstPage) {
        doc.addPage();
      }
      isFirstPage = false;
      drawPageChrome();
      y = contentTopY;

      if (bannerTitle) {
        doc.setFont("helvetica", "bold");
        doc.setFontSize(22);
        doc.setTextColor(...COLOR_INK);
        doc.text(cleanPdfText(bannerTitle), marginX, y);
        y += 30;
      }
    }

    function ensureSpace(neededHeight) {
      if (y + neededHeight > contentBottomY) {
        startPage(null);
        y = 76;
      }
    }

    function drawSectionHeading(title) {
      ensureSpace(44);
      doc.setFont("helvetica", "bold");
      doc.setFontSize(13.2);
      doc.setTextColor(...COLOR_HEADING);
      doc.text(cleanPdfText(title), marginX, y);
      y += 19;
    }

    function drawParagraph(text, options = {}) {
      const fontSize = options.fontSize || 10;
      const lineHeight = options.lineHeight || 14.2;
      const spaceAfter = options.spaceAfter !== undefined ? options.spaceAfter : 8.5;
      const fontStyle = options.bold ? "bold" : "normal";
      const color = options.color || COLOR_INK;
      const indentX = options.indentX || 0;

      doc.setFont("helvetica", fontStyle);
      doc.setFontSize(fontSize);
      doc.setTextColor(...color);
      const lines = doc.splitTextToSize(cleanPdfText(text), contentWidth - indentX);
      const blockHeight = lines.length * lineHeight;
      ensureSpace(blockHeight + 4);
      doc.text(lines, marginX + indentX, y);
      y += blockHeight + spaceAfter;
    }

    function drawClause(num, text, spaceAfter = 8) {
      drawParagraph(`${num}  ${text}`, { spaceAfter });
    }

    function drawLabeledInline(label, value, options = {}) {
      const fontSize = options.fontSize || 10.2;
      const lineHeight = options.lineHeight || 14.5;
      const spaceAfter = options.spaceAfter !== undefined ? options.spaceAfter : 8;
      const cleanLabel = cleanPdfText(label);
      const cleanVal = cleanPdfText(value);

      doc.setFont("helvetica", "normal");
      doc.setFontSize(fontSize);
      const labelW = doc.getTextWidth(cleanLabel + "   ");

      doc.setFont("helvetica", "bold");
      const firstLineMax = Math.max(120, contentWidth - labelW);
      const valLines = doc.splitTextToSize(cleanVal, firstLineMax);
      const blockH = valLines.length * lineHeight;
      ensureSpace(blockH + 4);

      doc.setFont("helvetica", "normal");
      doc.setTextColor(...COLOR_INK);
      doc.text(cleanLabel, marginX, y);

      doc.setFont("helvetica", "bold");
      doc.setTextColor(...COLOR_INK);
      doc.text(valLines[0] || "", marginX + labelW, y);
      for (let i = 1; i < valLines.length; i++) {
        y += lineHeight;
        doc.text(valLines[i], marginX + labelW, y);
      }
      y += 13 + spaceAfter;
    }

    function drawExhibitDPara1() {
      // Renders: "Sigma's approved identifiers are the Sigma Label name and [Î£] logo. Each Artist's..."
      const prefix = "Sigma's approved identifiers are the Sigma Label name and ";
      const suffix = " logo. Each Artist's approved identifiers are the professional name, approved images and logos supplied for this Release. A credit does not imply endorsement of another brand or a personal endorsement by any Artist.";

      const fontSize = 10;
      const lineHeight = 14.2;
      ensureSpace(lineHeight * 3 + 10);

      doc.setFont("helvetica", "normal");
      doc.setFontSize(fontSize);
      doc.setTextColor(...COLOR_INK);

      const prefixW = doc.getTextWidth(prefix);
      const markW = 6.8;
      const markH = 8.1;
      const remainingFirstLineW = contentWidth - prefixW - markW - 1;

      // Fit as many words from suffix on line 1 as will fit after the inline Sigma glyph
      const words = suffix.trimStart().split(/\s+/);
      let firstLineTail = "";
      let consumed = 0;
      for (let i = 0; i < words.length; i++) {
        const candidate = firstLineTail ? `${firstLineTail} ${words[i]}` : words[i];
        if (doc.getTextWidth(" " + candidate) <= remainingFirstLineW) {
          firstLineTail = candidate;
          consumed = i + 1;
        } else {
          break;
        }
      }

      doc.text(prefix, marginX, y);
      try {
        doc.addImage(SIGMA_MARK_DATA_URI, "PNG", marginX + prefixW + 0.5, y - 7.3, markW, markH, "sigma_mark", "FAST");
      } catch (_) {
        doc.text("Sigma", marginX + prefixW, y);
      }
      if (firstLineTail) {
        doc.text(" " + firstLineTail, marginX + prefixW + markW + 1, y);
      }

      const restText = words.slice(consumed).join(" ");
      if (restText) {
        const restLines = doc.splitTextToSize(cleanPdfText(restText), contentWidth);
        y += lineHeight;
        doc.text(restLines, marginX, y);
        y += restLines.length * lineHeight + 8.5;
      } else {
        y += lineHeight + 8.5;
      }
    }

    // ======================================================================
    // PAGE 1 â€” Title, Preamble, Sections 1â€“3
    // ======================================================================
    startPage("Distribution and Licensing Agreement");

    // Effective date line
    doc.setFont("helvetica", "normal");
    doc.setFontSize(10.5);
    doc.setTextColor(...COLOR_INK);
    doc.text("Effective date", marginX, y);
    const effLabelW = doc.getTextWidth("Effective date   ");
    doc.setFont("helvetica", "bold");
    doc.text(effectiveDateLabel, marginX + effLabelW, y);
    y += 20;

    drawParagraph(
      'Sigma Label LLC ("Sigma") and each artist identified in Exhibit C (each an "Artist") enter into this Agreement as of the Effective Date. Each is a "Party" and together they are the "Parties." The Artists wish to distribute their recordings through Sigma while retaining their respective ownership interests. Sigma agrees to administer that distribution on the terms below.',
      { spaceAfter: 12 }
    );

    drawSectionHeading("1.  Definitions");
    drawClause("1.1", '"Masters" means only the sound recordings and specific versions identified in the release schedule incorporated into Exhibit A. "Release" means those Masters together with their approved artwork, credits and descriptive information. No other part of an Artist\'s catalog is included.');
    drawClause("1.2", '"Materials" means the files, photographs, artwork, text, credits, names and other assets supplied or approved for the Release. "Marks" means each Party\'s approved logos, professional names and other brand identifiers described in Exhibit D.');
    drawClause("1.3", '"Services" means the distributors, stores, streaming services and social platforms that deliver or monetize the Masters. Exhibit B defines the permitted territory and channels. "Term" has the meaning in Section 4. "Net Revenue" is calculated under Section 7.');
    drawClause("1.4", '"Written approval" includes an email or a recorded approval in the release platform that identifies the approving person, the relevant material and the decision. An approval cannot amend a term that requires a signed writing under Section 22.', 12);

    drawSectionHeading("2.  Grant of rights");
    drawClause("2.1", "Each Artist grants Sigma a non-exclusive, worldwide license during the Term to reproduce, encode, deliver, distribute, make available, stream, sell digital downloads of and monetize the Masters through the channels in Exhibit B. Sigma may collect and account for revenue from those uses.");
    drawClause("2.2", "Sigma may use the Materials and Marks to identify and promote the Release under Sections 10 and 11. This permission carries no separate trademark fee. Technical changes needed to meet a Service's formatting standards must preserve the substance of the approved work.");
    drawClause("2.3", "Sigma may authorize Services to exercise only the rights needed for the permitted uses. Sigma remains responsible for its obligations, including accounting for receipts from Services. No Service may be authorized to exploit the Masters independently of this Agreement.", 12);

    drawSectionHeading("3.  Non-exclusivity and reserved rights");
    drawClause("3.1", "Each Artist remains free to release music independently and through others. Before delivering the same Master through another provider, the Parties will coordinate identifiers, territories and delivery dates to avoid duplicate listings, interrupted availability or conflicting claims.");
    drawClause("3.2", "Each Artist reserves all rights not expressly granted. Sigma needs separate written permission from the relevant rights holders for physical products, sampling, remixes, creative edits, standalone synchronization deals or any use outside Exhibit B.", 6);

    // ======================================================================
    // PAGE 2 â€” Release duties and royalties (Sections 4â€“7)
    // ======================================================================
    startPage("Release duties and royalties");

    drawSectionHeading("4.  Term and renewal");
    drawClause("4.1", "The Term begins on the Effective Date and expires on its third anniversary unless ended earlier under Section 17. A delayed release does not extend the Term. The Parties may renew only by signing an extension stating the new expiry date and any revised terms.");
    drawClause("4.2", "Continued platform availability or receipt of a late statement after expiry does not renew this license. Sections 7 and 17 govern receipts and removal during the transition.", 12);

    drawSectionHeading("5.  Performance and reporting");
    drawClause("5.1", "Sigma will review the delivery, submit compliant files, monitor responses and use reasonable efforts to meet the approved launch date. It will notify the Artists of material delays, rejections and requested corrections and identify the steps needed to resolve them.");
    drawClause("5.2", "Each Artist will respond promptly to reasonable questions about credits, permissions and files. If a deadline is at risk, the Parties will agree on a revised delivery plan. Neither minimum sales nor any particular number of streams, placements or views is guaranteed.", 12);

    drawSectionHeading("6.  Pricing, delivery and acceptance");
    drawClause("6.1", "The Artists will supply the assets and clearances in Exhibit A. Sigma may reject a defective or incomplete delivery by identifying the issue. The Artists may correct it and resubmit. Acceptance of files does not waive a claim concerning undisclosed rights restrictions.");
    drawClause("6.2", "Services may set retail prices, subscription terms and payout rates. Where Sigma controls pricing, it will consult the Artists before arranging a material discount or free download. Sigma will obtain written approval for a material change to the Release before resubmission.", 12);

    drawSectionHeading("7.  Payment, royalties and taxes");
    drawClause("7.1", "Gross receipts are amounts Sigma actually receives from exploitation of the Masters. Net Revenue is gross receipts less documented Service fees, refunds, chargebacks and mandatory transaction taxes directly attributable to the Masters, only to the extent not already deducted. General overhead, income taxes and unrelated costs are excluded.");
    if (includeRecoup) {
      drawClause("7.2", "From positive Net Revenue, Sigma may first recover actual documented expenses authorized in Exhibit C up to the aggregate cap. Unrecovered costs carry forward only against these Masters. The Artists owe no personal repayment. No cost may be counted twice. Sigma divides the remainder using the percentages in Exhibit C.");
    } else {
      drawClause("7.2", "Sigma divides positive Net Revenue using the percentages in Exhibit C. No cost may be counted twice.");
    }
    drawClause("7.3", `Within ${reportingDays} days after the end of each ${reportingPeriod}, Sigma will deliver the statement in Exhibit E and pay each Artist the undisputed balance in ${currency} by the agreed method. The first period runs from the Effective Date to the first applicable calendar period end.`);
    drawClause("7.4", "Sigma will disclose the source and date of each exchange rate used, itemize any mandatory withholding and provide available tax receipts. Each Party is responsible for its own income taxes. Sigma may correct documented adjustments on a later statement with an explanation. It may not offset unrelated claims against royalties.", 6);

    // ======================================================================
    // PAGE 3 â€” Records, ownership and promotion (Sections 8â€“11)
    // ======================================================================
    startPage("Records, ownership and promotion");

    drawSectionHeading("8.  Books, records and audit");
    if (includeRecoup) {
      drawClause("8.1", "Sigma will keep Service reports, payment confirmations, conversion records and evidence of recouped costs for at least three years after the corresponding statement. Supporting records must allow receipts and expenses for the Release to be distinguished from unrelated business.");
    } else {
      drawClause("8.1", "Sigma will keep Service reports, payment confirmations and conversion records for at least three years after the corresponding statement. Supporting records must allow receipts and expenses for the Release to be distinguished from unrelated business.");
    }
    drawClause("8.2", "Once per calendar year, each Artist may have an independent accountant examine relevant records on reasonable written notice during normal business hours. The accountant must protect confidential information. Sigma may redact unrelated personal or commercial data if the remaining records permit verification.");
    drawClause("8.3", "The accountant will give Sigma a written explanation of any discrepancy. Sigma will promptly pay verified shortfalls and issue corrected statements. The Artist bears audit costs unless the shortfall exceeds 5% of the amount due for the period audited, in which case Sigma will reimburse reasonable documented audit costs.", 12);

    drawSectionHeading("9.  Intellectual property");
    drawClause("9.1", "Each Artist retains their interest in the Masters and Materials. Sigma retains its Marks and independently created business materials. Neither delivery, payment of expenses nor assignment of an identifier transfers ownership of a Master, composition, lyric or publishing interest.");
    drawClause("9.2", "Each Party will respect the ownership and goodwill of the other Parties' Marks. No Party may register another's Mark, claim an artist profile as its own or remove ownership notices without authorization. Any mistaken registration must be disclosed and corrected promptly.");
    drawClause("9.3", "A Party discovering an unauthorized upload or false claim will preserve the available evidence and notify the others. The relevant rights holder controls enforcement unless it authorizes Sigma in writing. Before starting paid enforcement, the affected Parties must agree in writing on authority, costs and allocation of recoveries.", 12);

    drawSectionHeading("10.  Brand standards and approvals");
    drawClause("10.1", "Each Party will follow Exhibit D and any written usage instructions accepted for this Release. Sigma will submit new artwork, materially revised credits and campaign materials requiring approval to the affected Artist before publication. Silence does not constitute approval.");
    drawClause("10.2", "If a published use departs from the approved material, the responsible Party will promptly correct or withdraw it where it has control and request correction from third parties. The Parties will cooperate to limit disruption to legitimate listings.", 12);

    drawSectionHeading("11.  Marketing and promotion");
    drawClause("11.1", "Sigma may pitch the Release to curators, share approved excerpts and coordinate creator campaigns. Artists will reasonably cooperate with agreed promotions. No Party must fund a minimum campaign, appear in person or publish a particular post without a written commitment.");
    if (includeRecoup) {
      drawClause("11.2", "Before incurring recoupable costs, Sigma will record the proposed activity, budget and applicable approvals. An approved campaign does not increase the Exhibit C cap. Paid placements must follow applicable advertising rules and Service policies. No Party may promise guaranteed editorial placement or purchase artificial engagement.", 6);
    } else {
      drawClause("11.2", "Paid placements must follow applicable advertising rules and Service policies. No Party may promise guaranteed editorial placement or purchase artificial engagement.", 6);
    }

    // ======================================================================
    // PAGE 4 â€” Claims, compliance and warranties (Sections 12â€“15)
    // ======================================================================
    startPage("Claims, compliance and warranties");

    drawSectionHeading("12.  Service support and takedowns");
    drawClause("12.1", "Sigma will handle delivery tickets and coordinate corrections with Services. Each Party will promptly forward credible infringement notices, fraud warnings, competing ownership claims and requests for removal, including available identifiers, deadlines and supporting evidence.");
    drawClause("12.2", "Sigma may temporarily suspend an affected use or request removal where reasonably needed to address a credible claim, legal obligation or Service requirement. Sigma will explain the grounds, scope and next steps in writing as soon as permitted and invite a response from the affected Artist.");
    drawClause("12.3", "Sigma may withhold only amounts reasonably attributable to the dispute. Statements must identify the amount and reason. Sigma will review the hold each reporting period, pay undisputed amounts on schedule and release cleared funds in the next payment cycle. Neither a complaint nor a temporary hold alone establishes liability.");
    drawClause("12.4", "After resolution, Sigma will request reinstatement where authorized, feasible and consistent with the remaining Term. A permanent change in ownership, credits or royalty allocation requires supporting documentation and any amendment required under Section 22.", 12);

    drawSectionHeading("13.  Compliance with laws and platform rules");
    drawClause("13.1", "Each Party will comply with laws applicable to its activities, including anti-corruption, sanctions, advertising and payment rules. No Party may offer an improper benefit for placement or submit false identity, payment or ownership information.");
    drawClause("13.2", "Bots, stream farms, deceptive incentives, false claims and manipulation of reporting are prohibited. A Party learning of suspicious activity must promptly notify the others and cooperate in investigating it. Any Service adjustment must be traceable to the affected activity and disclosed in the accounts.", 12);

    drawSectionHeading("14.  Data protection and privacy");
    drawClause("14.1", "Each Party will use personal information only as needed for distribution, attribution, verification, payment, compliance and administration. Access must be limited to people who need it. Private legal names and payment details may not be used for publicity without permission.");
    drawClause("14.2", "The Parties will protect personal information, retain it only as long as reasonably necessary or legally required and notify affected Parties promptly of a relevant data breach. They will cooperate on required notifications, corrections and deletion requests and sign any necessary processing terms.", 12);

    drawSectionHeading("15.  Representations and warranties");
    drawClause("15.1", "Each Party represents that it has authority to enter and perform this Agreement and has disclosed material conflicts. Each signer acting for someone else confirms that the signer has authority to do so.");
    drawClause("15.2", "Each Artist warrants that their contributions and supplied Materials are cleared for the granted uses, including samples, vocals, beats, artwork and third-party performances. Each will disclose restrictions and provide evidence on request. Sigma warrants that it will use the Materials only within the granted rights and has authority to engage its chosen Services.", 6);

    // ======================================================================
    // PAGE 5 â€” Liability and termination (Sections 16â€“17)
    // ======================================================================
    startPage("Liability and termination");

    drawSectionHeading("16.  Indemnification, liability and insurance");
    drawClause("16.1", "Each Party will defend and indemnify the other Parties against third-party claims to the extent caused by its own breach, negligence or intentional misconduct. Covered amounts include reasonable legal expenses, final awards and settlements approved under Section 16.3. No Artist assumes responsibility solely because another Artist contributed to the same Release.");
    drawClause("16.2", "An Artist's obligations include claims arising from uncleared material that Artist supplied or a conflicting grant that Artist made. Sigma's obligations include claims arising from its unauthorized edits, exploitation outside the license or misleading promotions it commissioned. Responsibility for a shared loss follows each Party's contribution to it.");
    drawClause("16.3", "The Party seeking indemnification will promptly notify the responsible Party, provide relevant records and permit that Party to manage the defense with competent counsel. A delay in notice reduces responsibility only to the extent it materially harms the defense. No settlement may admit another Party's fault, restrict its rights or impose duties on it without its written consent.");
    drawClause("16.4", "Each Party will take reasonable steps to mitigate loss. To the extent permitted by law, no Party is liable for indirect or consequential damages or anticipated profits. This exclusion does not limit payment of earned royalties, third-party indemnity obligations, liability for fraud or willful misconduct, breach of confidentiality or unauthorized use of intellectual property.");
    if (includeRecoup) {
      drawClause("16.5", "Each Party arranges its own insurance at its expense. No premium is recoupable. The existence or absence of coverage does not alter the duties in this Agreement.", 14);
    } else {
      drawClause("16.5", "Each Party arranges its own insurance at its expense. The existence or absence of coverage does not alter the duties in this Agreement.", 14);
    }

    drawSectionHeading("17.  Termination and transition");
    drawClause("17.1", "A non-breaching Party may terminate by written notice to all Parties if a material breach remains uncured 30 days after written notice describing it and the remedy sought. For unpaid undisputed amounts, the cure period is 10 days. The Parties may also sign a mutual termination at any time.");
    drawClause("17.2", "A Party may immediately end an affected use by written notice if continued performance would be unlawful or if a final decision establishes that necessary rights are missing. Where the problem can be isolated, the remaining Masters stay covered. Section 12 governs interim measures while a claim is unresolved.");
    drawClause("17.3", "On expiry or termination Sigma will stop new uses, promptly request removal from Services and provide available delivery identifiers and removal confirmations. Sigma will cooperate on an orderly transfer. A Service's processing delay does not authorize new distribution or extend the Term.");
    drawClause("17.4", "Sigma will issue a closing statement on the normal reporting schedule and account for later receipts as received. Each Party will return or securely delete confidential files except for necessary legal and accounting records. Sections 7\u20139, 12, 14, 16\u201318, 20 and 22 continue to the extent necessary to resolve accrued rights, claims and reporting duties.", 6);

    // ======================================================================
    // PAGE 6 â€” Confidentiality and general terms (Sections 18â€“22)
    // ======================================================================
    startPage("Confidentiality and general terms");

    drawSectionHeading("18.  Confidentiality");
    drawClause("18.1", "Each Party will protect unreleased audio, private correspondence, commercial terms, reports and payment data with reasonable care. Disclosure is limited to personnel, advisers and Services that need the information to perform this Agreement and are bound to protect it.");
    drawClause("18.2", "These duties exclude information already lawfully known, independently developed, received lawfully from another source or made public without breach. A legally required disclosure must be limited to what is required, with advance notice where permitted. These duties last three years after the Term and continue for trade secrets while they remain secret.", 11);

    drawSectionHeading("19.  Other engagements and business relationships");
    drawClause("19.1", "No general non-compete or restriction on solicitation applies. Artists may collaborate with other labels, and Sigma may represent other artists. No Party may use another's confidential contact lists, private campaign data or account credentials to divert payments or impersonate that Party.");
    drawClause("19.2", "No Party may knowingly instruct a Service to redirect another Party's earnings or interfere with authorized distribution. A good-faith rights complaint or request to correct ownership information remains permitted.", 11);

    drawSectionHeading("20.  Governing law and dispute resolution");
    drawClause("20.1", "The laws of the State of Israel govern this Agreement. A Party raising a dispute will describe it in writing, identify the relevant records and propose a resolution. Authorized representatives will attempt to resolve it in good faith for 30 days after receipt.");
    drawClause("20.2", "If unresolved, the Parties may agree to mediation or bring the dispute before a court of competent jurisdiction. A Party may seek urgent relief to protect rights, confidential information or evidence at any time. Undisputed obligations continue while a dispute is pending.", 11);

    drawSectionHeading("21.  Force majeure");
    drawClause("21.1", "A Party is excused from delayed performance to the extent caused by events beyond its reasonable control, including war, disaster or widespread network failure. It must promptly explain the impact, mitigate harm and resume performance when feasible. Amounts already due remain payable. If disruption lasts over 60 days, either side may end the affected distribution by written notice.", 11);

    drawSectionHeading("22.  General provisions");
    drawClause("22.1", "The Parties are independent contractors. No Party may bind another or assign this Agreement without the other Parties' written consent. The limited Service permissions in Section 2 remain permitted. Notices go to the addresses in Exhibit C and take effect on confirmed receipt. Changes of address must be communicated in writing.");
    drawClause("22.2", "This Agreement, Exhibits A\u2013E and the incorporated release schedule form the entire agreement for these Masters. The body controls unless a signed exhibit expressly overrides a specified clause. Amendments require all Parties' signatures. Delay in enforcement is no waiver. If a provision is unenforceable, the remainder continues in effect.");
    drawClause("22.3", "Each Party has had the opportunity to seek independent advice. The English text controls. The Parties may sign electronically and in counterparts, which together form one agreement.", 6);

    // ======================================================================
    // PAGE 7+ â€” Exhibits Aâ€“C / Release and terms
    // ======================================================================
    const partyRows = [
      ...labels.map((lbl) => ({
        party: cleanPdfText(lbl.labelName || "Sigma Label LLC"),
        role: "Label",
        legal: cleanPdfText(lbl.managerName || "Authorized Representative"),
        email: cleanPdfText(lbl.email || DEFAULT_SIGMA_EMAIL),
        shareNum: Number(lbl.splitPercent) || 0,
        shareText: `${formatPercent(lbl.splitPercent)}%`
      })),
      ...artists.map((art, idx) => ({
        party: cleanPdfText(art.stageName || `Artist ${idx + 1}`),
        role: "Artist",
        legal: cleanPdfText(art.legalName || "Pending verification"),
        email: cleanPdfText(art.email || "Pending verification"),
        shareNum: Number(art.splitPercent) || 0,
        shareText: `${formatPercent(art.splitPercent)}%`
      }))
    ];

    const exhibitCNeedsOwnPage = (includeRecoup && partyRows.length >= 3) || partyRows.length >= 5 || recordings.length >= 7;
    startPage(exhibitCNeedsOwnPage ? "Exhibits A\u2013B  /  Release and territory" : "Exhibits A\u2013C  /  Release and terms");

    drawSectionHeading("Exhibit A  \u2022  Covered recordings and delivery");
    drawParagraph(
      "The release schedule included with this Agreement at signing identifies the covered recordings and versions. It forms part of this exhibit. The Parties must be able to identify each Master from that schedule. A later change to a catalog entry does not change the signed schedule or add any recording to this license.",
      { spaceAfter: 8 }
    );

    // Incorporated Release Schedule Box & Table (Actual recordings & versions â€” zero placeholders)
    const releaseTitleClean = cleanPdfText(contract.songTitle || item?.release_title || "Untitled Release");
    const scheduleMetaParts = [
      `Release: ${releaseTitleClean}`,
      `Artist(s): ${creditedArtistsLine}`
    ];
    if (releaseDateLabel) scheduleMetaParts.push(`Target Release Date: ${releaseDateLabel}`);
    if (contract.territoryRestrictions) {
      scheduleMetaParts.push(`Territory Restriction: ${cleanPdfText(contract.territoryRestrictions)}`);
    }
    const scheduleMetaText = scheduleMetaParts.join("   \u2022   ");

    doc.setFont("helvetica", "bold");
    doc.setFontSize(8.8);
    const metaLines = doc.splitTextToSize(scheduleMetaText, contentWidth - 16);
    const headerBarH = Math.max(20, metaLines.length * 11.5 + 9);

    ensureSpace(headerBarH + 38);

    // Release schedule summary header strip
    doc.setFillColor(...COLOR_TINT);
    doc.setDrawColor(...COLOR_RULE);
    doc.setLineWidth(0.6);
    doc.rect(marginX, y - 9, contentWidth, headerBarH, "FD");
    doc.setFont("helvetica", "bold");
    doc.setFontSize(8.5);
    doc.setTextColor(...COLOR_HEADING);
    doc.text(metaLines, marginX + 8, y + 2);
    y += headerBarH - 9;

    // Table column header
    const colIdxW = 24;
    const colTitleW = 205;
    const colVerW = 104;
    const colIsrcW = contentWidth - colIdxW - colTitleW - colVerW;

    function drawScheduleTableHeader() {
      doc.setFillColor(235, 240, 245);
      doc.setDrawColor(...COLOR_RULE);
      doc.setLineWidth(0.6);
      doc.rect(marginX, y, contentWidth, 17, "FD");
      doc.setFont("helvetica", "bold");
      doc.setFontSize(8);
      doc.setTextColor(...COLOR_HEADING);
      doc.text("#", marginX + 7, y + 11.5);
      doc.text("Recording Title", marginX + colIdxW + 6, y + 11.5);
      doc.text("Version", marginX + colIdxW + colTitleW + 6, y + 11.5);
      doc.text("Identifier (ISRC)", marginX + colIdxW + colTitleW + colVerW + 6, y + 11.5);
      y += 17;
    }

    drawScheduleTableHeader();

    recordings.forEach((rec, idx) => {
      const rTitle = cleanPdfText(rec.title || releaseTitleClean);
      const rVer = cleanPdfText((rec.version || "Original") + (rec.explicit ? " [Explicit]" : ""));
      const rIsrc = cleanPdfText(rec.isrc || "Assigned upon delivery");

      doc.setFont("helvetica", "normal");
      doc.setFontSize(8.5);
      const titleLines = doc.splitTextToSize(rTitle, colTitleW - 10);
      const verLines = doc.splitTextToSize(rVer, colVerW - 10);
      const isrcLines = doc.splitTextToSize(rIsrc, colIsrcW - 10);
      const rowLines = Math.max(titleLines.length, verLines.length, isrcLines.length, 1);
      const rowH = Math.max(17, rowLines * 10.5 + 7);

      if (y + rowH > contentBottomY) {
        startPage(null);
        y = 74;
        drawScheduleTableHeader();
      }

      doc.setDrawColor(...COLOR_RULE);
      doc.setLineWidth(0.5);
      doc.rect(marginX, y, contentWidth, rowH, "S");

      doc.setFont("helvetica", "normal");
      doc.setFontSize(8.5);
      doc.setTextColor(...COLOR_INK);
      doc.text(String(idx + 1), marginX + 7, y + 11.5);
      doc.setFont("helvetica", "bold");
      doc.text(titleLines, marginX + colIdxW + 6, y + 11.5);
      doc.setFont("helvetica", "normal");
      doc.text(verLines, marginX + colIdxW + colTitleW + 6, y + 11.5);
      doc.setTextColor(...(rec.isrc ? COLOR_INK : COLOR_MUTED));
      doc.text(isrcLines, marginX + colIdxW + colTitleW + colVerW + 6, y + 11.5);
      y += rowH;
    });

    y += 15;

    drawParagraph(
      "Delivery includes a final 24-bit WAV file for each Master, approved cover artwork of at least 3000 \u00D7 3000 pixels, correct artist and contributor credits, explicit-content information and any existing recording or release identifiers. The Artists will supply supporting permissions for third-party material and disclose any limits on territory, use or duration.",
      { spaceAfter: 6 }
    );
    drawParagraph(
      "If an identifier is assigned after signing, Sigma may record it against the corresponding Master and share it with the Artists. This administrative update does not authorize a different recording.",
      { spaceAfter: 9 }
    );

    drawSectionHeading("Exhibit B  \u2022  Territory and channels");
    drawParagraph(
      "Territory. Worldwide, subject to applicable law and any narrower restrictions expressly accepted in the signed release schedule. Sigma must exclude any restricted territory from delivery.",
      { spaceAfter: 5.5 }
    );
    drawParagraph(
      "Permitted channels. Digital streaming, authorized music downloads, music libraries on social and short-form video platforms and the distribution partners needed to supply those channels. Use in platform-native videos is permitted only to the extent covered by the applicable rights and platform terms.",
      { spaceAfter: 5.5 }
    );
    drawParagraph(
      "Restricted uses. Fingerprinting and automated claims require separate written approval from the relevant rights holders and confirmation of platform eligibility. Separate advertising, film and game licenses, physical distribution and use for training generative models are outside this grant.",
      { spaceAfter: 9 }
    );

    // Exhibit C - Costs, shares and notices (or Shares and notices when recoup is unused)
    // Keep Exhibit C together cleanly: if the full block won't fit on the current page, start cleanly on a new page
    const estExhibitCH = 19 + (includeRecoup ? 68 : 28) + 17 + partyRows.length * 22 + 18 + 44;
    if (exhibitCNeedsOwnPage || (y + estExhibitCH > contentBottomY && y > 180)) {
      startPage(includeRecoup ? "Exhibit C  /  Costs, shares and notices" : "Exhibit C  /  Shares and notices");
    }

    drawSectionHeading(
      includeRecoup
        ? "Exhibit C  \u2022  Costs, shares and notices"
        : "Exhibit C  \u2022  Shares and notices"
    );

    if (includeRecoup) {
      // Clean bordered summary box for approved recoupable expenses and aggregate recovery cap
      doc.setFont("helvetica", "normal");
      doc.setFontSize(8.5);
      const expLines = doc.splitTextToSize(recoupCategories, contentWidth - 154);
      const boxH = Math.max(31, expLines.length * 10.5 + 19);
      ensureSpace(boxH + 10);

      doc.setFillColor(...COLOR_TINT);
      doc.setDrawColor(...COLOR_RULE);
      doc.setLineWidth(0.6);
      doc.rect(marginX, y - 9, contentWidth, boxH, "FD");

      doc.setFont("helvetica", "bold");
      doc.setFontSize(8.3);
      doc.setTextColor(...COLOR_HEADING);
      doc.text("Approved recoupable expenses:", marginX + 9, y + 1.5);
      doc.setFont("helvetica", "normal");
      doc.setTextColor(...COLOR_INK);
      doc.text(expLines, marginX + 146, y + 1.5);

      const capY = y + 1.5 + expLines.length * 10.5 + 3.5;
      doc.setFont("helvetica", "bold");
      doc.setTextColor(...COLOR_HEADING);
      doc.text("Aggregate recovery cap:", marginX + 9, capY);
      doc.setTextColor(...COLOR_INK);
      doc.text(`${recoupAmountFormatted} ${recoupCurrency}`, marginX + 146, capY);

      y += boxH + 1;

      drawParagraph(
        "A zero cap means no recoupment. Only actual costs in the approved categories may be recovered before the split. The same shares apply to every Master on the signed schedule. The allocations below must total 100% of the remaining Net Revenue.",
        { fontSize: 9.6, lineHeight: 13.2, spaceAfter: 3 }
      );
    } else {
      drawParagraph(
        "The same shares apply to every Master on the signed schedule. The allocations below must total 100% of Net Revenue.",
        { fontSize: 9.6, lineHeight: 13.2, spaceAfter: 3 }
      );
    }

    // Organized Exhibit C Shares & Notice Addresses Table
    const colPartyW = 122;
    const colLegalW = 126;
    const colEmailW = 185;
    const colShareW = contentWidth - colPartyW - colLegalW - colEmailW;

    function drawExhibitCTableHeader() {
      doc.setFillColor(235, 240, 245);
      doc.setDrawColor(...COLOR_RULE);
      doc.setLineWidth(0.6);
      doc.rect(marginX, y, contentWidth, 17, "FD");
      doc.setFont("helvetica", "bold");
      doc.setFontSize(7.9);
      doc.setTextColor(...COLOR_HEADING);
      doc.text("Party", marginX + 7, y + 11.5);
      doc.text("Legal Name / Rep", marginX + colPartyW + 6, y + 11.5);
      doc.text("Notice Email", marginX + colPartyW + colLegalW + 6, y + 11.5);
      doc.text("Share", marginX + contentWidth - 7, y + 11.5, { align: "right" });
      y += 17;
    }

    y -= 4;
    ensureSpace(17 + 22);
    drawExhibitCTableHeader();

    partyRows.forEach((row, idx) => {
      doc.setFont("helvetica", "bold");
      doc.setFontSize(8.2);
      const partyLines = doc.splitTextToSize(row.party, colPartyW - 12);
      doc.setFont("helvetica", "normal");
      doc.setFontSize(8.1);
      const legalLines = doc.splitTextToSize(row.legal, colLegalW - 12);
      const emailLines = doc.splitTextToSize(row.email, colEmailW - 12);

      // Party column includes a subtle role line underneath
      const partyBlockH = partyLines.length * 9.5 + 8.5;
      const otherBlockH = Math.max(legalLines.length, emailLines.length, 1) * 10;
      const rowH = Math.max(21, Math.max(partyBlockH, otherBlockH) + 5);

      if (y + rowH > contentBottomY) {
        startPage(null);
        y = 74;
        drawExhibitCTableHeader();
      }

      if (idx % 2 === 1) {
        doc.setFillColor(250, 251, 253);
        doc.setDrawColor(...COLOR_RULE);
        doc.setLineWidth(0.5);
        doc.rect(marginX, y, contentWidth, rowH, "FD");
      } else {
        doc.setDrawColor(...COLOR_RULE);
        doc.setLineWidth(0.5);
        doc.rect(marginX, y, contentWidth, rowH, "S");
      }

      // Vertical column dividers for crisp organization
      doc.setDrawColor(230, 235, 240);
      doc.setLineWidth(0.4);
      doc.line(marginX + colPartyW, y, marginX + colPartyW, y + rowH);
      doc.line(marginX + colPartyW + colLegalW, y, marginX + colPartyW + colLegalW, y + rowH);
      doc.line(marginX + colPartyW + colLegalW + colEmailW, y, marginX + colPartyW + colLegalW + colEmailW, y + rowH);

      // Party + Role
      doc.setFont("helvetica", "bold");
      doc.setFontSize(8.2);
      doc.setTextColor(...COLOR_INK);
      doc.text(partyLines, marginX + 7, y + 9.8);
      doc.setFont("helvetica", "normal");
      doc.setFontSize(6.9);
      doc.setTextColor(...COLOR_MUTED);
      doc.text(row.role, marginX + 7, y + 9.8 + partyLines.length * 9.5 - 1);

      // Legal Name / Representative
      doc.setFont("helvetica", "normal");
      doc.setFontSize(8.1);
      doc.setTextColor(...(row.legal === "Pending verification" ? COLOR_MUTED : COLOR_INK));
      doc.text(legalLines, marginX + colPartyW + 6, y + 11.2);

      // Notice Email
      doc.setTextColor(...(row.email === "Pending verification" ? COLOR_MUTED : COLOR_INK));
      doc.text(emailLines, marginX + colPartyW + colLegalW + 6, y + 11.2);

      // Share %
      doc.setFont("helvetica", "bold");
      doc.setFontSize(8.6);
      doc.setTextColor(...COLOR_HEADING);
      doc.text(row.shareText, marginX + contentWidth - 7, y + 11.5, { align: "right" });

      y += rowH;
    });

    // Total Allocation summary footer row
    const totalAlloc = Math.round(partyRows.reduce((acc, r) => acc + r.shareNum, 0) * 100) / 100;
    if (y + 18 > contentBottomY) {
      startPage(null);
      y = 74;
    }
    doc.setFillColor(...COLOR_TINT);
    doc.setDrawColor(...COLOR_RULE);
    doc.setLineWidth(0.6);
    doc.rect(marginX, y, contentWidth, 18, "FD");
    doc.setFont("helvetica", "bold");
    doc.setFontSize(8.1);
    doc.setTextColor(...COLOR_HEADING);
    doc.text("Total Net Revenue Allocation", marginX + 7, y + 12);
    doc.text(`${formatPercent(totalAlloc)}%`, marginX + contentWidth - 7, y + 12, { align: "right" });
    y += 18 + 11;

    drawParagraph(
      "Each email above is the corresponding Party's notice address. Payment instructions must be supplied separately through a verified channel. A request to change payment details requires confirmation from the affected payee before payment is redirected.",
      { fontSize: 9.6, lineHeight: 13.2, spaceAfter: 6 }
    );

    // ======================================================================
    // EXHIBITS D–E (Own Clean Page)
    // ======================================================================
    startPage("Exhibits D\u2013E  /  Marks and reporting");

    drawSectionHeading("Exhibit D  \u2022  Marks and promotional materials");
    drawExhibitDPara1();
    drawParagraph(
      "Use the approved files in their original proportions. Keep essential artwork and credits legible. Cropping or resizing for a Service is permitted if it preserves the intended presentation. Obtain written approval before altering a logo, adding a sponsor or pairing an Artist's likeness with unrelated content.",
      { spaceAfter: 9 }
    );
    drawParagraph(
      "Approval requests must identify the proposed use and include the material in context. Send them to the affected Party at the address in Exhibit C or through an agreed approval channel. Keep a record of the approved version and any agreed limits.",
      { spaceAfter: 16 }
    );

    drawSectionHeading("Exhibit E  \u2022  Performance and reporting schedule");
    drawParagraph(
      "Before delivery, Sigma will check the assets against Exhibit A and notify the Artists of missing information. After submission, Sigma will communicate material delivery changes, rejected listings and unresolved rights conflicts. After launch, the Parties will cooperate on verified metadata or profile corrections.",
      { spaceAfter: 9 }
    );
    drawParagraph(
      "For each period defined in Section 7, Sigma will identify the Masters, reporting dates, source Services, reported activity where available, gross receipts by source, currency conversions and each deduction. Delayed Service reports must be identified where known and included when received.",
      { spaceAfter: 9 }
    );
    if (includeRecoup) {
      drawParagraph(
        "The statement will show the opening unrecovered balance, new approved costs, recoveries this period, closing balance and amount available for allocation. It will identify the recipient's percentage, accrued share, withholding, adjustments, prior unpaid amount, payment and remaining balance. A zero balance does not remove the reporting obligation.",
        { spaceAfter: 8 }
      );
    } else {
      drawParagraph(
        "The statement will show the amount available for allocation. It will identify the recipient's percentage, accrued share, withholding, adjustments, prior unpaid amount, payment and remaining balance. A zero balance does not remove the reporting obligation.",
        { spaceAfter: 8 }
      );
    }

    // ======================================================================
    // DEDICATED SIGNATURES PAGE — All recipients together on one clean page
    // (No Title or Date fields; clean By & Name signature lines for signers)
    // ======================================================================
    startPage("Signatures");
    drawParagraph(
      "Each signer confirms receipt of the Agreement, Exhibits A\u2013E and the release schedule and agrees to the terms on behalf of the Party identified below.",
      { spaceAfter: 16 }
    );

    const allSigners = [
      ...labels.map((lbl) => ({
        heading: lbl.labelName || "Sigma Label LLC",
        subtitle: lbl.managerName ? `Representative: ${lbl.managerName}` : null
      })),
      ...artists.map((art, idx) => ({
        heading: `Artist  \u2022  ${art.stageName || `Artist ${idx + 1}`}`,
        subtitle: art.legalName ? `Legal name: ${art.legalName}` : null
      }))
    ];

    const availableSigH = contentBottomY - y;
    const useTwoColumnSigs = allSigners.length > 6;

    if (!useTwoColumnSigs) {
      // Single-column layout comfortably fitting up to 6 signers on one page
      const count = Math.max(allSigners.length, 1);
      const perBlock = Math.min(104, Math.floor(availableSigH / count));
      const compact = perBlock < 88;
      const lineW = 280;

      allSigners.forEach((signer) => {
        const blockStartY = y;
        doc.setFont("helvetica", "bold");
        doc.setFontSize(compact ? 10.8 : 11.5);
        doc.setTextColor(...COLOR_HEADING);
        doc.text(cleanPdfText(signer.heading), marginX, y);
        y += compact ? 12 : 13.5;

        if (signer.subtitle) {
          doc.setFont("helvetica", "normal");
          doc.setFontSize(compact ? 8.3 : 8.8);
          doc.setTextColor(...COLOR_MUTED);
          doc.text(cleanPdfText(signer.subtitle), marginX, y);
          y += compact ? 14 : 16;
        } else {
          y += compact ? 6 : 8;
        }

        doc.setFont("helvetica", "normal");
        doc.setFontSize(compact ? 9.5 : 10);
        doc.setTextColor(...COLOR_INK);
        doc.setDrawColor(60, 68, 78);
        doc.setLineWidth(0.7);

        doc.text("By:", marginX, y);
        doc.line(marginX + 22, y + 2, marginX + 22 + lineW, y + 2);
        y += compact ? 20 : 24;

        doc.text("Name:", marginX, y);
        doc.line(marginX + 36, y + 2, marginX + 22 + lineW, y + 2);

        y = Math.max(y + (compact ? 20 : 28), blockStartY + perBlock);
      });
    } else {
      // Clean 2-column grid so 7-14 signers still stay on one dedicated Signatures page
      const colGap = 24;
      const colW = (contentWidth - colGap) / 2;
      const rowsNeeded = Math.ceil(allSigners.length / 2);
      const rowH = Math.min(92, Math.floor(availableSigH / Math.max(rowsNeeded, 1)));
      const compact = rowH < 80;

      allSigners.forEach((signer, idx) => {
        const col = idx % 2;
        const row = Math.floor(idx / 2);
        const x0 = marginX + col * (colW + colGap);
        let sy = y + row * rowH;

        doc.setFont("helvetica", "bold");
        doc.setFontSize(compact ? 9.8 : 10.5);
        doc.setTextColor(...COLOR_HEADING);
        doc.text(cleanPdfText(signer.heading), x0, sy);
        sy += compact ? 11 : 12.5;

        if (signer.subtitle) {
          doc.setFont("helvetica", "normal");
          doc.setFontSize(7.8);
          doc.setTextColor(...COLOR_MUTED);
          doc.text(cleanPdfText(signer.subtitle), x0, sy);
          sy += compact ? 12.5 : 14.5;
        } else {
          sy += compact ? 5 : 6;
        }

        doc.setFont("helvetica", "normal");
        doc.setFontSize(compact ? 8.8 : 9.3);
        doc.setTextColor(...COLOR_INK);
        doc.setDrawColor(60, 68, 78);
        doc.setLineWidth(0.65);

        doc.text("By:", x0, sy);
        doc.line(x0 + 20, sy + 2, x0 + colW, sy + 2);
        sy += compact ? 18 : 21;

        doc.text("Name:", x0, sy);
        doc.line(x0 + 32, sy + 2, x0 + colW, sy + 2);
      });
    }

    // ======================================================================
    // FINAL PASS â€” Page numbers ("Page X of Y") on every page
    // ======================================================================
    const totalPages = doc.getNumberOfPages();
    for (let p = 1; p <= totalPages; p++) {
      doc.setPage(p);
      const footerY = pageHeight - 30;

      doc.setFont("helvetica", "normal");
      doc.setFontSize(8.5);
      const pPrefix = "Page ";
      const pMid = " of ";
      const pNumStr = String(p);
      const pTotStr = String(totalPages);

      const w1 = doc.getTextWidth(pPrefix);
      doc.setFontSize(10);
      const w2 = doc.getTextWidth(pNumStr);
      doc.setFontSize(8.5);
      const w3 = doc.getTextWidth(pMid);
      doc.setFontSize(10);
      const w4 = doc.getTextWidth(pTotStr);

      let fx = (pageWidth - (w1 + w2 + w3 + w4)) / 2;

      doc.setFont("helvetica", "normal");
      doc.setFontSize(8.5);
      doc.setTextColor(119, 119, 119);
      doc.text(pPrefix, fx, footerY);
      fx += w1;

      doc.setFontSize(10);
      doc.setTextColor(...COLOR_INK);
      doc.text(pNumStr, fx, footerY);
      fx += w2;

      doc.setFontSize(8.5);
      doc.setTextColor(119, 119, 119);
      doc.text(pMid, fx, footerY);
      fx += w3;

      doc.setFontSize(10);
      doc.setTextColor(...COLOR_INK);
      doc.text(pTotStr, fx, footerY);
    }

    return doc;
  }

  // ========================================================================
  // PRESERVED LEGACY v1 PDF RENDERER (Keeps previously generated/signed intact)
  // ========================================================================
  function generateLegacyReleaseContractPdf(item, customContractData) {
    const jsPDFClass = globalScope.jspdf?.jsPDF || globalScope.jsPDF;
    if (!jsPDFClass) {
      throw new Error("PDF generation library is not loaded. Please ensure you have an active internet connection.");
    }

    const doc = new jsPDFClass({
      orientation: "portrait",
      unit: "pt",
      format: "a4"
    });

    const pageWidth = doc.internal.pageSize.getWidth();
    const pageHeight = doc.internal.pageSize.getHeight();
    const marginX = 54;
    const contentWidth = pageWidth - marginX * 2;

    const contract = customContractData ? normalizeContractData(customContractData, item) : getEffectiveContractData(item);

    const songTitle = cleanPdfText((contract.songTitle || item?.release_title || "Untitled").trim());
    const effectiveBaseDate = contract.effectiveDate || item?.accepted_at || item?.created_at || new Date().toISOString();
    const effectiveDateStr = formatDDMMYYYY(effectiveBaseDate);
    const effectiveDatePlus3Str = addYearsToDate(effectiveBaseDate, 3);
    const releaseDateStr = contract.releaseDate ? formatDDMMYYYY(contract.releaseDate) : effectiveDateStr;

    const labels = contract.labels || [{ labelName: "Sigma Label LLC", managerName: "Daniel Malakhov", splitPercent: 40 }];
    const artists = contract.artists || [{ stageName: "Artist", legalName: "", splitPercent: 60 }];

    function printSection(title, bodyText, curY) {
      doc.setFont("helvetica", "bold");
      doc.setFontSize(10.5);
      doc.setTextColor(15, 15, 15);
      doc.text(cleanPdfText(title), marginX, curY);
      curY += 14;

      if (bodyText) {
        doc.setFont("helvetica", "normal");
        doc.setFontSize(9.5);
        doc.setTextColor(30, 30, 30);
        const lines = doc.splitTextToSize(cleanPdfText(bodyText), contentWidth);
        doc.text(lines, marginX, curY);
        curY += lines.length * 13 + 9;
      } else {
        curY += 6;
      }
      return curY;
    }

    doc.setFont("helvetica", "bold");
    doc.setFontSize(14.5);
    doc.setTextColor(15, 15, 15);
    doc.text("SIGMA LABEL LLC", pageWidth / 2, 60, { align: "center" });

    doc.setFontSize(11);
    doc.text("NON-EXCLUSIVE RECORDING, LICENSING & DISTRIBUTION", pageWidth / 2, 78, { align: "center" });
    doc.text("AGREEMENT", pageWidth / 2, 92, { align: "center" });

    let y = 126;

    const labelNamesStr = labels.map((l) => cleanPdfText(l.labelName)).filter(Boolean).join(" and ") || "Sigma Label LLC";
    y = printSection("1. Parties", `This Agreement is entered into between ${labelNamesStr} ('Label') and the Artist(s) identified in Schedule A.`, y);
    y = printSection("2. Recording", `Song Title: ${songTitle}`, y);
    y = printSection("3. Grant of Rights", "The Artist grants the Label a non-exclusive, worldwide license to distribute, market, monetize and administer the Recording during the Term. The Artist remains free to release music with other labels and distributors.", y);
    y = printSection("4. Master Ownership", "The Artist retains ownership of the master recording unless otherwise agreed in Schedule A.", y);
    y = printSection("5. Term", `Effective Date: ${effectiveDateStr}. Initial Term: 3 years (${effectiveDateStr} to ${effectiveDatePlus3Str}).`, y);
    y = printSection("6. Territory", "Worldwide.", y);
    y = printSection("7. Revenue Split", "Net Revenue shall be shared according to Schedule A.", y);
    y = printSection("8. Royalty Reporting", "Statements: Monthly or Quarterly. Audit rights: One audit per calendar year upon reasonable notice.", y);
    y = printSection("9. Marketing", "The Label may promote the Recording. The Artist agrees to reasonably cooperate with promotional activities.", y);
    y = printSection("10. Delivery", null, y);

    doc.addPage();
    y = 58;

    doc.setFont("helvetica", "normal");
    doc.setFontSize(9.5);
    doc.setTextColor(30, 30, 30);
    const delivLines = doc.splitTextToSize("24-bit WAV master, artwork (minimum 3000x3000), metadata and required clearances.", contentWidth);
    doc.text(delivLines, marginX, y);
    y += delivLines.length * 13 + 12;

    y = printSection("11. Warranties", "The Artist warrants they control all rights necessary to license the Recording.", y);
    y = printSection("12. Indemnification", "Each party is responsible for losses arising from its own breach of this Agreement.", y);
    y = printSection("13. Confidentiality", "Commercial terms shall remain confidential except where disclosure is required by law.", y);
    y = printSection("14. Force Majeure", "Neither party shall be liable for delays caused by events beyond reasonable control.", y);
    y = printSection("15. Governing Law", "This Agreement shall be governed by and construed in accordance with the laws of the State of Israel.", y);
    y = printSection("16. Dispute Resolution", "The parties shall first attempt to resolve disputes through good-faith negotiation.", y);

    doc.setFont("helvetica", "bold");
    doc.setFontSize(10.5);
    doc.setTextColor(15, 15, 15);
    doc.text("17. Schedule A", marginX, y);
    y += 14;

    doc.setFont("helvetica", "normal");
    doc.setFontSize(9.5);
    doc.setTextColor(30, 30, 30);
    doc.text(`Song: ${songTitle}`, marginX, y);
    y += 13;
    doc.text(`Release Date: ${releaseDateStr}`, marginX, y);
    y += 15;

    doc.setFont("helvetica", "bold");
    doc.text("Artists:", marginX, y);
    y += 13;

    doc.setFont("helvetica", "normal");
    artists.forEach((art) => {
      const stageName = cleanPdfText(art.stageName || "Artist");
      const legalPart = art.legalName ? ` (Legal name: ${cleanPdfText(art.legalName)})` : "";
      doc.text(`\u2022  ${stageName}${legalPart}`, marginX + 4, y);
      y += 13;
    });
    y += 3;

    doc.setFont("helvetica", "bold");
    doc.text("Revenue Splits:", marginX, y);
    y += 13;

    doc.setFont("helvetica", "normal");
    labels.forEach((lbl) => {
      const labelName = cleanPdfText(lbl.labelName || "Sigma Label LLC");
      const mgrPart = lbl.managerName ? ` (Managed by ${cleanPdfText(lbl.managerName)})` : "";
      doc.text(`\u2022  ${lbl.splitPercent}% ${labelName}${mgrPart}`, marginX + 4, y);
      y += 13;
    });

    artists.forEach((art) => {
      const stageName = cleanPdfText(art.stageName || "Artist");
      doc.text(`\u2022  ${art.splitPercent}% ${stageName}`, marginX + 4, y);
      y += 13;
    });

    doc.addPage();
    y = 60;

    doc.setFont("helvetica", "bold");
    doc.setFontSize(11);
    doc.setTextColor(15, 15, 15);
    doc.text("18. Signatures", marginX, y);
    y += 26;

    labels.forEach((lbl) => {
      if (y > pageHeight - 90) {
        doc.addPage();
        y = 60;
      }
      doc.setFont("helvetica", "bold");
      doc.setFontSize(10);
      doc.setTextColor(15, 15, 15);
      const headerTitle = labels.length > 1 ? `Label Representative (${cleanPdfText(lbl.labelName)})` : "Label Representative";
      doc.text(headerTitle, marginX, y);
      y += 14;

      doc.setFont("helvetica", "normal");
      const mgrPart = lbl.managerName ? ` (Managed by ${cleanPdfText(lbl.managerName)})` : "";
      doc.text(`Name: ${cleanPdfText(lbl.labelName)}${mgrPart}`, marginX, y);
      y += 26;

      doc.text("Signature:  ______________________________________________________", marginX, y);
      y += 38;
    });

    artists.forEach((art, idx) => {
      if (y > pageHeight - 90) {
        doc.addPage();
        y = 60;
      }
      doc.setFont("helvetica", "bold");
      doc.setFontSize(10);
      doc.setTextColor(15, 15, 15);
      doc.text(`Artist ${idx + 1}`, marginX, y);
      y += 14;

      doc.setFont("helvetica", "normal");
      const legalPart = art.legalName ? ` (${cleanPdfText(art.legalName)})` : "";
      doc.text(`Name: ${cleanPdfText(art.stageName || "Artist")}${legalPart}`, marginX, y);
      y += 26;

      doc.text("Signature:  ______________________________________________________", marginX, y);
      y += 38;
    });

    return doc;
  }

  function generateReleaseContractPdf(item, customContractData) {
    const contract = customContractData ? normalizeContractData(customContractData, item) : getEffectiveContractData(item);
    if (contract.templateVersion === TEMPLATE_LEGACY_V1) {
      return generateLegacyReleaseContractPdf(item, contract);
    }
    return generateFullSigmaAgreementPdf(item, contract);
  }

  const SigmaContractEngine = {
    TEMPLATE_FULL_V2,
    TEMPLATE_LEGACY_V1,
    DEFAULT_SIGMA_EMAIL,
    DEFAULT_REPORTING_DAYS,
    DEFAULT_REPORTING_PERIOD,
    DEFAULT_CURRENCY,
    DEFAULT_RECOUP_CATEGORIES,
    SIGMA_MARK_DATA_URI,
    cleanPdfText,
    formatLongDate,
    formatDDMMYYYY,
    addYearsToDate,
    formatPercent,
    formatMoneyAmount,
    formatRecoupBadge,
    parseRecoupAmount,
    hasActiveRecoup,
    isValidEmail,
    getSubmissionArtists,
    calculateEqualArtistSplits,
    buildDefaultRecordings,
    getStoredRawContractData,
    inferTemplateVersion,
    getDefaultContractData,
    normalizeContractData,
    getEffectiveContractData,
    validateContractForReview,
    generateFullSigmaAgreementPdf,
    generateLegacyReleaseContractPdf,
    generateReleaseContractPdf
  };

  globalScope.SigmaContractEngine = SigmaContractEngine;
  if (typeof module !== "undefined" && module.exports) {
    module.exports = SigmaContractEngine;
  }
})(typeof window !== "undefined" ? window : globalThis);
