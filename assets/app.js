(function () {
  "use strict";

  var data = window.MONTHLY_DATA;
  if (!data) return;

  var charts = window.MONTHLY_CHARTS || {};
  var prefersReducedMotion =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var urlParams = new URLSearchParams(window.location.search || "");
  var isPreviewMode = urlParams.get("preview") === "1" || window.MONTHLY_PREVIEW_MODE === true;
  var isInternalMode = urlParams.get("internal") === "1" || window.MONTHLY_INTERNAL_MODE === true;

  /* ==================== Dynamic Issue Chrome & Monthly Sub-Tabs ==================== */
  (function syncIssueChrome() {
    var issueCode = (data.meta && data.meta.issueCode) || "";
    var activeIssueId = window.MONTHLY_ACTIVE_ISSUE || (issueCode ? issueCode.replace(".", "-") : "");
    var issues = window.MONTHLY_ISSUES;
    var hasIssueTabs = Boolean(issues && issues.length >= 2);
    if (issueCode) {
      document.title = ((data.meta && data.meta.title) || "AI 产业月度研讨") + " · " + issueCode;
      var brandSpan = document.querySelector(".brand-pill span:last-child");
      if (brandSpan) {
        brandSpan.textContent = hasIssueTabs
          ? ((data.meta && data.meta.title) || "AI 产业月度研讨")
          : (((data.meta && data.meta.title) || "AI 产业月度研讨") + " · " + issueCode);
      }
      var drawerHeadTitle = document.querySelector(".drawer-head-title");
      if (drawerHeadTitle) drawerHeadTitle.textContent = "INDEX · " + issueCode;
    }

    if (!hasIssueTabs) return;

    function buildIssueHref(issueId) {
      var nextParams = new URLSearchParams(window.location.search || "");
      nextParams.set("issue", issueId);
      var basePath = window.MONTHLY_TAB_BASE || "";
      return basePath + "?" + nextParams.toString();
    }

    var tabsHtml = issues
      .map(function (iss) {
        var isActive = iss.id === activeIssueId || iss.code === issueCode;
        return (
          '<a class="issue-tab' + (isActive ? " active" : "") + '" href="' + esc(buildIssueHref(iss.id)) + '" aria-current="' + (isActive ? "page" : "false") + '">' +
            '<span class="issue-tab-full">' + esc(iss.code) + "</span>" +
            '<span class="issue-tab-short">' + esc(iss.label || iss.code) + "</span>" +
          "</a>"
        );
      })
      .join("");

    var brandPill = document.querySelector(".brand-pill");
    if (brandPill && brandPill.parentNode && !document.getElementById("issueTabs")) {
      var navEl = document.createElement("nav");
      navEl.id = "issueTabs";
      navEl.className = "issue-tabs";
      navEl.setAttribute("aria-label", "切换月度期号");
      navEl.innerHTML = tabsHtml;
      brandPill.parentNode.insertBefore(navEl, brandPill.nextSibling);
    }

    var sideDrawerEl = document.getElementById("sideDrawer");
    var drawerBodyEl = document.getElementById("drawerBody");
    if (sideDrawerEl && drawerBodyEl && !document.getElementById("drawerIssueTabs")) {
      var drawerTabs = document.createElement("div");
      drawerTabs.id = "drawerIssueTabs";
      drawerTabs.className = "drawer-issue-tabs";
      drawerTabs.innerHTML = '<span class="drawer-issue-label">期号切换</span><div class="issue-tabs compact">' + tabsHtml + "</div>";
      sideDrawerEl.insertBefore(drawerTabs, drawerBodyEl);
    }
  })();

  function isAllowedItem(item) {
    if (!item) return false;
    if (item.example === true && !isPreviewMode) return false;
    if ((item.confidential === true || item.visibility === "internal") && !isInternalMode) return false;
    return true;
  }

  function esc(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function renderInline(str) {
    return esc(str).replace(/\*\*([^*]+?)\*\*/g, '<mark class="kw-hl">$1</mark>');
  }

  function renderSources(list, prefix, kind) {
    if (!list || !list.length) return "";
    var links = list
      .map(function (s) {
        return '<a href="' + esc(s.url) + '" target="_blank" rel="noopener noreferrer">' + esc(s.label) + "</a>";
      })
      .join("");
    var cls = "sources-row" + (kind === "fact" ? " src-fact" : (kind === "comment" ? " src-comment" : ""));
    var badge = kind === "fact"
      ? '<span class="src-badge fact">' + esc(prefix || "事实来源") + "</span>"
      : (kind === "comment"
          ? '<span class="src-badge comment">' + esc(prefix || "评论来源") + "</span>"
          : '<span class="src-plain-label">' + esc(prefix || "来源：") + "</span>");
    return '<div class="' + cls + '">' + badge + '<div class="sources-links">' + links + "</div></div>";
  }

  var CMT_TYPE_LABELS = {
    report: "机构研报",
    x: "X / Twitter",
    blog: "博客",
    youtube: "YouTube",
    podcast: "播客",
    media: "媒体",
    memo: "专家纪要"
  };

  var STANCE_LABELS = {
    bull: "乐观观点",
    bear: "谨慎观点",
    neutral: "中性观察",
    mixed: "多维观察"
  };

  function normalizeStanceKey(st) {
    if (!st) return "neutral";
    var s = String(st).toLowerCase();
    if (s === "bull" || s.indexOf("乐观") !== -1 || s.indexOf("看多") !== -1 || s.indexOf("正面") !== -1) return "bull";
    if (s === "bear" || s.indexOf("谨慎") !== -1 || s.indexOf("悲观") !== -1 || s.indexOf("看空") !== -1 || s.indexOf("风险") !== -1 || s.indexOf("质疑") !== -1) return "bear";
    return "neutral";
  }

  function renderCommentaries(list, groupId, headingTitle) {
    var items = (list || []).filter(isAllowedItem);
    if (!items.length) return "";

    var stanceKeys = [];
    items.forEach(function (c) {
      var sk = normalizeStanceKey(c.stance);
      if (stanceKeys.indexOf(sk) === -1) stanceKeys.push(sk);
    });
    var useStanceFilter = stanceKeys.length >= 2;

    var filterHtml = "";
    if (useStanceFilter) {
      var order = ["bull", "bear", "neutral"].filter(function (k) { return stanceKeys.indexOf(k) !== -1; });
      filterHtml =
        '<div class="cmt-filters" role="group" aria-label="按观点方向筛选">' +
          '<button type="button" class="cmt-filter-btn active" data-cmt-group="' + esc(groupId) + '" data-cmt-filter="all">全部 (' + items.length + ")</button>" +
          order
            .map(function (sk) {
              return '<button type="button" class="cmt-filter-btn" data-cmt-group="' + esc(groupId) + '" data-cmt-filter="stance:' + esc(sk) + '">' + esc(STANCE_LABELS[sk]) + "</button>";
            })
            .join("") +
        "</div>";
    } else {
      var types = ["all"];
      items.forEach(function (c) {
        var t = c.type || "media";
        if (types.indexOf(t) === -1) types.push(t);
      });
      if (types.length > 2) {
        filterHtml =
          '<div class="cmt-filters" role="group" aria-label="按来源类型筛选">' +
            types
              .map(function (t, idx) {
                var lbl = t === "all" ? "全部 (" + items.length + ")" : (CMT_TYPE_LABELS[t] || t);
                return '<button type="button" class="cmt-filter-btn ' + (idx === 0 ? "active" : "") + '" data-cmt-group="' + esc(groupId) + '" data-cmt-filter="' + (t === "all" ? "all" : "type:" + esc(t)) + '">' + esc(lbl) + "</button>";
              })
              .join("") +
          "</div>";
      }
    }

    var cardsHtml = items
      .map(function (c) {
        var t = c.type || "media";
        var typeLbl = CMT_TYPE_LABELS[t] || t;
        var sk = normalizeStanceKey(c.stance);
        var stanceText = c.stance ? (STANCE_LABELS[c.stance] || c.stance) : "";
        var stanceHtml = stanceText
          ? '<span class="cmt-stance ' + esc(sk) + '">' + esc(stanceText) + "</span>"
          : "";
        var pointsHtml = c.points && c.points.length
          ? '<ul class="clean-list cmt-points">' + c.points.map(function (pt) { return "<li>" + renderInline(pt) + "</li>"; }).join("") + "</ul>"
          : "";
        var titleHtml = c.url
          ? '<a class="cmt-title" href="' + esc(c.url) + '" target="_blank" rel="noopener noreferrer">' + esc(c.title || "查看原文") + " ↗</a>"
          : (c.title ? '<div class="cmt-title-plain">' + esc(c.title) + "</div>" : "");

        return (
          '<article class="cmt-card" data-cmt-type="' + esc(t) + '" data-cmt-stance="' + esc(sk) + '">' +
            '<div class="cmt-meta-row">' +
              '<div class="cmt-badges">' + stanceHtml + '<span class="cmt-type">' + esc(typeLbl) + "</span></div>" +
              (c.date ? '<time class="cmt-date">' + esc(c.date) + "</time>" : "") +
            "</div>" +
            '<div class="cmt-author-row">' +
              '<strong class="cmt-author">' + esc(c.author || "行业观察") + "</strong>" +
              (c.handle ? '<span class="cmt-handle">' + esc(c.handle) + "</span>" : "") +
            "</div>" +
            titleHtml +
            pointsHtml +
          "</article>"
        );
      })
      .join("");

    var barTitle = headingTitle || "外部观点与讨论";
    var cntClass = "cnt-" + Math.min(items.length, 6);
    return (
      '<div class="cmt-section" data-cmt-group="' + esc(groupId) + '">' +
        '<div class="cmt-bar"><h4>' + esc(barTitle) + "</h4>" + filterHtml + "</div>" +
        '<div class="cmt-grid ' + cntClass + '">' + cardsHtml + "</div>" +
      "</div>"
    );
  }

  function renderDebateChain(chain) {
    if (!chain) return "";
    var stepsHtml = (chain.steps || [])
      .map(function (st) {
        var head = esc(st.role || "观点") + (st.speaker ? " · " + esc(st.speaker) : "");
        var link = st.url ? ' <a class="fig-src-link" href="' + esc(st.url) + '" target="_blank" rel="noopener noreferrer">出处 ↗</a>' : "";
        return '<div class="debate-dim"><b>' + head + link + "</b><p>" + renderInline(st.text || st.detail || "") + "</p></div>";
      })
      .join("");
    var dimsHtml = (chain.dimensions || [])
      .map(function (d, idx) {
        var numStr = d.num || ("0" + (idx + 1));
        var headHtml =
          '<div class="debate-dim-head">' +
            '<span class="debate-dim-num">' + esc(numStr) + "</span>" +
            '<b>' + esc(d.label) + "</b>" +
          "</div>";
        var bodyHtml = d.points && d.points.length
          ? '<ul class="clean-list debate-dim-points">' +
              d.points.map(function (pt) { return "<li>" + renderInline(pt) + "</li>"; }).join("") +
            "</ul>"
          : (d.detail ? "<p>" + renderInline(d.detail) + "</p>" : "");
        return '<div class="debate-dim">' + headHtml + bodyHtml + "</div>";
      })
      .join("");
    var campsHtml = (chain.camps || [])
      .map(function (cp) {
        var pts = (cp.points || []).map(function (p) { return "<li>" + renderInline(p) + "</li>"; }).join("");
        return '<div class="debate-camp"><h5>' + esc(cp.name) + '</h5><ul class="clean-list">' + pts + "</ul></div>";
      })
      .join("");
    return (
      '<div class="card debate-box">' +
        '<div class="card-head"><h3>' + esc(chain.title || "关键分歧推理链") + "</h3></div>" +
        (stepsHtml ? '<div class="debate-dims">' + stepsHtml + "</div>" : "") +
        (dimsHtml ? '<div class="debate-dims">' + dimsHtml + "</div>" : "") +
        (campsHtml ? '<div class="two-col">' + campsHtml + "</div>" : "") +
      "</div>"
    );
  }

  function renderNewsVisualSummary(vs) {
    if (!vs || !vs.cards || !vs.cards.length) return "";
    var colsCls = "cols-" + Math.min(Math.max(vs.cols || vs.cards.length, 2), 3);
    var cardsHtml = vs.cards
      .map(function (c) {
        var rowsHtml = (c.rows || [])
          .map(function (rw) {
            return (
              '<li class="nvs-row">' +
                '<span class="nvs-row-label">' + esc(rw.label) + "</span>" +
                '<span class="nvs-row-text">' + renderInline(rw.text) + "</span>" +
              "</li>"
            );
          })
          .join("");
        return (
          '<div class="nvs-card' + (c.accent ? " is-accent" : "") + '">' +
            '<div class="nvs-card-top">' +
              (c.kicker ? '<span class="nvs-kicker">' + esc(c.kicker) + "</span>" : "") +
              (c.badge ? '<span class="nvs-badge">' + esc(c.badge) + "</span>" : "") +
            "</div>" +
            '<h4 class="nvs-title">' + esc(c.title) + "</h4>" +
            (rowsHtml ? '<ul class="nvs-rows">' + rowsHtml + "</ul>" : "") +
          "</div>"
        );
      })
      .join("");
    return (
      '<div class="news-visual-strip reveal d2">' +
        (vs.title ? '<div class="nvs-bar"><h3>' + esc(vs.title) + "</h3></div>" : "") +
        '<div class="nvs-grid ' + colsCls + '">' + cardsHtml + "</div>" +
      "</div>"
    );
  }

  function renderFigureCard(fig, idx, eager) {
    if (!fig || !fig.src) return "";
    var hideCap = fig.hideCaption === true || (!fig.caption && !fig.sourceUrl);
    var srcLink = !hideCap && fig.sourceUrl
      ? '<a class="fig-src-link" href="' + esc(fig.sourceUrl) + '" target="_blank" rel="noopener noreferrer">原图出处 ↗</a>'
      : "";
    var loadAttr = eager ? "eager" : "lazy";
    var capHtml = hideCap
      ? ""
      : '<figcaption class="orig-fig-cap">' +
          '<span class="fig-cap-text">' + esc(fig.caption || "") + "</span>" +
          srcLink +
        "</figcaption>";
    return (
      '<figure class="orig-figure' + (hideCap ? " no-cap" : "") + '">' +
        '<div class="orig-fig-frame zoomable-img" data-img-src="' + esc(fig.src) + '" data-img-caption="' + esc(hideCap ? "" : (fig.caption || ("图 " + (idx + 1)))) + '" data-img-source="' + esc(hideCap ? "" : (fig.sourceUrl || "")) + '">' +
          '<img src="' + esc(fig.src) + '" alt="' + esc(fig.caption || ("原图 " + (idx + 1))) + '" loading="' + loadAttr + '" decoding="async">' +
          '<span class="chart-zoom-hint">⤢ 放大原图</span>' +
        "</div>" +
        capHtml +
      "</figure>"
    );
  }

  function renderReaderInline(str) {
    return esc(str)
      .replace(/\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)/g, '<a class="rr-inline-link" href="$2" target="_blank" rel="noopener noreferrer">$1 ↗</a>')
      .replace(/\*\*([^*]+?)\*\*/g, "<strong>$1</strong>");
  }

  function renderPodcastIndex(episodes, parentCode) {
    if (!episodes || !episodes.length) return "";
    var codePrefix = parentCode || "B9";
    return (
      '<div class="podcast-grid">' +
        episodes
          .map(function (ep, idx) {
            var epId = ep.id || ("podcast-ep-" + idx);
            var hasEpFull = ep.sections && ep.sections.length > 0;
            if (hasEpFull) {
              reportsById[epId] = {
                id: epId,
                code: codePrefix + "." + (idx + 1),
                org: ep.show + (ep.guests ? " · " + ep.guests : ""),
                title: ep.title,
                reportTitle: ep.show + " · " + (ep.date || ""),
                reportUrl: ep.url || "",
                publishDate: ep.date || "",
                quote: ep.quote || "",
                figures: ep.figures || [],
                sections: ep.sections || [],
                postCommentaries: []
              };
            }
            var takes = (ep.takeaways || []).map(function (t) { return "<li>" + renderInline(t) + "</li>"; }).join("");
            var footHtml = hasEpFull
              ? '<div class="podcast-card-foot">' +
                  '<button type="button" class="reader-open-btn compact" data-open-report="' + esc(epId) + '">⤢ 阅读完整编译</button>' +
                "</div>"
              : "";
            return (
              '<article class="podcast-card">' +
                '<div class="podcast-meta"><span class="cmt-type">' + esc(ep.show || "播客") + "</span>" +
                  (ep.guests ? '<span class="podcast-guests">' + esc(ep.guests) + "</span>" : "") +
                  (ep.date ? '<time class="cmt-date">' + esc(ep.date) + "</time>" : "") +
                "</div>" +
                (ep.url
                  ? '<a class="cmt-title" href="' + esc(ep.url) + '" target="_blank" rel="noopener noreferrer">' + esc(ep.title) + " ↗</a>"
                  : '<div class="cmt-title-plain">' + esc(ep.title) + "</div>") +
                (takes ? '<ul class="clean-list cmt-points">' + takes + "</ul>" : "") +
                footHtml +
              "</article>"
            );
          })
          .join("") +
      "</div>"
    );
  }

  function renderEyebrow(code, tags, rightMeta) {
    var tagsHtml = (tags || [])
      .filter(Boolean)
      .map(function (t) { return esc(t); })
      .join(' <em class="meta-slash">/</em> ');
    return (
      '<div class="eyebrow reveal">' +
        '<span class="code-stamp">' + esc(code) + "</span>" +
        (tagsHtml ? '<span class="meta-tags">' + tagsHtml + "</span>" : "") +
        (rightMeta ? '<span class="meta-date">' + esc(rightMeta) + "</span>" : "") +
      "</div>"
    );
  }

  /* ==================== Section Renderers ==================== */

  function renderCover(partTargets) {
    var m = data.meta;
    var targets = partTargets || { A: "#a1", B: "#b1", C: "#c1", D: "#d1", E: "#e1" };
    // Macro (M) is now folded into Part C (投融资水温与宏观环境) so opening starts directly with tech & commercialization
    var coverParts = (m.parts || [])
      .filter(function (p) { return p.code !== "M"; })
      .map(function (p) {
        if (p.code === "C" && data.macro && data.macro.length && p.title.indexOf("宏观") === -1) {
          return { id: p.id, code: p.code, title: "投融资水温与宏观环境" };
        }
        return p;
      });
    var agendaHtml = coverParts
      .map(function (p, idx) {
        var isWide = coverParts.length === 5 && idx >= 3;
        var href = targets[p.code];
        if (!href) {
          return (
            '<div class="agenda-card is-empty' + (isWide ? " wide" : "") + '" aria-disabled="true">' +
              '<div class="agenda-top"><span>PART ' + esc(p.code) + '</span><span class="agenda-count"></span></div>' +
              '<div class="agenda-title">' + esc(p.title) + "</div>" +
            "</div>"
          );
        }
        return (
          '<a class="agenda-card' + (isWide ? " wide" : "") + '" href="' + esc(href) + '">' +
            '<div class="agenda-top"><span>PART ' + esc(p.code) + '</span><span class="agenda-count"><i>↗</i></span></div>' +
            '<div class="agenda-title">' + esc(p.title) + "</div>" +
          "</a>"
        );
      })
      .join("");

    var monthNum = (m.issueCode.split(".")[1] || "11");
    return (
      '<section class="screen cover visible" id="cover" data-nav-group="封面" data-nav-code="00" data-nav-title="封面总览">' +
        '<canvas class="halftone-canvas" id="halftoneCanvas" aria-hidden="true"></canvas>' +
        '<div class="wrap">' +
          '<div class="cover-hero reveal">' +
            '<div class="cover-kicker"><span class="kicker-box">ISSUE ' + esc(m.issueCode) + '</span><span>' + esc(m.issueLabel) + " // MONTHLY SEMINAR</span></div>" +
            '<div class="cover-issue">' + esc(monthNum) + "<span>.</span></div>" +
            "<h1>" + esc(m.title) + "</h1>" +
            '<p class="cover-sub">' + esc(m.subtitle) + "</p>" +
            '<p class="cover-meta">' + esc(m.org) + "</p>" +
          "</div>" +
          '<nav class="agenda-grid ' + (coverParts.length === 5 ? "cols-5" : "") + ' reveal d1" aria-label="本期议程">' + agendaHtml + "</nav>" +
        "</div>" +
      "</section>"
    );
  }

  function renderVerdict(text, label) {
    if (!text) return "";
    return (
      '<div class="verdict-strip reveal d1">' +
        '<div class="verdict-rail">' +
          '<span class="verdict-kicker"><i aria-hidden="true"></i>' + esc(label || "核心判断") + "</span>" +
        "</div>" +
        '<p class="verdict-statement">' + renderInline(text) + "</p>" +
      "</div>"
    );
  }

  function renderExecutiveSummary() {
    var ex = data.meta.executiveSummary;
    var ft = data.meta.fundThesis;
    if (!ex && !ft) return "";

    var cardsHtml = ex && ex.items
      ? '<div class="exec-grid reveal d1">' +
          ex.items
            .map(function (it) {
              return (
                '<div class="exec-card">' +
                  '<div class="exec-card-top">' +
                    '<span class="exec-num">' + esc(it.num) + "</span>" +
                    '<span class="exec-tag">' + esc(it.tag) + "</span>" +
                  "</div>" +
                  '<h3 class="exec-verdict">' + esc(it.verdict) + "</h3>" +
                "</div>"
              );
            })
            .join("") +
        "</div>"
      : "";

    var fundThesisHtml = "";
    if (ft && ft.layers) {
      var visibleLayers = ft.layers.filter(isAllowedItem);
      if (visibleLayers.length) {
        var layersHtml = visibleLayers
          .map(function (ly, lyIdx) {
            var listItems = ly.questions || ly.points || [];
            var qHtml = listItems
              .map(function (q) { return "<li>" + esc(q) + "</li>"; })
              .join("");
            var refsHtml = (ly.reportRefs || [])
              .map(function (ref) {
                var refId = typeof ref === "string" ? ref : (ref && ref.id) || "";
                var refLabel = typeof ref === "string" ? (ref.toUpperCase() + " 完整阅读 ↗") : ((ref && ref.label) ? (ref.label + " ↗") : (refId.toUpperCase() + " 完整阅读 ↗"));
                return '<button type="button" class="ft-ref-btn" data-open-report="' + esc(refId) + '">' + esc(refLabel) + "</button>";
              })
              .join("");
            var confTag = ly.confidential || ly.visibility === "internal"
              ? '<span class="conf-badge">内部研讨</span>'
              : "";
            var layerCode = ly.code || ("L" + (lyIdx + 1));
            var layerTitle = ly.title || ly.label || "";
            var layerSummary = ly.summary || ly.statement || "";
            return (
              '<div class="ft-layer">' +
                '<div class="ft-layer-head"><span class="ft-code">' + esc(layerCode) + "</span><h4>" + esc(layerTitle) + "</h4>" + confTag + "</div>" +
                (layerSummary ? '<p class="ft-summary">' + esc(layerSummary) + "</p>" : "") +
                (qHtml ? '<ul class="clean-list ft-qs">' + qHtml + "</ul>" : "") +
                (refsHtml ? '<div class="ft-refs">' + refsHtml + "</div>" : "") +
              "</div>"
            );
          })
          .join("");
        fundThesisHtml =
          '<div class="fund-thesis-wrap reveal d2">' +
            '<div class="card-head"><h3>' + esc(ft.title || "从头部 AI Fund 报告看一级市场在关心什么") + "</h3></div>" +
            '<div class="ft-grid">' + layersHtml + "</div>" +
          "</div>";
      }
    }

    return (
      '<section class="screen" id="' + esc((ex && ex.id) || "exec") + '" data-nav-group="01 本月核心研判" data-nav-code="' + esc((ex && ex.code) || "01") + '" data-nav-title="本月核心研判">' +
        '<div class="wrap">' +
          renderEyebrow((ex && ex.code) || "01", ["本月核心研判"], data.meta.issueCode) +
          '<h2 class="slide-title reveal"><span>' + esc((ex && ex.title) || "本月核心研判") + "</span></h2>" +
          cardsHtml +
          fundThesisHtml +
        "</div>" +
      "</section>"
    );
  }

  function renderPartDivider(part) {
    return (
      '<section class="screen part-divider" id="' + esc(part.id) + '" data-nav-group="' + esc(part.code + " " + part.title) + '" data-nav-code="' + esc(part.code) + '" data-nav-title="' + esc(part.title) + '">' +
        '<div class="wrap">' +
          '<div class="part-head-row">' +
            '<div class="part-code reveal">' + esc(part.code) + "</div>" +
            '<div class="part-title-wrap">' +
              '<h2 class="reveal d1">' + esc(part.title) + "</h2>" +
              '<div class="part-rule reveal d1" aria-hidden="true"></div>' +
            "</div>" +
          "</div>" +
        "</div>" +
      "</section>"
    );
  }

  function renderCollapsible(label, innerHtml) {
    return (
      '<div class="fold-block reveal d2" data-fold="closed">' +
        '<button type="button" class="fold-trigger" aria-expanded="false">' +
          '<span class="fold-icon" aria-hidden="true">+</span>' +
          '<span class="fold-label">' + esc(label) + "</span>" +
          '<span class="fold-state">展开</span>' +
        "</button>" +
        '<div class="fold-panel">' +
          '<div class="fold-inner">' + innerHtml + "</div>" +
        "</div>" +
      "</div>"
    );
  }

  function renderMacroSlide(item) {
    if (!isAllowedItem(item)) return "";
    var chartSvg = item.chartType && charts[item.chartType] ? charts[item.chartType]() : "";
    var origFigsHtml = item.figures && item.figures.length
      ? '<div class="orig-fig-grid">' + item.figures.map(renderFigureCard).join("") + "</div>"
      : "";

    var renderBulletList = function (list) {
      return (
        '<ul class="clean-list syn-list">' +
          (list || [])
            .map(function (b) {
              return '<li><strong class="syn-lead">' + esc(b.lead) + "：</strong>" + renderInline(b.text) + "</li>";
            })
            .join("") +
        "</ul>"
      );
    };

    var blocks = [];
    if (item.sections && item.sections.length) {
      blocks = item.sections;
    } else {
      if (item.facts && item.facts.length) {
        blocks.push({ title: item.factsTitle || "增量宏观信号", tone: "default", bullets: item.facts });
      }
      if (item.impacts && item.impacts.length) {
        blocks.push({ title: item.impactTitle || "对 AI 产业的影响", tone: "accent", bullets: item.impacts });
      }
    }

    var stackHtml = blocks
      .map(function (sec) {
        var cls = sec.tone === "accent" ? "macro-block accent" : "macro-block";
        return (
          '<div class="' + cls + '">' +
            "<h4>" + esc(sec.title) + "</h4>" +
            renderBulletList(sec.bullets) +
          "</div>"
        );
      })
      .join("");

    var detailHtml =
      '<div class="card macro-stack">' +
        stackHtml +
        renderSources(item.sources, "事实来源", "fact") +
      "</div>";

    var visualHtml = origFigsHtml
      ? '<div class="chart-card reveal d2">' + origFigsHtml + "</div>"
      : (chartSvg
          ? '<div class="chart-card reveal d2"><div class="chart-box">' + chartSvg + '</div><p class="chart-caption">' + esc(item.chartCaption) + "</p></div>"
          : "");

    var eyebrowTags = item.tags && item.tags.length ? item.tags : ["宏观环境"];

    return (
      '<section class="screen" id="' + esc(item.id) + '" data-nav-group="C 投融资水温与宏观环境" data-nav-code="' + esc(item.code) + '" data-nav-title="' + esc(item.title) + '">' +
        '<div class="wrap">' +
          renderEyebrow(item.code, eyebrowTags, "") +
          '<h2 class="slide-title reveal"><span>' + esc(item.title) + "</span></h2>" +
          renderVerdict(item.verdict, "核心判断") +
          visualHtml +
          renderCollapsible("宏观与政策脉络展开", detailHtml) +
        "</div>" +
      "</section>"
    );
  }

  function renderNewsSlide(item) {
    if (!isAllowedItem(item)) return "";

    var visualHtml = "";
    if (item.figures && item.figures.length) {
      visualHtml = '<div class="chart-card reveal d2"><div class="orig-fig-grid">' + item.figures.map(renderFigureCard).join("") + "</div></div>";
    } else if (item.chartType && charts[item.chartType]) {
      visualHtml = '<div class="chart-card reveal d2"><div class="chart-box">' + charts[item.chartType]() + "</div></div>";
    } else if (item.visualSummary) {
      visualHtml = renderNewsVisualSummary(item.visualSummary);
    }

    var tlHtml = (item.timeline || [])
      .map(function (t) {
        return (
          '<div class="tl-item ' + (t.hot ? "hot" : "") + '">' +
            "<time>" + esc(t.time) + "</time>" +
            "<div>" + renderInline(t.text) + "</div>" +
          "</div>"
        );
      })
      .join("");

    var visibleCmts = (item.commentaries || []).filter(isAllowedItem);
    var hasDeepCmts = visibleCmts.length > 0;
    var hasLegacyViews = Boolean(item.views && (item.views.bull || item.views.bear));
    var cmtBoardHtml = hasDeepCmts ? renderCommentaries(visibleCmts, "news-" + item.id, "外部观点与讨论") : "";
    var debateHtml = item.debateChain ? renderDebateChain(item.debateChain) : "";

    var timelineCardHtml =
      '<div class="card" style="display:flex;flex-direction:column">' +
        '<div class="card-head"><h3>事实与时间线</h3></div>' +
        '<div class="timeline">' + tlHtml + "</div>" +
        renderSources(item.factSources, "事实来源", "fact") +
      "</div>";

    var rightColHtml = "";
    var extraDebateHtml = "";
    if (hasLegacyViews && !hasDeepCmts) {
      rightColHtml =
        '<div class="card" style="display:flex;flex-direction:column">' +
          '<div class="card-head"><h3>乐观与谨慎观点</h3></div>' +
          '<div class="view-stack">' +
            (item.views.bull ? '<div class="view-card bull"><span class="view-badge">乐观观点</span><div>' + esc(item.views.bull) + "</div></div>" : "") +
            (item.views.bear ? '<div class="view-card bear"><span class="view-badge">谨慎观点</span><div>' + esc(item.views.bear) + "</div></div>" : "") +
          "</div>" +
          renderSources(item.viewSources, "观点来源", "comment") +
        "</div>";
      extraDebateHtml = debateHtml;
    } else if (debateHtml) {
      rightColHtml = debateHtml;
    }

    var bodyGridHtml = rightColHtml
      ? '<div class="news-body-grid">' + timelineCardHtml + rightColHtml + "</div>"
      : timelineCardHtml;

    var detailHtml =
      (item.background
        ? '<div class="news-bg-strip"><span class="news-bg-label">背景</span><p>' + renderInline(item.background) + "</p></div>"
        : "") +
      bodyGridHtml +
      extraDebateHtml +
      cmtBoardHtml;

    var foldLabel = "事件脉络与各方观点";

    return (
      '<section class="screen" id="' + esc(item.id) + '" data-nav-group="A 本月重点新闻" data-nav-code="' + esc(item.code) + '" data-nav-title="' + esc(item.title) + '">' +
        '<div class="wrap">' +
          renderEyebrow(item.code, item.tags, item.firstDate || "") +
          '<h2 class="slide-title reveal"><span>' + esc(item.title) + "</span></h2>" +
          renderVerdict(item.why, "核心判断") +
          visualHtml +
          renderCollapsible(foldLabel, detailHtml) +
        "</div>" +
      "</section>"
    );
  }

  /* Registry of Part B full reports for the Full Report Reader modal */
  var reportsById = {};

  function hasFullReportContent(item) {
    return Boolean(
      (item.sections && item.sections.length) ||
      (item.figures && item.figures.length) ||
      (item.episodes && item.episodes.length) ||
      (item.postCommentaries && item.postCommentaries.filter(isAllowedItem).length)
    );
  }

  function renderTrendClusterBar(trendsList) {
    var clusters = [];
    trendsList.forEach(function (t) {
      var c = t.cluster || t.topicCluster;
      if (c && clusters.indexOf(c) === -1) clusters.push(c);
    });
    if (clusters.length < 2) return "";
    var btns = ['<button type="button" class="filter-btn active" data-trend-cluster="all">全部主题 (' + trendsList.length + ")</button>"]
      .concat(
        clusters.map(function (c) {
          return '<button type="button" class="filter-btn" data-trend-cluster="' + esc(c) + '">' + esc(c) + "</button>";
        })
      )
      .join("");
    return '<div class="trend-cluster-strip"><div class="wrap"><div class="filter-bar" role="group" aria-label="按主题筛选机构报告">' + btns + "</div></div></div>";
  }

  function renderTrendSlide(item) {
    if (!isAllowedItem(item)) return "";
    reportsById[item.id] = item;

    var cluster = item.cluster || item.topicCluster || "";
    var isConfidential = item.confidential === true || item.visibility === "internal";
    var hasFull = hasFullReportContent(item);
    var figCount = (item.figures || []).length;
    var postCmts = (item.postCommentaries || []).filter(isAllowedItem);

    // Visual-first rule: if original figures[] are provided, render original images as first-class citizens!
    // Never replace original figures with redrawn SVG. Fall back to chartType SVG only for legacy items without figures[].
    var visualHtml = "";
    if (figCount > 0) {
      if (item.previewLayout === "b4-combo" && figCount >= 5) {
        var f0 = renderFigureCard(item.figures[0], 0, false);
        var f1 = renderFigureCard(item.figures[1], 1, false);
        var f2 = renderFigureCard(item.figures[2], 2, false);
        var f3 = renderFigureCard(item.figures[3], 3, false);
        var f4 = renderFigureCard(item.figures[4], 4, false);
        visualHtml =
          '<div class="chart-card reveal d2">' +
            '<div class="b4-trio">' +
              '<div class="b4-trio-left">' + f0 + "</div>" +
              '<div class="b4-trio-right">' + f1 + f2 + "</div>" +
            "</div>" +
            '<div class="b4-seq-divider"><span>Sequoia Capital · Services: The New Software</span></div>' +
            '<div class="orig-fig-grid b4-seq-row">' + f3 + f4 + "</div>" +
          "</div>";
      } else {
        var previewIndices = item.previewFigureIndices && item.previewFigureIndices.length
          ? item.previewFigureIndices
          : [0, 1].filter(function (i) { return i < figCount; });
        var previewFigs = previewIndices
          .map(function (i) { return item.figures[i] ? { fig: item.figures[i], idx: i } : null; })
          .filter(Boolean);
        visualHtml =
          '<div class="chart-card reveal d2">' +
            '<div class="orig-fig-grid ' + (previewFigs.length === 1 ? "single" : "") + '">' +
              previewFigs.map(function (w) { return renderFigureCard(w.fig, w.idx, false); }).join("") +
            "</div>" +
          "</div>";
      }
    } else if (item.contentType === "podcast-index" && item.episodes && item.episodes.length) {
      visualHtml = '<div class="reveal d2">' + renderPodcastIndex(item.episodes, item.code) + "</div>";
    } else if (item.contentType === "memo") {
      // No-image longform memo — clean typography or structured summary cards, never fake a chart
      visualHtml = item.visualSummary ? renderNewsVisualSummary(item.visualSummary) : "";
    } else if (item.chartType && charts[item.chartType]) {
      visualHtml =
        '<div class="chart-card reveal d2">' +
          '<div class="chart-box">' + charts[item.chartType]() + "</div>" +
          (item.chartCaption ? '<p class="chart-caption">' + esc(item.chartCaption) + "</p>" : "") +
        "</div>";
    }

    var chinaList = item.chinaContext || [];
    var chinaHtml = chinaList
      .map(function (c) {
        var bodyHtml = c.points && c.points.length
          ? '<ul class="china-bullets">' +
              c.points.map(function (pt) { return "<li>" + renderInline(pt) + "</li>"; }).join("") +
            "</ul>"
          : (c.text ? "<p>" + renderInline(c.text) + "</p>" : "");
        return '<div class="china-item"><b>' + esc(c.label) + "</b>" + bodyHtml + "</div>";
      })
      .join("");
    var chinaGridCls = "china-strip" + (chinaList.length ? " cnt-" + Math.min(chinaList.length, 4) : "");

    var readerBtnHtml = "";
    if (hasFull && item.contentType !== "podcast-index") {
      readerBtnHtml =
        '<div class="reader-cta-bar reveal d2">' +
          '<button type="button" class="reader-open-btn primary" data-open-report="' + esc(item.id) + '">' +
            '<span>⤢ 阅读完整编译</span>' +
          "</button>" +
          (item.publishDate ? '<span class="reader-pub-date">' + esc(item.publishDate) + "</span>" : "") +
        "</div>";
    }

    var detailParts = [];
    if (chinaHtml) {
      detailParts.push(
        '<div class="card">' +
          '<div class="card-head"><h3>' + esc(item.chinaContextTitle || "对国内相关领域的启示") + "</h3></div>" +
          '<div class="' + chinaGridCls + '">' + chinaHtml + "</div>" +
          renderSources(item.sources, "事实来源", "fact") +
        "</div>"
      );
    } else if (item.sources && item.sources.length) {
      detailParts.push(renderSources(item.sources, "事实来源", "fact"));
    }
    if (postCmts.length) {
      detailParts.push(renderCommentaries(postCmts, "trend-" + item.id, "外部观点与讨论"));
    }

    var tags = [item.org].concat(cluster ? [cluster] : []);
    var confBadgeHtml = isConfidential ? ' <span class="conf-badge">内部研讨 · 请勿外传</span>' : "";
    var foldLabel = chinaHtml ? "对国内相关领域的启示" : "外部观点与讨论";

    return (
      '<section class="screen trend-screen" id="' + esc(item.id) + '" data-trend-cluster="' + esc(cluster) + '" data-nav-group="B 机构观点" data-nav-code="' + esc(item.code) + '" data-nav-title="' + esc(item.title) + '">' +
        '<div class="wrap">' +
          renderEyebrow(item.code, tags, item.reportTitle || "") +
          '<h2 class="slide-title reveal"><span>' + esc(item.title) + "</span>" + confBadgeHtml + "</h2>" +
          renderVerdict(item.quote, "核心判断") +
          readerBtnHtml +
          visualHtml +
          (detailParts.length ? renderCollapsible(foldLabel, detailParts.join("")) : "") +
        "</div>" +
      "</section>"
    );
  }

  function renderFundingOverview() {
    if (!data.funding || !data.funding.overview) return "";
    var ov = data.funding.overview;
    var mNum = (data.meta && data.meta.issueCode && data.meta.issueCode.split(".")[1]) || "11";

    var synHtml = (ov.synthesis || [])
      .map(function (s) {
        var bodyHtml =
          s.bullets && s.bullets.length
            ? '<ul class="clean-list syn-list">' +
                s.bullets
                  .map(function (b) {
                    return '<li><strong class="syn-lead">' + esc(b.lead) + "：</strong>" + renderInline(b.text) + "</li>";
                  })
                  .join("") +
              "</ul>"
            : '<p class="syn-text">' + renderInline(s.text) + "</p>";
        return '<div class="card soft"><div class="card-head"><h3>' + esc(s.title) + "</h3></div>" + bodyHtml + "</div>";
      })
      .join("");

    // Optional Cmt Q1 (总体水温环比变化) & Q3 (中美资本风向对照) structured blocks
    var waterTempHtml = "";
    if (ov.waterTemp && ov.waterTemp.length) {
      waterTempHtml =
        '<div class="card reveal d1">' +
          '<div class="card-head"><h3>本月各赛道水温与环比变化</h3></div>' +
          '<div class="water-grid">' +
            ov.waterTemp
              .map(function (w) {
                var toneCls = w.tone ? " tone-" + esc(w.tone) : "";
                return '<div class="water-item' + toneCls + '"><div class="water-top"><b>' + esc(w.sector) + '</b><span class="water-delta">' + esc(w.delta || "") + "</span></div><p>" + renderInline(w.note) + "</p></div>";
              })
              .join("") +
          "</div>" +
        "</div>";
    }

    var marketWindHtml = "";
    if (ov.marketWind && (ov.marketWind.us || ov.marketWind.china)) {
      var renderWindBody = function (val) {
        if (Array.isArray(val)) {
          return '<ul class="clean-list syn-list">' + val.map(function (pt) { return "<li>" + renderInline(pt) + "</li>"; }).join("") + "</ul>";
        }
        return '<p class="syn-text">' + renderInline(val) + "</p>";
      };
      marketWindHtml =
        '<div class="two-col">' +
          (ov.marketWind.us ? '<div class="card"><div class="card-head"><h3>美国资本风向</h3></div>' + renderWindBody(ov.marketWind.us) + "</div>" : "") +
          (ov.marketWind.china ? '<div class="card blue-wash"><div class="card-head"><h3>中国资本风向与中美对照</h3></div>' + renderWindBody(ov.marketWind.china) + "</div>" : "") +
        "</div>";
    }

    var ribbonFn = (ov.ribbonChartType && charts[ov.ribbonChartType]) || charts.c1SummaryRibbon;
    var ribbonSvg = ribbonFn ? ribbonFn() : "";
    var usMax = Math.max.apply(null, ov.sectorChart.map(function (it) { return it.value || 1; }));
    var cnMax = Math.max.apply(null, ov.cnMixChart.map(function (it) { return it.amount || 1; }));
    var usChart = charts.fundingBars ? charts.fundingBars(ov.sectorChart, usMax, true) : "";
    var cnChart = charts.fundingBars ? charts.fundingBars(ov.cnMixChart, cnMax, false) : "";

    var detailHtml =
      marketWindHtml +
      '<div class="two-col">' + synHtml + "</div>" +
      renderSources(ov.sources, "事实来源", "fact");

    return (
      '<section class="screen" id="' + esc(ov.id) + '" data-nav-group="C 投融资水温与宏观环境" data-nav-code="' + esc(ov.code) + '" data-nav-title="' + esc(ov.navTitle || (mNum + " 月投融资总览")) + '">' +
        '<div class="wrap">' +
          renderEyebrow(ov.code, ["投融资水温总览"], ov.period || "2026-11-01 至 11-27") +
          '<h2 class="slide-title reveal"><span>' + esc(ov.title) + "</span></h2>" +
          renderVerdict(ov.verdict, "核心判断") +
          waterTempHtml +
          '<div class="chart-card reveal d1" style="padding:12px 16px"><div class="chart-box">' + ribbonSvg + "</div></div>" +
          '<div class="two-col reveal d2">' +
            '<div class="card"><div class="card-head"><h3>' + esc(ov.usChartTitle || ("海外 " + mNum + " 月大额股权与 IPO 分布")) + '</h3></div><div class="chart-box">' + usChart + "</div></div>" +
            '<div class="card"><div class="card-head"><h3>' + esc(ov.cnChartTitle || ("中国 " + mNum + " 月硬科技与 AI4S 分布")) + '</h3></div><div class="chart-box">' + cnChart + "</div></div>" +
          "</div>" +
          renderCollapsible("四维趋势拆解", detailHtml) +
        "</div>" +
      "</section>"
    );
  }

  var dealsProfileRegistry = {};

  function renderDealsTableSlide(regionKey, regionLabel, hasValuation) {
    if (!data.funding || !data.funding[regionKey] || !data.funding[regionKey].deals || !data.funding[regionKey].deals.length) return "";
    var section = data.funding[regionKey];
    var mNum = (data.meta && data.meta.issueCode && data.meta.issueCode.split(".")[1]) || "11";
    var sectors = ["全部"];
    section.deals.forEach(function (d) {
      if (sectors.indexOf(d.sector) === -1) sectors.push(d.sector);
    });

    var filtersHtml = sectors
      .map(function (sec, idx) {
        return '<button class="filter-btn ' + (idx === 0 ? "active" : "") + '" data-region="' + regionKey + '" data-sector="' + esc(sec) + '">' + esc(sec) + "</button>";
      })
      .join("");

    var rowsHtml = section.deals
      .map(function (d, dIdx) {
        var dealKey = regionKey + "-" + dIdx;
        var hasProfile = Boolean(d.profile);
        if (hasProfile) dealsProfileRegistry[dealKey] = d;
        var companyCellHtml = hasProfile
          ? '<button type="button" class="deal-profile-btn" data-open-deal="' + esc(dealKey) + '">' + esc(d.company) + ' <span>详情 ↗</span></button>'
          : esc(d.company) + (isPreviewMode ? ' <span class="preview-mini-slot">背景待补</span>' : "");

        return (
          '<tr data-sector="' + esc(d.sector) + '">' +
            '<td class="mono col-date" data-label="日期">' + esc(d.date) + "</td>" +
            '<td class="co-name col-company" data-label="公司">' + companyCellHtml + "</td>" +
            '<td class="col-sector" data-label="赛道"><span class="sector-chip">' + esc(d.sector) + "</span></td>" +
            '<td class="col-round" data-label="轮次">' + esc(d.round) + "</td>" +
            '<td class="mono col-amount" data-label="金额">' + esc(d.amount) + "</td>" +
            (hasValuation ? '<td class="mono col-valuation" data-label="估值">' + esc(d.valuation || "—") + "</td>" : "") +
            '<td class="col-investors" data-label="投资方">' + esc(d.investors) + "</td>" +
            '<td class="col-source" data-label="信源"><a class="tier-tag ' + esc(d.tierCode) + '" href="' + esc(d.sourceUrl) + '" target="_blank" rel="noopener noreferrer">' + esc(d.sourceLabel) + " ↗</a></td>" +
          "</tr>"
        );
      })
      .join("");

    return (
      '<section class="screen" id="' + esc(section.id) + '" data-nav-group="C 投融资水温与宏观环境" data-nav-code="' + esc(section.code) + '" data-nav-title="' + esc(regionLabel) + " " + esc(mNum) + ' 月重点交易">' +
        '<div class="wrap">' +
          renderEyebrow(section.code, [regionLabel], section.period) +
          '<h2 class="slide-title reveal"><span>' + esc(section.title) + "</span></h2>" +
          renderVerdict(section.verdict, "核心判断") +
          '<div class="filter-bar reveal d1" role="group" aria-label="按赛道筛选">' + filtersHtml + "</div>" +
          '<div class="table-card reveal d2">' +
            '<table class="data-table" id="table-' + regionKey + '">' +
              "<thead><tr><th>日期</th><th>公司</th><th>赛道</th><th>轮次</th><th>金额</th>" +
              (hasValuation ? "<th>估值</th>" : "") +
              "<th>领投 / 主要投资方</th><th>一手信源</th></tr></thead>" +
              "<tbody>" + rowsHtml + "</tbody>" +
            "</table>" +
          "</div>" +
          (section.footnote ? '<div class="footnote-bar reveal d3">' + esc(section.footnote) + "</div>" : "") +
        "</div>" +
      "</section>"
    );
  }

  function renderPanoramaMap() {
    var pm = data.maps && data.maps.panorama;
    if (!pm) return "";

    var renderChip = function (co) {
      var isHot = Boolean(co.hot || co.isNewThisMonth);
      var isCn = Boolean(co.cn || co.region === "china");
      var cls = "pano-chip" + (isHot ? " hot" : "") + (isCn ? " cn" : "");
      var attrs = ' data-hot="' + (isHot ? "1" : "0") + '" data-cn="' + (isCn ? "1" : "0") + '"';
      var inner = '<span class="pano-co">' + esc(co.name) + "</span>" + (co.note ? '<span class="pano-note">' + esc(co.note) + "</span>" : "");
      if (co.url) {
        return '<a class="' + cls + '"' + attrs + ' href="' + esc(co.url) + '" target="_blank" rel="noopener noreferrer">' + inner + "</a>";
      }
      return '<span class="' + cls + '"' + attrs + ">" + inner + "</span>";
    };

    var coreHtml = (pm.coreLayers || [])
      .map(function (layer) {
        var subsHtml = (layer.subsectors || [])
          .map(function (sub) {
            return (
              '<div class="pano-sub">' +
                '<div class="pano-sub-head"><b>' + esc(sub.name) + "</b>" + (sub.desc ? "<span>" + esc(sub.desc) + "</span>" : "") + "</div>" +
                '<div class="pano-chips">' + (sub.companies || []).map(renderChip).join("") + "</div>" +
              "</div>"
            );
          })
          .join("");
        return (
          '<div class="pano-layer">' +
            '<div class="pano-layer-head"><span class="pano-num">' + esc(layer.num) + "</span><h4>" + esc(layer.name) + '</h4><span class="pano-tag">' + esc(layer.tag || "") + "</span></div>" +
            '<div class="pano-subs">' + subsHtml + "</div>" +
          "</div>"
        );
      })
      .join("");

    var indHtml = (pm.industries || [])
      .map(function (ind) {
        var subsHtml = (ind.subsectors || [])
          .map(function (sub) {
            return (
              '<div class="pano-ind-sub">' +
                '<div class="pano-ind-sub-label">' + esc(sub.name) + "</div>" +
                '<div class="pano-chips">' + (sub.companies || []).map(renderChip).join("") + "</div>" +
              "</div>"
            );
          })
          .join("");
        return (
          '<div class="pano-ind-card">' +
            '<div class="pano-ind-head"><h4>' + esc(ind.name) + "</h4>" + (ind.tag ? "<span>" + esc(ind.tag) + "</span>" : "") + "</div>" +
            subsHtml +
          "</div>"
        );
      })
      .join("");

    var ruleBarHtml = pm.inclusionRule
      ? '<div class="inclusion-bar reveal d1"><span class="inclusion-label">收录口径</span><p>' + renderInline(pm.inclusionRule) + "</p></div>"
      : "";

    return (
      '<section class="screen" id="' + esc(pm.id) + '" data-nav-group="D 产业图谱" data-nav-code="' + esc(pm.code) + '" data-nav-title="AI 产业全景图谱">' +
        '<div class="wrap">' +
          '<div class="lens-bar reveal">' +
            renderEyebrow(pm.code, ["AI 产业全景 MAPPING", "AI 本身 × AI＋实体产业"], "") +
            '<div class="lens-pills" id="panoramaLens" role="group" aria-label="全景图谱筛选">' +
              '<button type="button" class="lens-btn active" data-plens="all">全览视图</button>' +
              '<button type="button" class="lens-btn" data-plens="hot">11 月新动态</button>' +
              '<button type="button" class="lens-btn" data-plens="cn">中国玩家</button>' +
            "</div>" +
          "</div>" +
          '<h2 class="slide-title reveal"><span>' + esc(pm.title) + "</span></h2>" +
          renderVerdict(pm.verdict, "核心判断") +
          ruleBarHtml +
          '<div class="pano-board reveal d2" id="panoramaBoard">' +
            '<div class="pano-band">' +
              '<div class="pano-band-head"><span class="pano-glyph">AI</span><h3>AI 产业本身</h3><small>算力底座 → 模型与研发基座 → 水平与垂直应用</small></div>' +
              '<div class="pano-core-grid">' + coreHtml + "</div>" +
            "</div>" +
            '<div class="pano-band plus">' +
              '<div class="pano-band-head"><span class="pano-glyph teal">＋</span><h3>AI＋实体产业</h3><small>重点实体板块商业落地与当月资本映射</small></div>' +
              '<div class="pano-ind-grid">' + indHtml + "</div>" +
            "</div>" +
          "</div>" +
          '<div class="eyebrow reveal d2" style="justify-content:space-between;margin-top:10px">' +
            '<div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap"><span class="pano-chip hot" style="pointer-events:none"><span class="pano-co">蓝底</span></span><span>11 月新上市 / 新融资 / 重大动态</span><span class="pano-chip" style="pointer-events:none"><span class="pano-co">白底</span></span><span>细分赛道代表标杆</span></div>' +
            renderSources(pm.sources, "事实来源", "fact") +
          "</div>" +
        "</div>" +
      "</section>"
    );
  }

  function renderEmbodiedMap() {
    if (!data.maps || !data.maps.embodied) return "";
    var em = data.maps.embodied;
    var heads =
      '<div class="matrix-hd">阶段</div>' +
      em.phases
        .map(function (p) {
          return '<div class="matrix-hd">' + esc(p.period) + "<em>" + esc(p.label) + "</em></div>";
        })
        .join("");

    var body = em.regions
      .map(function (reg, rIdx) {
        var lastClass = rIdx === em.regions.length - 1 ? " last-row" : "";
        var labelCell = '<div class="matrix-region ' + (reg.accent ? "us" : "") + lastClass + '">' + esc(reg.name) + "</div>";
        var cells = reg.cells
          .map(function (c) {
            var chips = c.companies
              .map(function (co) {
                return '<span class="co-chip ' + (co.hot ? "hot" : "") + '">' + esc(co.name) + "</span>";
              })
              .join("");
            return (
              '<div class="matrix-cell' + lastClass + '">' +
                "<b>" + esc(c.heading) + "</b>" +
                "<div>" + esc(c.text) + "</div>" +
                '<div class="chip-group">' + chips + "</div>" +
              "</div>"
            );
          })
          .join("");
        return labelCell + cells;
      })
      .join("");

    var ruleBarHtml = em.inclusionRule
      ? '<div class="inclusion-bar reveal d1"><span class="inclusion-label">收录口径</span><p>' + esc(em.inclusionRule) + "</p></div>"
      : "";

    return (
      '<section class="screen" id="' + esc(em.id) + '" data-nav-group="D 产业图谱" data-nav-code="' + esc(em.code) + '" data-nav-title="具身智能演进图谱">' +
        '<div class="wrap">' +
          renderEyebrow(em.code, ["具身智能图谱", "阶段 × 中美对照"], "") +
          '<h2 class="slide-title reveal"><span>' + esc(em.title) + "</span></h2>" +
          renderVerdict(em.verdict, "核心判断") +
          ruleBarHtml +
          '<div class="matrix-wrap reveal d1"><div class="matrix-grid">' + heads + body + "</div></div>" +
          '<div class="eyebrow reveal d2" style="justify-content:space-between">' +
            '<div style="display:flex;gap:10px;align-items:center"><span class="co-chip hot">蓝底</span><span>本月动态</span><span class="co-chip">灰底</span><span>阶段代表</span></div>' +
            renderSources(em.sources, "事实来源", "fact") +
          "</div>" +
        "</div>" +
      "</section>"
    );
  }

  function renderEmbodiedCases() {
    if (!data.maps || !data.maps.embodiedCases) return "";
    var ec = data.maps.embodiedCases;
    var cards = ec.cases
      .map(function (c) {
        var rows = c.rows
          .map(function (r) {
            return "<tr><td>" + esc(r[0]) + "</td><td>" + renderInline(r[1]) + "</td></tr>";
          })
          .join("");
        return (
          '<div class="card" style="display:flex;flex-direction:column">' +
            '<div class="card-head"><h3>' + esc(c.name) + "</h3><small>" + esc(c.highlight) + "</small></div>" +
            '<div style="margin:-4px 0 10px;font:600 12px/1.3 var(--font-mono);color:var(--blue)">' + esc(c.region) + "</div>" +
            '<table class="case-table"><tbody>' + rows + "</tbody></table>" +
            renderSources(c.sources) +
          "</div>"
        );
      })
      .join("");

    return (
      '<section class="screen" id="' + esc(ec.id) + '" data-nav-group="D 产业图谱" data-nav-code="' + esc(ec.code) + '" data-nav-title="具身案例：Genesis vs 星尘">' +
        '<div class="wrap">' +
          renderEyebrow(ec.code, ["标杆案例对照", "美国 vs 中国"], "") +
          '<h2 class="slide-title reveal"><span>' + esc(ec.title) + "</span></h2>" +
          renderVerdict(ec.verdict, "核心判断") +
          '<div class="two-col reveal d1">' + cards + "</div>" +
        "</div>" +
      "</section>"
    );
  }

  function renderComputeMap() {
    if (!data.maps || !data.maps.compute) return "";
    var cm = data.maps.compute;
    var logosLib = window.BRAND_LOGOS || { render: function (k) { return '<span class="logo-badge text-only">' + esc(k) + "</span>"; } };
    var firstNode = cm.stages[0].nodes[0];
    var nodeIdx = 0;

    var rowsHtml = cm.stages
      .map(function (st) {
        var colsClass = "cols-" + (st.cols || st.nodes.length);
        var nodesHtml = st.nodes
          .map(function (nd) {
            var isFirst = nodeIdx === 0;
            var currentIdx = nodeIdx++;
            var logoItems = (nd.logos || [])
              .map(function (logoKey) { return logosLib.render(logoKey); })
              .join("");
            var lenses = nd.lenses || [];
            return (
              '<button type="button" class="compute-node-btn ' + (isFirst ? "active" : "") + '" data-node-idx="' + currentIdx + '" data-lenses="' + lenses.join(",") + '" data-stage="' + esc(st.code) + " · " + esc(st.name) + '" data-title="' + esc(nd.title) + '" data-detail="' + esc(nd.detail) + '">' +
                '<div class="cn-top"><span class="cn-title">' + esc(nd.title) + '</span><span class="cn-tag">' + esc(nd.tag) + "</span></div>" +
                '<div class="cn-sub">' + esc(nd.sub) + "</div>" +
                '<div class="logo-wall">' + logoItems + "</div>" +
              "</button>"
            );
          })
          .join("");

        return (
          '<div class="mapping-row">' +
            '<div class="mapping-rail ' + esc(st.accent) + '">' +
              '<span class="rail-code">' + esc(st.code) + "</span>" +
              "<h4>" + esc(st.name) + "</h4>" +
            "</div>" +
            '<div class="mapping-cells ' + colsClass + '">' + nodesHtml + "</div>" +
          "</div>"
        );
      })
      .join("");

    var migHtml = cm.migration
      .map(function (m) {
        return '<div class="migration-card"><b>' + esc(m.step) + "</b><p>" + esc(m.text) + "</p></div>";
      })
      .join("");

    var ruleBarHtml = cm.inclusionRule
      ? '<div class="inclusion-bar reveal d1"><span class="inclusion-label">收录口径</span><p>' + esc(cm.inclusionRule) + "</p></div>"
      : "";

    return (
      '<section class="screen" id="' + esc(cm.id) + '" data-nav-group="D 产业图谱" data-nav-code="' + esc(cm.code) + '" data-nav-title="AI 算力全产业链图谱">' +
        '<div class="wrap">' +
          '<div class="lens-bar reveal">' +
            renderEyebrow(cm.code, ["算力全产业链 MAPPING", "点击环节拆解"], "") +
            '<div class="lens-pills" id="computeLens" role="group" aria-label="图谱分析视角">' +
              '<button type="button" class="lens-btn active" data-lens="all">全览视图</button>' +
              '<button type="button" class="lens-btn" data-lens="profit">高利润池</button>' +
              '<button type="button" class="lens-btn" data-lens="bottleneck">当前瓶颈</button>' +
              '<button type="button" class="lens-btn" data-lens="china">中国生态</button>' +
            "</div>" +
          "</div>" +
          '<h2 class="slide-title reveal"><span>' + esc(cm.title) + "</span></h2>" +
          renderVerdict(cm.thesis, "核心判断") +
          ruleBarHtml +
          '<div class="mapping-board reveal d2" id="computeStages">' + rowsHtml + "</div>" +
          '<div class="compute-inspector reveal d2" id="computeInspector">' +
            '<div class="inspector-left">' +
              '<div class="inspector-kicker" id="inspectorKicker">' + esc(cm.stages[0].code) + " · " + esc(cm.stages[0].name) + " / " + esc(firstNode.title) + "</div>" +
              '<p class="inspector-text" id="inspectorText">' + esc(firstNode.detail) + "</p>" +
            "</div>" +
            '<div style="font:600 11.5px/1.5 var(--font-mono);color:#93C5FD;max-width:300px">现金流方向：<br><span style="color:#FFFFFF">' + esc(cm.cashflow) + "</span></div>" +
          "</div>" +
          '<div class="migration-grid reveal d3">' + migHtml + "</div>" +
          renderSources(cm.sources, "事实来源", "fact") +
        "</div>" +
      "</section>"
    );
  }

  var chainMapNodeRegistry = {};

  function renderInspectorDetailHtml(nd) {
    if (!nd) return "";
    if (nd.detailItems && nd.detailItems.length) {
      var hasTier = nd.detailItems.some(function (it) { return !!it.tier; });
      var rows = nd.detailItems
        .map(function (it) {
          var tierDot = hasTier
            ? '<i class="tier-dot tier-' + esc(it.tier || "neutral") + '"></i>'
            : "";
          var metaHtml = it.meta ? '<span class="inspector-meta">' + esc(it.meta) + "</span>" : "";
          return (
            '<li class="inspector-row">' +
              '<span class="inspector-lead">' + tierDot + "<span>" + esc(it.label) + "</span></span>" +
              '<span class="inspector-item-text">' + metaHtml + renderInline(it.text) + "</span>" +
            "</li>"
          );
        })
        .join("");
      var footHtml = nd.bizModel
        ? '<div class="inspector-foot' + (hasTier ? " has-tier" : "") + '"><span class="inspector-foot-tag">商业模式</span><span class="inspector-item-text">' + renderInline(nd.bizModel) + "</span></div>"
        : "";
      return '<ul class="inspector-list' + (hasTier ? " has-tier" : "") + '">' + rows + "</ul>" + footHtml;
    }
    return '<p class="inspector-text">' + renderInline(nd.detail || "") + "</p>";
  }

  function renderMapSpotlights(spotlights) {
    if (!spotlights || !spotlights.length) return "";
    var cards = spotlights
      .map(function (sp) {
        var bodyHtml = "";
        if (sp.type === "compare" && sp.rows && sp.rows.length) {
          var thead = (sp.columns || []).map(function (c) { return "<th>" + esc(c) + "</th>"; }).join("");
          var tbody = sp.rows
            .map(function (r) {
              return (
                "<tr>" +
                  '<td class="spot-dim">' + esc(r[0]) + "</td>" +
                  "<td>" + renderInline(r[1]) + "</td>" +
                  "<td>" + renderInline(r[2]) + "</td>" +
                "</tr>"
              );
            })
            .join("");
          bodyHtml = '<div class="spot-table-wrap"><table class="spot-table"><thead><tr>' + thead + "</tr></thead><tbody>" + tbody + "</tbody></table></div>";
        } else if (sp.type === "flow" && sp.steps && sp.steps.length) {
          bodyHtml =
            '<div class="spot-flow">' +
              sp.steps
                .map(function (st) {
                  return (
                    '<div class="spot-step">' +
                      '<div class="spot-step-head"><span class="spot-step-num">' + esc(st.num) + "</span><strong>" + esc(st.title) + "</strong></div>" +
                      "<p>" + renderInline(st.desc) + "</p>" +
                    "</div>"
                  );
                })
                .join("") +
            "</div>";
        } else if (sp.type === "cases" && sp.items && sp.items.length) {
          bodyHtml =
            '<div class="spot-cases">' +
              sp.items
                .map(function (it) {
                  return (
                    '<div class="spot-case">' +
                      '<div class="spot-case-head"><strong>' + esc(it.name) + '</strong><span class="spot-case-meta">' + esc(it.meta) + "</span></div>" +
                      '<p class="spot-case-desc">' + renderInline(it.desc) + "</p>" +
                    "</div>"
                  );
                })
                .join("") +
            "</div>";
        }

        var takeawaysHtml = (sp.takeaways || [])
          .map(function (tk) {
            return (
              '<div class="spot-takeaway">' +
                '<span class="spot-takeaway-label">' + esc(tk.label) + "</span>" +
                '<span class="spot-takeaway-text">' + renderInline(tk.text) + "</span>" +
              "</div>"
            );
          })
          .join("");

        var spanClass = sp.type === "compare" ? " is-wide" : "";
        return (
          '<article class="spot-card' + spanClass + '">' +
            '<div class="spot-head">' +
              '<span class="spot-kicker">' + esc(sp.kicker) + "</span>" +
              "<h3>" + esc(sp.title) + "</h3>" +
            "</div>" +
            bodyHtml +
            (takeawaysHtml ? '<div class="spot-takeaways">' + takeawaysHtml + "</div>" : "") +
          "</article>"
        );
      })
      .join("");
    return '<div class="spot-grid reveal d3">' + cards + "</div>";
  }

  function renderTwoPillarSlide(cm, mapKey) {
    var regKey = mapKey || cm.id || "twoPillar";
    chainMapNodeRegistry[regKey] = [];
    var firstPillar = cm.pillars[0];
    var firstNode = firstPillar.nodes[0];
    var nodeIdx = 0;
    var logosLib = window.BRAND_LOGOS || { renderMark: function () { return ""; } };
    var profilesMap = data.companyProfiles || null;

    var pillarsHtml = cm.pillars
      .map(function (pil) {
        var nodesHtml = (pil.nodes || [])
          .map(function (nd) {
            var isFirst = nodeIdx === 0;
            var currentIdx = nodeIdx++;
            chainMapNodeRegistry[regKey][currentIdx] = {
              stage: pil.code + " · " + pil.title,
              title: nd.title,
              node: nd
            };
            var playersHtml = (nd.players || [])
              .map(function (pl) {
                var tierCls = pl.tier ? " tier-" + esc(pl.tier) : "";
                var pKey = pl.profileKey || pl.name;
                var hasProf = !!(profilesMap && profilesMap[pKey]);
                var cls = "cyber-chip logo-tile" + tierCls + (pl.cn ? " cn" : "") + (hasProf ? " has-profile" : "");
                var markHtml = logosLib.renderMark ? logosLib.renderMark(pl.name) : "";
                var attrs =
                  (pl.tier ? ' data-tier="' + esc(pl.tier) + '"' : "") +
                  (pl.cn ? ' data-cn="1"' : "") +
                  (hasProf ? ' data-profile-key="' + esc(pKey) + '" data-sector-idx="' + currentIdx + '" role="button" tabindex="0" title="点击查看企业档案"' : "");
                return '<span class="' + cls + '"' + attrs + ">" + markHtml + '<span class="cyber-logo-name">' + esc(pl.name) + "</span></span>";
              })
              .join("");
            var lenses = nd.lenses || [];
            return (
              '<button type="button" class="compute-node-btn pillar-node-btn' + (isFirst ? " active" : "") + '" data-node-idx="' + currentIdx + '" data-lenses="' + lenses.join(",") + '">' +
                '<div class="pillar-node-top">' +
                  (nd.step ? '<span class="pillar-step">' + esc(nd.step) + "</span>" : "") +
                  '<span class="cn-title">' + esc(nd.title) + "</span>" +
                "</div>" +
                '<div class="cn-sub">' + esc(nd.sub) + "</div>" +
                '<div class="cyber-players logo-tile-wall">' + playersHtml + "</div>" +
              "</button>"
            );
          })
          .join("");

        return (
          '<div class="pillar-col ' + esc(pil.accent || "") + '">' +
            '<div class="pillar-head">' +
              '<span class="pillar-code">' + esc(pil.code) + "</span>" +
              '<h3>' + esc(pil.title) + "</h3>" +
              (pil.sub ? "<p>" + esc(pil.sub) + "</p>" : "") +
            "</div>" +
            '<div class="pillar-stack">' + nodesHtml + "</div>" +
          "</div>"
        );
      })
      .join("");

    var lensHtml = (cm.lenses || [])
      .map(function (ln, idx) {
        return '<button type="button" class="lens-btn' + (idx === 0 ? " active" : "") + '" data-lens="' + esc(ln.key) + '">' + esc(ln.label) + "</button>";
      })
      .join("");

    var spotCardsHtml = (cm.spotlightsCards || [])
      .map(function (sc, idx) {
        return renderCollapsibleCard(sc, idx, "");
      })
      .join("");

    var valueStripHtml = cm.valueHighlights && cm.valueHighlights.length
      ? '<div class="value-anchor-grid reveal d1">' +
          cm.valueHighlights
            .map(function (vh) {
              return (
                '<div class="value-anchor-card">' +
                  '<div class="va-label">' + esc(vh.label) + "</div>" +
                  '<strong class="va-val">' + esc(vh.value) + "</strong>" +
                  '<p class="va-note">' + renderInline(vh.note) + "</p>" +
                "</div>"
              );
            })
            .join("") +
        "</div>"
      : "";

    var primerStripHtml = cm.industryPrimer && cm.industryPrimer.length
      ? '<div class="primer-grid reveal d1">' +
          cm.industryPrimer
            .map(function (pr) {
              return (
                '<div class="primer-card">' +
                  '<span class="primer-kicker">' + esc(pr.kicker) + "</span>" +
                  '<h4>' + esc(pr.title) + "</h4>" +
                  "<p>" + renderInline(pr.text) + "</p>" +
                "</div>"
              );
            })
            .join("") +
        "</div>"
      : "";

    var filterBarHtml = lensHtml
      ? '<div class="map-filter-bar reveal d2"><div class="lens-pills" data-chain-lens role="group" aria-label="视角筛选">' + lensHtml + "</div></div>"
      : "";

    return (
      '<section class="screen" id="' + esc(cm.id) + '" data-chain-map="' + esc(regKey) + '" data-nav-group="D 产业图谱" data-nav-code="' + esc(cm.code) + '" data-nav-title="' + esc(cm.navTitle || cm.title) + '">' +
        '<div class="wrap">' +
          renderEyebrow(cm.code, cm.eyebrowTags || ["产业框架"], "") +
          '<h2 class="slide-title reveal"><span>' + esc(cm.title) + "</span></h2>" +
          renderVerdict(cm.thesis, "核心判断") +
          valueStripHtml +
          primerStripHtml +
          filterBarHtml +
          '<div class="two-pillar-board reveal d2" data-chain-stages>' + pillarsHtml + "</div>" +
          '<div class="compute-inspector is-full reveal d2" data-chain-inspector>' +
            '<div class="inspector-left">' +
              '<div class="inspector-kicker" data-inspector-kicker>' + esc(firstPillar.code) + " · " + esc(firstPillar.title) + " / " + esc(firstNode.title) + "</div>" +
              '<div class="inspector-body" data-inspector-body>' + renderInspectorDetailHtml(firstNode) + "</div>" +
            "</div>" +
          "</div>" +
          (spotCardsHtml
            ? '<div class="bb-section reveal d2" data-acc-group>' +
                '<div class="bb-section-bar">' +
                  '<div><h3>' + esc(cm.spotlightsTitle || "增量产业方向") + "</h3>" + (cm.spotlightsSub ? "<small>" + esc(cm.spotlightsSub) + "</small>" : "") + "</div>" +
                  '<button type="button" class="acc-all-btn" data-acc-toggle-all>展开全部</button>' +
                "</div>" +
                '<div class="bb-grid cols-3">' + spotCardsHtml + "</div>" +
              "</div>"
            : "") +
          renderSources(cm.sources, "事实来源", "fact") +
        "</div>" +
      "</section>"
    );
  }

  function renderChainMapSlide(cm, mapKey) {
    if (!cm) return "";
    if (cm.layout === "twoPillar" && cm.pillars && cm.pillars.length) {
      return renderTwoPillarSlide(cm, mapKey);
    }
    if (!cm.stages || !cm.stages.length) return "";
    var regKey = mapKey || cm.id || "chain";
    chainMapNodeRegistry[regKey] = [];
    var firstNode = cm.stages[0].nodes[0];
    var nodeIdx = 0;
    var logosLib = window.BRAND_LOGOS || { renderMark: function () { return ""; } };
    var TIER_ORDER = [
      { key: "legacy", short: "传统平台" },
      { key: "bigtech", short: "大厂·模型" },
      { key: "ainative", short: "AI 原生" }
    ];

    var rowsHtml = cm.stages
      .map(function (st) {
        var colsClass = "cols-" + (st.cols || st.nodes.length);
        var nodesHtml = st.nodes
          .map(function (nd) {
            var isFirst = nodeIdx === 0;
            var currentIdx = nodeIdx++;
            chainMapNodeRegistry[regKey][currentIdx] = {
              stage: st.code + " · " + st.name,
              title: nd.title,
              node: nd
            };
            var profilesMap = (cm.enableProfiles && data.companyProfiles) ? data.companyProfiles : null;
            var renderPlayerChip = function (pl) {
              var tierCls = pl.tier ? " tier-" + esc(pl.tier) : "";
              var pKey = pl.profileKey || pl.name;
              var hasProf = !!(profilesMap && profilesMap[pKey]);
              var cls = "cyber-chip logo-tile" + tierCls + (pl.cn ? " cn" : "") + (hasProf ? " has-profile" : "");
              var markHtml = logosLib.renderMark ? logosLib.renderMark(pl.name) : "";
              var attrs =
                (pl.tier ? ' data-tier="' + esc(pl.tier) + '"' : "") +
                (pl.cn ? ' data-cn="1"' : "") +
                (hasProf ? ' data-profile-key="' + esc(pKey) + '" data-sector-idx="' + currentIdx + '" role="button" tabindex="0" title="点击查看企业档案"' : "");
              return '<span class="' + cls + '"' + attrs + ">" + markHtml + '<span class="cyber-logo-name">' + esc(pl.name) + "</span></span>";
            };

            var playersBlockHtml = "";
            if (cm.groupByTier) {
              var tierRowsHtml = TIER_ORDER
                .map(function (tDef) {
                  var matched = (nd.players || []).filter(function (pl) { return pl.tier === tDef.key; });
                  if (!matched.length) return "";
                  return (
                    '<div class="tier-row tier-row-' + esc(tDef.key) + '" data-row-tier="' + esc(tDef.key) + '">' +
                      '<span class="tier-row-label">' + esc(tDef.short) + "</span>" +
                      '<div class="tier-row-chips">' + matched.map(renderPlayerChip).join("") + "</div>" +
                    "</div>"
                  );
                })
                .join("");
              playersBlockHtml = '<div class="tier-rows">' + tierRowsHtml + "</div>";
            } else {
              playersBlockHtml = '<div class="cyber-players logo-tile-wall">' + (nd.players || []).map(renderPlayerChip).join("") + "</div>";
            }
            var lenses = nd.lenses || [];
            return (
              '<button type="button" class="compute-node-btn cyber-node-btn ' + (isFirst ? "active" : "") + '" data-node-idx="' + currentIdx + '" data-lenses="' + lenses.join(",") + '">' +
                '<div class="cn-top"><span class="cn-title">' + esc(nd.title) + "</span>" + (nd.tag ? '<span class="cn-tag">' + esc(nd.tag) + "</span>" : "") + "</div>" +
                '<div class="cn-sub">' + esc(nd.sub) + "</div>" +
                playersBlockHtml +
              "</button>"
            );
          })
          .join("");

        return (
          '<div class="mapping-row">' +
            '<div class="mapping-rail ' + esc(st.accent) + '">' +
              '<span class="rail-code">' + esc(st.code) + "</span>" +
              "<h4>" + esc(st.name) + "</h4>" +
            "</div>" +
            '<div class="mapping-cells ' + colsClass + '">' + nodesHtml + "</div>" +
          "</div>"
        );
      })
      .join("");

    var lensHtml = (cm.lenses || [
      { key: "all", label: "全览视图" },
      { key: "ai_growth", label: "AI 增量高地" },
      { key: "fragile", label: "高危薄弱环" },
      { key: "china", label: "中国生态" }
    ])
      .map(function (ln, idx) {
        return '<button type="button" class="lens-btn' + (idx === 0 ? " active" : "") + '" data-lens="' + esc(ln.key) + '">' + esc(ln.label) + "</button>";
      })
      .join("");

    var regionHtml = cm.regionFilter
      ? '<span class="lens-divider" aria-hidden="true"></span>' +
        '<div class="lens-pills" data-chain-region role="group" aria-label="地区筛选">' +
          '<button type="button" class="lens-btn active" data-region="all">全球</button>' +
          '<button type="button" class="lens-btn" data-region="global">海外</button>' +
          '<button type="button" class="lens-btn" data-region="cn">中国</button>' +
        "</div>"
      : "";

    var legendHtml = cm.legend && cm.legend.length
      ? '<div class="tier-legend reveal d1">' +
          '<div class="tier-legend-items">' +
            cm.legend
              .map(function (lg) {
                return '<span class="tier-legend-item"><i class="tier-dot tier-' + esc(lg.tier) + '"></i>' + esc(lg.label) + "</span>";
              })
              .join("") +
          "</div>" +
          (cm.enableProfiles ? '<span class="tier-legend-hint">点击企业查看档案</span>' : "") +
        "</div>"
      : "";

    var migHtml = (cm.migration || [])
      .map(function (m) {
        return '<div class="migration-card"><b>' + esc(m.step) + "</b><p>" + renderInline(m.text) + "</p></div>";
      })
      .join("");

    var spotlightsHtml = renderMapSpotlights(cm.spotlights);
    var spotlightsOnTop = cm.spotlightsPosition === "top" && !!spotlightsHtml;

    var ruleBarHtml = cm.inclusionRule
      ? '<div class="inclusion-bar reveal d1"><span class="inclusion-label">收录口径</span><p>' + renderInline(cm.inclusionRule) + "</p></div>"
      : "";

    var valueStripHtml = cm.valueHighlights && cm.valueHighlights.length
      ? '<div class="value-anchor-grid reveal d1">' +
          cm.valueHighlights
            .map(function (vh) {
              return (
                '<div class="value-anchor-card">' +
                  '<div class="va-label">' + esc(vh.label) + "</div>" +
                  '<strong class="va-val">' + esc(vh.value) + "</strong>" +
                  '<p class="va-note">' + renderInline(vh.note) + "</p>" +
                "</div>"
              );
            })
            .join("") +
        "</div>"
      : "";

    var lensControlsHtml =
      '<div class="lens-controls">' +
        '<div class="lens-pills" data-chain-lens role="group" aria-label="图谱分析视角">' + lensHtml + "</div>" +
        regionHtml +
      "</div>";

    var topBarHtml = renderEyebrow(cm.code, cm.eyebrowTags || ["产业图谱"], "");

    var matrixBarHtml = spotlightsOnTop
      ? '<div class="matrix-section-bar reveal d2">' +
          '<h3 class="matrix-section-title">' + esc(cm.matrixHeading || "全景分类框架") + "</h3>" +
          lensControlsHtml +
        "</div>"
      : '<div class="map-filter-bar reveal d2">' + lensControlsHtml + "</div>";

    var inspectorRightHtml = cm.cashflow
      ? '<div class="inspector-right"><span class="inspector-right-label">' + esc(cm.cashflowLabel || "预算与价值流向") + '</span><p class="inspector-right-val">' + esc(cm.cashflow) + "</p></div>"
      : "";

    return (
      '<section class="screen" id="' + esc(cm.id) + '" data-chain-map="' + esc(mapKey || cm.id || "chain") + '"' + (cm.chipFilter ? ' data-chip-filter="1"' : "") + ' data-nav-group="D 产业图谱" data-nav-code="' + esc(cm.code) + '" data-nav-title="' + esc(cm.navTitle || cm.title) + '">' +
        '<div class="wrap">' +
          topBarHtml +
          '<h2 class="slide-title reveal"><span>' + esc(cm.title) + "</span></h2>" +
          renderVerdict(cm.thesis, "核心判断") +
          valueStripHtml +
          ruleBarHtml +
          (spotlightsOnTop ? spotlightsHtml : "") +
          matrixBarHtml +
          legendHtml +
          '<div class="mapping-board reveal d2" data-chain-stages>' + rowsHtml + "</div>" +
          '<div class="compute-inspector' + (cm.cashflow ? "" : " is-full") + ' reveal d2" data-chain-inspector>' +
            '<div class="inspector-left">' +
              '<div class="inspector-kicker" data-inspector-kicker>' + esc(cm.stages[0].code) + " · " + esc(cm.stages[0].name) + " / " + esc(firstNode.title) + "</div>" +
              '<div class="inspector-body" data-inspector-body>' + renderInspectorDetailHtml(firstNode) + "</div>" +
            "</div>" +
            inspectorRightHtml +
          "</div>" +
          (spotlightsOnTop ? "" : spotlightsHtml) +
          (migHtml ? '<div class="migration-grid reveal d3">' + migHtml + "</div>" : "") +
          renderSources(cm.sources, "事实来源", "fact") +
        "</div>" +
      "</section>"
    );
  }

  function renderCollapsibleCard(item, idx, extraAttrs) {
    var isOpen = false;
    var rowsHtml = (item.rows || [])
      .map(function (rw) {
        return (
          '<li class="bb-row">' +
            '<span class="bb-row-label">' + esc(rw.label) + "</span>" +
            '<span class="bb-row-text">' + renderInline(rw.text) + "</span>" +
          "</li>"
        );
      })
      .join("");
    return (
      '<article class="bb-card acc-card"' + (extraAttrs || "") + ">" +
        '<button type="button" class="acc-trigger" aria-expanded="false">' +
          '<div class="bb-card-head">' +
            '<span class="bb-num">' + esc(item.num) + "</span>" +
            '<div class="acc-head-right">' +
              (item.tag ? '<span class="bb-tag">' + esc(item.tag) + "</span>" : "") +
              '<span class="acc-toggle-pill"><span class="acc-toggle-text">展开</span><span class="acc-chevron" aria-hidden="true">▾</span></span>' +
            "</div>" +
          "</div>" +
          '<h3 class="bb-title">' + esc(item.title) + "</h3>" +
          (item.summary ? '<p class="acc-summary">' + renderInline(item.summary) + "</p>" : "") +
        "</button>" +
        '<div class="acc-body"><div class="acc-body-inner"><ul class="bb-rows">' + rowsHtml + "</ul></div></div>" +
      "</article>"
    );
  }

  function renderSecurityBigBetsSlide(bb) {
    if (!bb || !bb.matrix || !bb.bigBets) return "";
    var mx = bb.matrix;
    var lensHtml = (bb.lenses || [])
      .map(function (ln, idx) {
        return '<button type="button" class="lens-btn' + (idx === 0 ? " active" : "") + '" data-d3-lens="' + esc(ln.key) + '">' + esc(ln.label) + "</button>";
      })
      .join("");

    var heads =
      '<div class="matrix-hd">地区</div>' +
      mx.tracks
        .map(function (t) {
          return '<div class="matrix-hd" data-lens-item="' + esc(t.lens) + '">' + esc(t.code) + "<em>" + esc(t.label) + "</em></div>";
        })
        .join("");

    var body = mx.regions
      .map(function (reg, rIdx) {
        var lastClass = rIdx === mx.regions.length - 1 ? " last-row" : "";
        var labelCell = '<div class="matrix-region ' + (reg.accent ? "us" : "") + lastClass + '">' + esc(reg.name) + "</div>";
        var cells = reg.cells
          .map(function (c) {
            var chips = (c.companies || [])
              .map(function (co) {
                return '<span class="co-chip ' + (co.hot ? "hot" : "") + '">' + esc(co.name) + "</span>";
              })
              .join("");
            return (
              '<div class="matrix-cell' + lastClass + '" data-lens-item="' + esc(c.lens) + '">' +
                "<b>" + esc(c.heading) + "</b>" +
                "<div>" + renderInline(c.text) + "</div>" +
                '<div class="chip-group">' + chips + "</div>" +
              "</div>"
            );
          })
          .join("");
        return labelCell + cells;
      })
      .join("");

    var betsHtml = bb.bigBets
      .map(function (b, idx) {
        return renderCollapsibleCard(b, idx, ' data-lens-item="' + esc(b.lens || "all") + '"');
      })
      .join("");

    var d3FilterHtml = lensHtml
      ? '<div class="map-filter-bar reveal d1"><div class="lens-pills" data-d3-lens-bar role="group" aria-label="中美对比筛选">' + lensHtml + "</div></div>"
      : "";

    var founderHtml = bb.founderInsight ? renderNewsVisualSummary(bb.founderInsight) : "";

    return (
      '<section class="screen" id="' + esc(bb.id) + '" data-d3-slide="1" data-nav-group="D 产业图谱" data-nav-code="' + esc(bb.code) + '" data-nav-title="' + esc(bb.navTitle || bb.title) + '">' +
        '<div class="wrap">' +
          renderEyebrow(bb.code, bb.eyebrowTags || ["专题研判"], "") +
          '<h2 class="slide-title reveal"><span>' + esc(bb.title) + "</span></h2>" +
          renderVerdict(bb.thesis, "核心判断") +
          d3FilterHtml +
          '<div class="matrix-wrap reveal d1" data-d3-matrix><div class="matrix-grid cols-5">' + heads + body + "</div></div>" +
          '<div class="bb-section reveal d2" data-acc-group>' +
            '<div class="bb-section-bar">' +
              '<div><h3>' + esc(bb.bigBetsTitle || "四大产业 Big Bet") + "</h3>" + (bb.bigBetsSub ? "<small>" + esc(bb.bigBetsSub) + "</small>" : "") + "</div>" +
              '<button type="button" class="acc-all-btn" data-acc-toggle-all>展开全部</button>' +
            "</div>" +
            '<div class="bb-grid">' + betsHtml + "</div>" +
          "</div>" +
          founderHtml +
          renderSources(bb.sources, "事实来源", "fact") +
        "</div>" +
      "</section>"
    );
  }

  function renderSecurityProgramsSlide(pg) {
    if (!pg || !pg.labPrograms || !pg.nationalCards) return "";
    var lensHtml = (pg.lenses || [])
      .map(function (ln, idx) {
        return '<button type="button" class="lens-btn' + (idx === 0 ? " active" : "") + '" data-d4-lens="' + esc(ln.key) + '">' + esc(ln.label) + "</button>";
      })
      .join("");

    var firstProg = pg.labPrograms[0];
    var progCardsHtml = pg.labPrograms
      .map(function (pr, idx) {
        var chipsHtml = (pr.chips || [])
          .map(function (ch) {
            return '<span class="cyber-chip' + (ch.hot ? " hot" : "") + '">' + esc(ch.name) + "</span>";
          })
          .join("");
        var metaTag = pr.launched
          ? (pr.tag ? esc(pr.launched) + " · " + esc(pr.tag) : esc(pr.launched))
          : (pr.tag ? esc(pr.tag) : "");
        return (
          '<button type="button" class="compute-node-btn prog-node-btn' + (idx === 0 ? " active" : "") + '" data-prog-idx="' + idx + '">' +
            '<div class="cn-top"><span class="cn-title">' + esc(pr.name) + "</span>" + (metaTag ? '<span class="cn-tag">' + metaTag + "</span>" : "") + "</div>" +
            (pr.sub ? '<div class="cn-sub">' + esc(pr.sub) + "</div>" : "") +
            '<div class="cyber-players">' + chipsHtml + "</div>" +
          "</button>"
        );
      })
      .join("");

    var cardsHtml = pg.nationalCards
      .map(function (c, idx) {
        return renderCollapsibleCard(c, idx, "");
      })
      .join("");

    var d4FilterHtml = lensHtml
      ? '<div class="map-filter-bar reveal d1"><div class="lens-pills" data-d4-lens-bar role="group" aria-label="安全计划筛选">' + lensHtml + "</div></div>"
      : "";

    var firstProgKicker = esc(firstProg.name) + (firstProg.launched ? " · " + esc(firstProg.launched) : "") + (firstProg.tag ? " / " + esc(firstProg.tag) : "");

    return (
      '<section class="screen" id="' + esc(pg.id) + '" data-d4-slide="1" data-nav-group="D 产业图谱" data-nav-code="' + esc(pg.code) + '" data-nav-title="' + esc(pg.navTitle || pg.title) + '">' +
        '<div class="wrap">' +
          renderEyebrow(pg.code, pg.eyebrowTags || ["专题研判"], "") +
          '<h2 class="slide-title reveal"><span>' + esc(pg.title) + "</span></h2>" +
          renderVerdict(pg.thesis, "核心判断") +
          d4FilterHtml +
          '<div class="prog-block reveal d1" data-d4-block="labs">' +
            '<div class="bb-section-bar"><div><h3>' + esc(pg.labsTitle || "前沿实验室专属防御计划") + "</h3>" + (pg.labsSub ? "<small>" + esc(pg.labsSub) + "</small>" : "") + "</div></div>" +
            '<div class="prog-selector-grid">' + progCardsHtml + "</div>" +
            '<div class="compute-inspector is-full" data-prog-inspector>' +
              '<div class="inspector-left">' +
                '<div class="inspector-kicker" data-prog-kicker>' + firstProgKicker + "</div>" +
                '<div class="inspector-body" data-prog-body>' + renderInspectorDetailHtml(firstProg) + "</div>" +
              "</div>" +
            "</div>" +
          "</div>" +
          '<div class="bb-section reveal d2" data-d4-block="national" data-acc-group>' +
            '<div class="bb-section-bar">' +
              '<div><h3>' + esc(pg.nationalTitle || "国家级安全攻防计划与治理机制") + "</h3>" + (pg.nationalSub ? "<small>" + esc(pg.nationalSub) + "</small>" : "") + "</div>" +
              '<button type="button" class="acc-all-btn" data-acc-toggle-all>展开全部</button>' +
            "</div>" +
            '<div class="bb-grid">' + cardsHtml + "</div>" +
          "</div>" +
          renderSources(pg.sources, "事实来源", "fact") +
        "</div>" +
      "</section>"
    );
  }

  function renderExtraSectorMap(mapItem) {
    if (!isAllowedItem(mapItem)) return "";
    var ruleHtml = mapItem.inclusionRule
      ? '<div class="inclusion-bar reveal d1"><span class="inclusion-label">收录口径</span><p>' + esc(mapItem.inclusionRule) + "</p></div>"
      : "";
    var catsHtml = (mapItem.categories || [])
      .map(function (cat) {
        var cos = (cat.companies || [])
          .map(function (co) {
            var isNew = co.isNewThisMonth || co.hot;
            var label = esc(co.name) + (co.note ? " · " + esc(co.note) : "");
            return co.url
              ? '<a class="co-chip ' + (isNew ? "hot" : "") + '" href="' + esc(co.url) + '" target="_blank" rel="noopener noreferrer">' + label + " ↗</a>"
              : '<span class="co-chip ' + (isNew ? "hot" : "") + '">' + label + "</span>";
          })
          .join("");
        return '<div class="card"><div class="card-head"><h3>' + esc(cat.name) + '</h3>' + (cat.sub ? "<small>" + esc(cat.sub) + "</small>" : "") + '</div><div class="chip-group" style="margin-top:0">' + cos + "</div></div>";
      })
      .join("");
    var figsHtml = mapItem.figures && mapItem.figures.length
      ? '<div class="chart-card reveal d2"><div class="orig-fig-grid">' + mapItem.figures.map(renderFigureCard).join("") + "</div></div>"
      : "";
    return (
      '<section class="screen" id="' + esc(mapItem.id) + '" data-nav-group="D 产业图谱" data-nav-code="' + esc(mapItem.code) + '" data-nav-title="' + esc(mapItem.title) + '">' +
        '<div class="wrap">' +
          renderEyebrow(mapItem.code, mapItem.tags || ["产业图谱"], "") +
          '<h2 class="slide-title reveal"><span>' + esc(mapItem.title) + "</span></h2>" +
          renderVerdict(mapItem.verdict, "核心判断") +
          ruleHtml +
          figsHtml +
          (catsHtml ? '<div class="two-col reveal d2">' + catsHtml + "</div>" : "") +
          renderSources(mapItem.sources, "事实来源", "fact") +
        "</div>" +
      "</section>"
    );
  }

  function renderTopicsSlide() {
    if (!data.topics || !data.topics.items || !data.topics.items.length) return "";
    var tp = data.topics;
    var cards = tp.items
      .map(function (it, idx) {
        var isWide = tp.items.length === 5 && idx >= 3;
        var refsHtml = it.refs
          .map(function (r) {
            return '<a href="#' + esc(r) + '">' + esc(r.toUpperCase()) + "</a>";
          })
          .join("");
        var thesisHtml = it.thesis
          ? '<div class="topic-thesis"><b>本月锚点</b>' + renderInline(it.thesis) + "</div>"
          : "";
        var anglesHtml = it.angles && it.angles.length
          ? '<ul class="clean-list topic-angles">' +
              it.angles.map(function (ag) {
                return '<li><strong class="syn-lead">' + esc(ag.label) + "：</strong>" + renderInline(ag.text) + "</li>";
              }).join("") +
            "</ul>"
          : '<p class="topic-q"><b>研讨焦点：</b>' + renderInline(it.desc) + "</p>";
        return (
          '<div class="topic-card ' + (isWide ? "wide" : "") + '">' +
            '<div class="topic-head"><span class="topic-num">' + esc(it.num) + '</span><div class="topic-refs" style="margin:0;padding:0">' + refsHtml + "</div></div>" +
            "<h3>" + esc(it.title) + "</h3>" +
            thesisHtml +
            anglesHtml +
          "</div>"
        );
      })
      .join("");

    return (
      '<section class="screen" id="' + esc(tp.id) + '" data-nav-group="E 重点议题" data-nav-code="' + esc(tp.code) + '" data-nav-title="本月重点研讨议题">' +
        '<div class="wrap">' +
          renderEyebrow(tp.code, ["重点研讨议题", "面向科研与创业圆桌"], "") +
          '<h2 class="slide-title reveal"><span>' + esc(tp.title) + "</span></h2>" +
          (tp.verdict ? renderVerdict(tp.verdict, "研讨导引") : "") +
          '<div class="topics-grid reveal d1">' + cards + "</div>" +
        "</div>" +
      "</section>"
    );
  }

  /* ==================== Assemble Full Deck ==================== */
  var partsMap = {};
  data.meta.parts.forEach(function (p) { partsMap[p.code] = p; });

  // Part C now houses both Funding Water-Temp (C1-C3) and Macro Environment (M1-M2)
  var partCDef = partsMap.C
    ? {
        id: partsMap.C.id,
        code: partsMap.C.code,
        title: (data.macro && data.macro.length && partsMap.C.title.indexOf("宏观") === -1)
          ? "投融资水温与宏观环境"
          : partsMap.C.title
      }
    : { id: "pc-sec", code: "C", title: "投融资水温与宏观环境" };

  // Sort news ascending by optional firstDate (stable fallback to original order if missing)
  var sortedNews = (data.news || [])
    .map(function (item, idx) { return { item: item, idx: idx }; })
    .filter(function (w) { return isAllowedItem(w.item); })
    .sort(function (a, b) {
      var da = a.item.firstDate || "";
      var db = b.item.firstDate || "";
      if (da && db && da !== db) return da < db ? -1 : 1;
      return a.idx - b.idx;
    })
    .map(function (w) { return w.item; });

  var visibleTrends = (data.trends || []).filter(isAllowedItem);
  var extraMapsHtml = (data.maps && data.maps.extraMaps ? data.maps.extraMaps : [])
    .map(renderExtraSectorMap)
    .join("");

  var newsHtml = sortedNews.map(renderNewsSlide).join("");
  var trendsHtml = visibleTrends.map(renderTrendSlide).join("");
  var fundingOverviewHtml = renderFundingOverview();
  var macroHtml = (data.macro || []).map(renderMacroSlide).join("");
  var dealsUsHtml = renderDealsTableSlide("us", "美国 / 海外", true);
  var dealsChinaHtml = renderDealsTableSlide("china", "中国", false);
  var partCHtml = fundingOverviewHtml + macroHtml + dealsUsHtml + dealsChinaHtml;
  var panoramaHtml = renderPanoramaMap();
  var aiSecMatrixHtml = renderChainMapSlide(data.maps && data.maps.aiSecurityMatrix, "aiSecurityMatrix");
  var cybersecurityHtml = renderChainMapSlide(data.maps && data.maps.cybersecurity, "cybersecurity");
  var aiSecProgramsHtml = renderSecurityProgramsSlide(data.maps && data.maps.aiSecurityPrograms);
  var aiSecBigBetsHtml = renderSecurityBigBetsSlide(data.maps && data.maps.aiSecurityBigBets);
  var computeHtml = renderComputeMap();
  var embodiedHtml = renderEmbodiedMap();
  var embodiedCasesHtml = renderEmbodiedCases();
  var partDHtml = panoramaHtml + aiSecMatrixHtml + cybersecurityHtml + aiSecProgramsHtml + aiSecBigBetsHtml + computeHtml + embodiedHtml + embodiedCasesHtml + extraMapsHtml;
  var topicsHtml = renderTopicsSlide();

  var firstCId = (data.funding && data.funding.overview && data.funding.overview.id)
    || (data.macro && data.macro[0] && data.macro[0].id)
    || (data.funding && data.funding.us && data.funding.us.deals && data.funding.us.deals.length && data.funding.us.id)
    || (data.funding && data.funding.china && data.funding.china.deals && data.funding.china.deals.length && data.funding.china.id)
    || "";
  var firstDId = (data.maps && data.maps.panorama && data.maps.panorama.id)
    || (data.maps && data.maps.aiSecurityMatrix && data.maps.aiSecurityMatrix.id)
    || (data.maps && data.maps.cybersecurity && data.maps.cybersecurity.id)
    || (data.maps && data.maps.aiSecurityPrograms && data.maps.aiSecurityPrograms.id)
    || (data.maps && data.maps.aiSecurityBigBets && data.maps.aiSecurityBigBets.id)
    || (data.maps && data.maps.compute && data.maps.compute.id)
    || (data.maps && data.maps.embodied && data.maps.embodied.id)
    || (data.maps && data.maps.extraMaps && data.maps.extraMaps[0] && data.maps.extraMaps[0].id)
    || "";

  var partTargets = {
    A: newsHtml && sortedNews[0] ? "#" + sortedNews[0].id : "",
    B: trendsHtml && visibleTrends[0] ? "#" + visibleTrends[0].id : "",
    C: partCHtml && firstCId ? "#" + firstCId : "",
    D: partDHtml && firstDId ? "#" + firstDId : "",
    E: topicsHtml && data.topics && data.topics.id ? "#" + data.topics.id : ""
  };

  var deckHtml = [
    renderCover(partTargets),
    renderExecutiveSummary(),
    newsHtml && partsMap.A ? renderPartDivider(partsMap.A) : "",
    newsHtml,
    trendsHtml && partsMap.B ? renderPartDivider(partsMap.B) : "",
    renderTrendClusterBar(visibleTrends),
    trendsHtml,
    partCHtml ? renderPartDivider(partCDef) : "",
    partCHtml,
    partDHtml && partsMap.D ? renderPartDivider(partsMap.D) : "",
    partDHtml,
    topicsHtml && partsMap.E ? renderPartDivider(partsMap.E) : "",
    topicsHtml
  ].join("");

  document.getElementById("deck").innerHTML = deckHtml;

  // Trigger choreographed cover-to-deck opening unfold on first paint
  if (prefersReducedMotion) {
    document.body.classList.add("deck-ready");
  } else {
    window.requestAnimationFrame(function () {
      window.requestAnimationFrame(function () {
        document.body.classList.add("deck-ready");
      });
    });
  }

  /* ==================== Dynamic Chronological Topbar Ticker ==================== */
  function parseDateKey(str) {
    var s = String(str || "");
    var m = s.match(/(\d{1,2})-(\d{1,2})/);
    if (m) return parseInt(m[1], 10) * 100 + parseInt(m[2], 10);
    if (s.indexOf("上旬") !== -1) return 1105;
    if (s.indexOf("中旬") !== -1) return 1115;
    if (s.indexOf("下旬") !== -1) return 1125;
    return 1199;
  }

  var usDealsList = (data.funding && data.funding.us && data.funding.us.deals) || [];
  var cnDealsList = (data.funding && data.funding.china && data.funding.china.deals) || [];
  var legacyNovTicker = data.meta && data.meta.issueCode === "2026.11"
    ? [
        { sortKey: 1102.5, html: "11-02 · Marvell 全股票收购 Lumentum <b>$115B</b>" },
        { sortKey: 1103.5, html: "11-03 · 美国中期选举民主党重掌参众两院，地方限制数据中心议案大胜" },
        { sortKey: 1106.5, html: "11-06 · CoreWeave 债券收益率突破 <b>16%</b>" },
        { sortKey: 1110.5, html: "11-10 · 美国 10 月核心 CPI 环比 <b>+0.3%</b>，核心 PCE 升至 <b>3.3%</b>" },
        { sortKey: 1114.5, html: "11-14 · 美联储报告：<b>87%</b> 受访市场人士将 AI 列为首要风险" },
        { sortKey: 1116, html: "11-16 · BIS 发布东南亚及远程算力管制新规" },
        { sortKey: 1117.5, html: "11-17 · AMD 交割 World Labs <b>$8.2B</b> &amp; Taalas <b>$2.9B</b>" },
        { sortKey: 1119, html: "11-19 · 远程算力使用限制正式生效" },
        { sortKey: 1121, html: "11-21 · Apollo/高盛完成 SpaceX <b>$44B</b> GPU 债务定价" },
        { sortKey: 1123.2, html: "11-23 · CrowdStrike 全股票收购 Zscaler <b>$43.9B</b>" },
        { sortKey: 1123.5, html: "11-23 · 美实体清单新增 <b>7 家</b>东南亚企业" },
        { sortKey: 1124.5, html: "11-24 · 黄仁勋复职英伟达 CEO，股价单日大涨 <b>31.5%</b>" }
      ]
    : [];

  var rawTickerItems = []
    .concat(
      usDealsList.map(function (d) {
        return {
          sortKey: parseDateKey(d.date),
          html: d.date + " · " + d.company + " " + d.round + " <b>" + d.amount + "</b>"
        };
      })
    )
    .concat(
      cnDealsList.map(function (d) {
        return {
          sortKey: parseDateKey(d.date),
          html: d.date + " · " + d.company + " " + d.round + " <b>" + d.amount + "</b>"
        };
      })
    )
    .concat(legacyNovTicker)
    .concat((data.meta && data.meta.tickerItems) || []);

  if (!rawTickerItems.length) {
    visibleTrends.forEach(function (t, idx) {
      rawTickerItems.push({
        sortKey: parseDateKey(t.publishDate || "") || idx,
        html: esc(t.code) + " · " + esc(t.org) + " · <b>" + esc(t.title) + "</b>"
      });
    });
  }

  rawTickerItems.sort(function (a, b) {
    return a.sortKey - b.sortKey;
  });

  var tickerHtml = rawTickerItems
    .map(function (item) {
      return "<span>" + item.html + '</span><span class="ticker-sep">■</span>';
    })
    .join("");
  document.getElementById("ticker").innerHTML = tickerHtml + tickerHtml;

  /* ==================== Build Hidden Retractable Side Drawer (Merged Section Headers) ==================== */
  var screens = [].slice.call(document.querySelectorAll(".screen"));
  var drawerBody = document.getElementById("drawerBody");
  var groups = [];
  var groupIndex = {};

  screens.forEach(function (sec) {
    var g = sec.getAttribute("data-nav-group") || "目录";
    var isDivider = sec.classList.contains("part-divider") || sec.id === "cover" || sec.id === "exec" || sec.id === "e1";
    var item = {
      id: sec.id,
      code: sec.getAttribute("data-nav-code") || "",
      title: sec.getAttribute("data-nav-title") || ""
    };
    if (!groupIndex[g]) {
      groupIndex[g] = { label: g, head: null, children: [] };
      groups.push(groupIndex[g]);
    }
    if (isDivider && !groupIndex[g].head) {
      groupIndex[g].head = item;
    } else {
      groupIndex[g].children.push(item);
    }
  });

  drawerBody.innerHTML = groups
    .map(function (grp) {
      var head = grp.head || grp.children[0];
      var headHtml =
        '<a class="drawer-group-link" href="#' + esc(head.id) + '" data-target="' + esc(head.id) + '">' +
          '<span class="drawer-group-badge">' + esc(head.code) + "</span>" +
          '<span class="drawer-text">' + esc(head.title) + "</span>" +
        "</a>";

      var childrenHtml = grp.children.length
        ? '<div class="drawer-children">' +
            grp.children
              .map(function (it) {
                return (
                  '<a class="drawer-link" href="#' + esc(it.id) + '" data-target="' + esc(it.id) + '">' +
                    '<span class="drawer-code">' + esc(it.code) + "</span>" +
                    '<span class="drawer-text">' + esc(it.title) + "</span>" +
                  "</a>"
                );
              })
              .join("") +
          "</div>"
        : "";

      return '<div class="drawer-group">' + headHtml + childrenHtml + "</div>";
    })
    .join("");

  var drawer = document.getElementById("sideDrawer");
  var backdrop = document.getElementById("drawerBackdrop");
  var navTrigger = document.getElementById("navTrigger");
  var edgeTab = document.getElementById("edgeTab");
  var drawerClose = document.getElementById("drawerClose");

  function openDrawer() {
    drawer.classList.add("open");
    backdrop.classList.add("open");
    drawer.setAttribute("aria-hidden", "false");
    navTrigger.setAttribute("aria-expanded", "true");
  }

  function closeDrawer() {
    drawer.classList.remove("open");
    backdrop.classList.remove("open");
    drawer.setAttribute("aria-hidden", "true");
    navTrigger.setAttribute("aria-expanded", "false");
  }

  navTrigger.addEventListener("click", function () {
    if (drawer.classList.contains("open")) closeDrawer();
    else openDrawer();
  });
  edgeTab.addEventListener("click", openDrawer);
  drawerClose.addEventListener("click", closeDrawer);
  backdrop.addEventListener("click", closeDrawer);

  drawerBody.querySelectorAll("a").forEach(function (a) {
    a.addEventListener("click", function () {
      closeDrawer();
    });
  });

  /* ==================== Deck Counter, Progress, Scrollspy & Reveal ==================== */
  var pc = document.getElementById("pc");
  var progressBar = document.getElementById("progress");
  var drawerLinks = [].slice.call(drawerBody.querySelectorAll("a[data-target]"));
  var curIndex = 0;

  function pad(n) {
    return (n < 10 ? "0" : "") + n;
  }

  /* ==================== Far-Right Ultra-Minimal Dot Rail ==================== */
  var dotRail = document.createElement("nav");
  dotRail.className = "dot-rail";
  dotRail.setAttribute("aria-label", "章节进度指示");
  dotRail.innerHTML = screens
    .map(function (sec, idx) {
      var code = sec.getAttribute("data-nav-code") || pad(idx + 1);
      var title = sec.getAttribute("data-nav-title") || "";
      return '<button type="button" class="dot-item" data-dot-idx="' + idx + '" data-label="' + esc(code + " · " + title) + '" aria-label="跳转至 ' + esc(title) + '"></button>';
    })
    .join("");
  document.body.appendChild(dotRail);
  var dotItems = [].slice.call(dotRail.querySelectorAll(".dot-item"));
  dotItems.forEach(function (dot) {
    dot.addEventListener("click", function () {
      goToSlide(parseInt(dot.getAttribute("data-dot-idx"), 10));
    });
  });

  function updateActive(idx) {
    curIndex = idx;
    pc.textContent = pad(idx + 1) + " / " + pad(screens.length);
    progressBar.style.width = ((idx + 1) / screens.length) * 100 + "%";
    var activeId = screens[idx].id;
    drawerLinks.forEach(function (link) {
      link.classList.toggle("active", link.getAttribute("data-target") === activeId);
    });
    dotItems.forEach(function (dot, i) {
      dot.classList.toggle("active", i === idx);
    });
  }

  /* ==================== Smooth KPI Count-Up Animation ==================== */
  function animateMetricNumber(el) {
    if (prefersReducedMotion || el.getAttribute("data-counted") === "1") return;
    var raw = el.textContent.trim();
    // Skip year/quarter tags like 2027Q1 or non-numeric labels
    if (/^\d{4}Q\d$/.test(raw)) return;
    var m = raw.match(/^([^0-9]*)([0-9][0-9,]*(?:\.[0-9]+)?)(.*)$/);
    if (!m) return;
    el.setAttribute("data-counted", "1");
    var prefix = m[1];
    var numStr = m[2];
    var suffix = m[3];
    var target = parseFloat(numStr.replace(/,/g, ""));
    if (isNaN(target) || target === 0) return;
    var decimals = numStr.indexOf(".") !== -1 ? numStr.split(".")[1].length : 0;
    var hasComma = numStr.indexOf(",") !== -1;
    var duration = 850;
    var start = null;

    function formatVal(val) {
      var s = decimals > 0 ? val.toFixed(decimals) : String(Math.round(val));
      if (hasComma) {
        var parts = s.split(".");
        parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ",");
        s = parts.join(".");
      }
      return prefix + s + suffix;
    }

    function step(ts) {
      if (!start) start = ts;
      var p = Math.min(1, (ts - start) / duration);
      var eased = 1 - Math.pow(1 - p, 3);
      el.textContent = formatVal(target * eased);
      if (p < 1) {
        window.requestAnimationFrame(step);
      } else {
        el.textContent = raw;
      }
    }
    window.requestAnimationFrame(step);
  }

  // Reliable reveal observer (low threshold so tall mobile/timeline slides always trigger)
  var revealIo = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          entry.target
            .querySelectorAll(".metric-box strong, .kpi-card strong")
            .forEach(animateMetricNumber);
        }
      });
    },
    { threshold: 0.08, rootMargin: "0px 0px -40px 0px" }
  );
  screens.forEach(function (s) { revealIo.observe(s); });

  // Accurate scrollspy based on viewport center
  var scrollTicking = false;
  function syncScrollPosition() {
    scrollTicking = false;
    var mid = window.innerHeight * 0.42;
    var bestIdx = 0;
    var bestDist = Infinity;
    screens.forEach(function (s, idx) {
      var rect = s.getBoundingClientRect();
      if (rect.top <= mid && rect.bottom >= mid) {
        bestIdx = idx;
        bestDist = 0;
      } else {
        var dist = Math.min(Math.abs(rect.top - mid), Math.abs(rect.bottom - mid));
        if (dist < bestDist) {
          bestDist = dist;
          bestIdx = idx;
        }
      }
    });
    updateActive(bestIdx);
  }

  window.addEventListener(
    "scroll",
    function () {
      if (!scrollTicking) {
        scrollTicking = true;
        window.requestAnimationFrame(syncScrollPosition);
      }
    },
    { passive: true }
  );

  function goToSlide(idx) {
    var target = Math.max(0, Math.min(screens.length - 1, idx));
    screens[target].scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth" });
    updateActive(target);
  }

  document.getElementById("prev").addEventListener("click", function () {
    goToSlide(curIndex - 1);
  });
  document.getElementById("next").addEventListener("click", function () {
    goToSlide(curIndex + 1);
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      if (chartModal && chartModal.classList.contains("open")) {
        closeChartModal();
        return;
      }
      if (reportModal && reportModal.classList.contains("open")) {
        closeReportModal();
        return;
      }
      if (companyModal && companyModal.classList.contains("open")) {
        closeCompanyModal();
        return;
      }
      if (drawer.classList.contains("open")) {
        closeDrawer();
        return;
      }
    }
    if ((chartModal && chartModal.classList.contains("open")) || (reportModal && reportModal.classList.contains("open")) || (companyModal && companyModal.classList.contains("open"))) return;
    if (e.target.closest("input, textarea, select")) return;
    if (e.key === "ArrowDown" || e.key === "PageDown" || e.key === "ArrowRight") {
      e.preventDefault();
      goToSlide(curIndex + 1);
    } else if (e.key === "ArrowUp" || e.key === "PageUp" || e.key === "ArrowLeft") {
      e.preventDefault();
      goToSlide(curIndex - 1);
    }
  });

  updateActive(0);

  /* ==================== Interactive Funding Table Filters ==================== */
  document.querySelectorAll(".filter-btn[data-region]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var region = btn.getAttribute("data-region");
      var sector = btn.getAttribute("data-sector");
      document
        .querySelectorAll('.filter-btn[data-region="' + region + '"]')
        .forEach(function (b) { b.classList.toggle("active", b === btn); });

      var rows = document.querySelectorAll("#table-" + region + " tbody tr");
      rows.forEach(function (row) {
        var match = sector === "全部" || row.getAttribute("data-sector") === sector;
        row.style.display = match ? "" : "none";
      });
    });
  });

  /* ==================== Part B Topic Cluster Filter ==================== */
  document.querySelectorAll(".filter-btn[data-trend-cluster]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var targetCluster = btn.getAttribute("data-trend-cluster");
      document.querySelectorAll(".filter-btn[data-trend-cluster]").forEach(function (b) {
        b.classList.toggle("active", b === btn);
      });
      document.querySelectorAll(".trend-screen").forEach(function (sec) {
        var c = sec.getAttribute("data-trend-cluster") || "";
        var match = targetCluster === "all" || c === targetCluster;
        sec.style.display = match ? "" : "none";
      });
    });
  });

  /* ==================== Interactive Compute Map Inspector & Lens Filter ==================== */
  var computeStages = document.getElementById("computeStages");
  if (computeStages) {
    var kickerEl = document.getElementById("inspectorKicker");
    var textEl = document.getElementById("inspectorText");
    var inspectorEl = document.getElementById("computeInspector");
    var nodeBtns = [].slice.call(computeStages.querySelectorAll(".compute-node-btn"));
    nodeBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        nodeBtns.forEach(function (b) { b.classList.remove("active"); });
        btn.classList.add("active");
        kickerEl.textContent = btn.getAttribute("data-stage") + " / " + btn.getAttribute("data-title");
        textEl.textContent = btn.getAttribute("data-detail");
        inspectorEl.classList.remove("inspector-swap");
        void inspectorEl.offsetWidth;
        inspectorEl.classList.add("inspector-swap");
      });
    });

    var lensWrap = document.getElementById("computeLens");
    if (lensWrap) {
      var lensBtns = [].slice.call(lensWrap.querySelectorAll(".lens-btn"));
      lensBtns.forEach(function (lb) {
        lb.addEventListener("click", function () {
          var lens = lb.getAttribute("data-lens");
          lensBtns.forEach(function (b) { b.classList.toggle("active", b === lb); });
          if (lens === "all") {
            computeStages.classList.remove("lens-active", "china-lens");
            nodeBtns.forEach(function (n) { n.classList.remove("dimmed", "highlighted"); });
          } else {
            computeStages.classList.add("lens-active");
            computeStages.classList.toggle("china-lens", lens === "china");
            nodeBtns.forEach(function (n) {
              var tags = (n.getAttribute("data-lenses") || "").split(",");
              var hit = tags.indexOf(lens) !== -1;
              n.classList.toggle("highlighted", hit);
              n.classList.toggle("dimmed", !hit);
            });
          }
        });
      });
    }
  }

  /* ==================== Generic Interactive Chain Maps (e.g., Cybersecurity D1 & D2) ==================== */
  document.querySelectorAll("[data-chain-map]").forEach(function (mapSec) {
    var mapKey = mapSec.getAttribute("data-chain-map");
    var stagesEl = mapSec.querySelector("[data-chain-stages]");
    var kickerEl = mapSec.querySelector("[data-inspector-kicker]");
    var bodyEl = mapSec.querySelector("[data-inspector-body]");
    var inspectorEl = mapSec.querySelector("[data-chain-inspector]");
    if (!stagesEl || !kickerEl || !bodyEl || !inspectorEl) return;

    var nodeBtns = [].slice.call(stagesEl.querySelectorAll(".compute-node-btn"));
    nodeBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        nodeBtns.forEach(function (b) { b.classList.remove("active"); });
        btn.classList.add("active");
        var nIdx = parseInt(btn.getAttribute("data-node-idx"), 10);
        var entry = chainMapNodeRegistry[mapKey] && chainMapNodeRegistry[mapKey][nIdx];
        if (entry) {
          kickerEl.textContent = entry.stage + " / " + entry.title;
          bodyEl.innerHTML = renderInspectorDetailHtml(entry.node);
        }
        if (typeof enhanceGlossaryTerms === "function") {
          enhanceGlossaryTerms(inspectorEl);
        }
        inspectorEl.classList.remove("inspector-swap");
        void inspectorEl.offsetWidth;
        inspectorEl.classList.add("inspector-swap");
      });
    });

    var lensWrap = mapSec.querySelector("[data-chain-lens]");
    var regionWrap = mapSec.querySelector("[data-chain-region]");
    var isChipFilter = mapSec.getAttribute("data-chip-filter") === "1";
    if (lensWrap) {
      var lensBtns = [].slice.call(lensWrap.querySelectorAll(".lens-btn"));
      var regionBtns = regionWrap ? [].slice.call(regionWrap.querySelectorAll(".lens-btn")) : [];
      var allChips = isChipFilter ? [].slice.call(stagesEl.querySelectorAll(".cyber-chip")) : [];
      var activeLens = "all";
      var activeRegion = "all";

      function applyChainFilters() {
        if (isChipFilter) {
          var isFiltering = activeLens !== "all" || activeRegion !== "all";
          if (!isFiltering) {
            stagesEl.classList.remove("lens-active", "china-lens", "chip-filter-active");
            nodeBtns.forEach(function (n) {
              n.classList.remove("dimmed", "highlighted");
              [].slice.call(n.querySelectorAll(".tier-row")).forEach(function (rw) { rw.classList.remove("row-dim"); });
            });
            allChips.forEach(function (ch) { ch.classList.remove("chip-match", "chip-dim"); });
          } else {
            stagesEl.classList.add("lens-active", "chip-filter-active");
            stagesEl.classList.toggle("china-lens", activeRegion === "cn" || activeLens === "china");
            nodeBtns.forEach(function (n) {
              var chips = [].slice.call(n.querySelectorAll(".cyber-chip"));
              var hitCount = 0;
              chips.forEach(function (ch) {
                var isCn = ch.getAttribute("data-cn") === "1";
                var tierHit = activeLens === "all"
                  ? true
                  : (activeLens === "china" ? isCn : ch.getAttribute("data-tier") === activeLens);
                var regionHit = activeRegion === "all"
                  ? true
                  : (activeRegion === "cn" ? isCn : !isCn);
                var hit = tierHit && regionHit;
                ch.classList.toggle("chip-match", hit);
                ch.classList.toggle("chip-dim", !hit);
                if (hit) hitCount++;
              });
              [].slice.call(n.querySelectorAll(".tier-row")).forEach(function (rw) {
                var rowHits = rw.querySelectorAll(".cyber-chip.chip-match").length;
                rw.classList.toggle("row-dim", rowHits === 0);
              });
              n.classList.toggle("highlighted", hitCount > 0);
              n.classList.toggle("dimmed", hitCount === 0);
            });
          }
        } else {
          if (activeLens === "all") {
            stagesEl.classList.remove("lens-active", "china-lens");
            nodeBtns.forEach(function (n) { n.classList.remove("dimmed", "highlighted"); });
          } else {
            stagesEl.classList.add("lens-active");
            stagesEl.classList.toggle("china-lens", activeLens === "china");
            nodeBtns.forEach(function (n) {
              var tags = (n.getAttribute("data-lenses") || "").split(",");
              var hit = tags.indexOf(activeLens) !== -1;
              n.classList.toggle("highlighted", hit);
              n.classList.toggle("dimmed", !hit);
            });
          }
        }
      }

      lensBtns.forEach(function (lb) {
        lb.addEventListener("click", function () {
          activeLens = lb.getAttribute("data-lens");
          lensBtns.forEach(function (b) { b.classList.toggle("active", b === lb); });
          applyChainFilters();
        });
      });

      regionBtns.forEach(function (rb) {
        rb.addEventListener("click", function () {
          activeRegion = rb.getAttribute("data-region");
          regionBtns.forEach(function (b) { b.classList.toggle("active", b === rb); });
          applyChainFilters();
        });
      });
    }

    /* Company Commercial Profile Modal Trigger (D1 clickable chips) */
    var profChips = [].slice.call(stagesEl.querySelectorAll(".cyber-chip.has-profile"));
    if (profChips.length && data.companyProfiles) {
      profChips.forEach(function (chip) {
        function handleChipOpen(e) {
          e.stopPropagation();
          e.preventDefault();
          var key = chip.getAttribute("data-profile-key");
          var sIdx = parseInt(chip.getAttribute("data-sector-idx"), 10);
          var entry = chainMapNodeRegistry[mapKey] && chainMapNodeRegistry[mapKey][sIdx];
          openCompanyProfileModal(key, entry);
        }
        chip.addEventListener("click", handleChipOpen);
        chip.addEventListener("keydown", function (e) {
          if (e.key === "Enter" || e.key === " ") handleChipOpen(e);
        });
      });
    }
  });

  var companyModalEl = null;
  var TIER_LABELS = {
    legacy: "传统网安平台",
    bigtech: "大厂与模型实验室",
    ainative: "独立 AI 原生初创"
  };

  function ensureCompanyProfileModal() {
    if (companyModalEl) return companyModalEl;
    companyModalEl = document.createElement("div");
    companyModalEl.id = "companyProfileModal";
    companyModalEl.className = "cp-modal";
    companyModalEl.setAttribute("role", "dialog");
    companyModalEl.setAttribute("aria-modal", "true");
    companyModalEl.setAttribute("aria-hidden", "true");
    companyModalEl.innerHTML =
      '<div class="cp-backdrop" data-cp-close></div>' +
      '<div class="cp-dialog">' +
        '<div class="cp-head">' +
          '<div class="cp-head-meta">' +
            '<span class="cp-tier-pill" data-cp-tier></span>' +
            '<span class="cp-region-pill" data-cp-region></span>' +
            '<span class="cp-sector-pill" data-cp-sector></span>' +
          "</div>" +
          '<button type="button" class="cp-close" data-cp-close aria-label="关闭档案">×</button>' +
        "</div>" +
        '<h3 class="cp-name" data-cp-name></h3>' +
        '<div class="cp-headline" data-cp-headline></div>' +
        '<dl class="cp-rows" data-cp-rows></dl>' +
        '<div class="cp-peers" data-cp-peers></div>' +
      "</div>";
    document.body.appendChild(companyModalEl);

    [].slice.call(companyModalEl.querySelectorAll("[data-cp-close]")).forEach(function (el) {
      el.addEventListener("click", closeCompanyProfileModal);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && companyModalEl.classList.contains("open")) {
        closeCompanyProfileModal();
      }
    });
    return companyModalEl;
  }

  function closeCompanyProfileModal() {
    if (!companyModalEl) return;
    companyModalEl.classList.remove("open");
    companyModalEl.setAttribute("aria-hidden", "true");
  }

  function openCompanyProfileModal(profileKey, sectorEntry) {
    var prof = data.companyProfiles && data.companyProfiles[profileKey];
    if (!prof) return;
    var modal = ensureCompanyProfileModal();
    var tierEl = modal.querySelector("[data-cp-tier]");
    var regEl = modal.querySelector("[data-cp-region]");
    var secEl = modal.querySelector("[data-cp-sector]");
    var nameEl = modal.querySelector("[data-cp-name]");
    var headEl = modal.querySelector("[data-cp-headline]");
    var rowsEl = modal.querySelector("[data-cp-rows]");
    var peersEl = modal.querySelector("[data-cp-peers]");

    tierEl.innerHTML = '<i class="tier-dot tier-' + esc(prof.tier || "legacy") + '"></i>' + esc(TIER_LABELS[prof.tier] || "代表玩家");
    regEl.textContent = prof.region || "";
    secEl.textContent = sectorEntry ? sectorEntry.title : "";
    secEl.style.display = sectorEntry ? "" : "none";
    nameEl.textContent = prof.name;
    headEl.textContent = prof.headline || "";

    var rows = [
      { label: "基础信息", text: prof.basics },
      { label: "产品与技术", text: prof.product },
      { label: "商业化进展", text: prof.commercial },
      { label: "AI 时代看点", text: prof.aiAngle }
    ];
    rowsEl.innerHTML = rows
      .filter(function (r) { return !!r.text; })
      .map(function (r) {
        return '<div class="cp-row"><dt>' + esc(r.label) + '</dt><dd class="cp-row-text">' + renderInline(r.text) + "</dd></div>";
      })
      .join("");

    if (sectorEntry && sectorEntry.node && sectorEntry.node.players) {
      var peerHtml = sectorEntry.node.players
        .map(function (pl) {
          var k = pl.profileKey || pl.name;
          if (!data.companyProfiles[k]) return "";
          var active = k === profileKey ? " active" : "";
          return '<button type="button" class="cp-peer-btn' + active + '" data-peer-key="' + esc(k) + '"><i class="tier-dot tier-' + esc(pl.tier || "legacy") + '"></i>' + esc(pl.name) + "</button>";
        })
        .join("");
      if (peerHtml) {
        peersEl.innerHTML = '<span class="cp-peers-label">同赛道代表公司</span><div class="cp-peers-list">' + peerHtml + "</div>";
        peersEl.style.display = "";
        [].slice.call(peersEl.querySelectorAll("[data-peer-key]")).forEach(function (btn) {
          btn.addEventListener("click", function () {
            openCompanyProfileModal(btn.getAttribute("data-peer-key"), sectorEntry);
          });
        });
      } else {
        peersEl.style.display = "none";
      }
    } else {
      peersEl.style.display = "none";
    }

    if (typeof enhanceGlossaryTerms === "function") {
      enhanceGlossaryTerms(modal);
    }
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
  }

  /* ==================== Interactive Collapsible Accordion Cards (D3 / D4) ==================== */
  document.querySelectorAll("[data-acc-group]").forEach(function (group) {
    var cards = [].slice.call(group.querySelectorAll(".acc-card"));
    var allBtn = group.querySelector("[data-acc-toggle-all]");

    function syncAllBtn() {
      if (!allBtn || !cards.length) return;
      var allOpen = cards.every(function (c) { return c.classList.contains("is-open"); });
      allBtn.textContent = allOpen ? "收起全部" : "展开全部";
    }

    function syncCardState(card, open) {
      card.classList.toggle("is-open", open);
      var t = card.querySelector(".acc-trigger");
      if (t) t.setAttribute("aria-expanded", open ? "true" : "false");
      var txt = card.querySelector(".acc-toggle-text");
      if (txt) txt.textContent = open ? "收起" : "展开";
    }

    cards.forEach(function (card) {
      var trig = card.querySelector(".acc-trigger");
      if (!trig) return;
      trig.addEventListener("click", function () {
        var next = !card.classList.contains("is-open");
        syncCardState(card, next);
        syncAllBtn();
      });
    });

    if (allBtn) {
      syncAllBtn();
      allBtn.addEventListener("click", function () {
        var allOpen = cards.every(function (c) { return c.classList.contains("is-open"); });
        var next = !allOpen;
        cards.forEach(function (c) { syncCardState(c, next); });
        syncAllBtn();
      });
    }
  });

  /* ==================== Interactive D3 US-China Lens Filter ==================== */
  document.querySelectorAll("[data-d3-slide]").forEach(function (sec) {
    var btns = [].slice.call(sec.querySelectorAll("[data-d3-lens]"));
    var items = [].slice.call(sec.querySelectorAll("[data-lens-item]"));
    btns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var lens = btn.getAttribute("data-d3-lens");
        btns.forEach(function (b) { b.classList.toggle("active", b === btn); });
        items.forEach(function (el) {
          if (lens === "all") {
            el.classList.remove("lens-dim", "lens-hit");
          } else {
            var hit = el.getAttribute("data-lens-item") === lens;
            el.classList.toggle("lens-hit", hit);
            el.classList.toggle("lens-dim", !hit);
          }
        });
      });
    });
  });

  /* ==================== Interactive D4 Frontier Lab Selector & View Filter ==================== */
  document.querySelectorAll("[data-d4-slide]").forEach(function (sec) {
    var progData = data.maps && data.maps.aiSecurityPrograms && data.maps.aiSecurityPrograms.labPrograms;
    var progBtns = [].slice.call(sec.querySelectorAll("[data-prog-idx]"));
    var inspectorEl = sec.querySelector("[data-prog-inspector]");
    var kickerEl = sec.querySelector("[data-prog-kicker]");
    var bodyEl = sec.querySelector("[data-prog-body]");
    if (progData && progBtns.length && inspectorEl && kickerEl && bodyEl) {
      progBtns.forEach(function (btn) {
        btn.addEventListener("click", function () {
          var idx = parseInt(btn.getAttribute("data-prog-idx"), 10);
          var pr = progData[idx];
          if (!pr) return;
          progBtns.forEach(function (b) { b.classList.toggle("active", b === btn); });
          kickerEl.textContent = pr.name + (pr.launched ? " · " + pr.launched : "") + (pr.tag ? " / " + pr.tag : "");
          bodyEl.innerHTML = renderInspectorDetailHtml(pr);
          if (typeof enhanceGlossaryTerms === "function") {
            enhanceGlossaryTerms(inspectorEl);
          }
          inspectorEl.classList.remove("inspector-swap");
          void inspectorEl.offsetWidth;
          inspectorEl.classList.add("inspector-swap");
        });
      });
    }

    var viewBtns = [].slice.call(sec.querySelectorAll("[data-d4-lens]"));
    var blocks = [].slice.call(sec.querySelectorAll("[data-d4-block]"));
    viewBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var mode = btn.getAttribute("data-d4-lens");
        viewBtns.forEach(function (b) { b.classList.toggle("active", b === btn); });
        blocks.forEach(function (blk) {
          var kind = blk.getAttribute("data-d4-block");
          blk.style.display = (mode === "all" || mode === kind) ? "" : "none";
        });
      });
    });
  });

  /* ==================== Interactive Panorama Map Lens (D1) ==================== */
  var panoLensWrap = document.getElementById("panoramaLens");
  var panoBoard = document.getElementById("panoramaBoard");
  if (panoLensWrap && panoBoard) {
    var pLensBtns = [].slice.call(panoLensWrap.querySelectorAll(".lens-btn"));
    var pChips = [].slice.call(panoBoard.querySelectorAll(".pano-chip"));
    pLensBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var mode = btn.getAttribute("data-plens");
        pLensBtns.forEach(function (b) { b.classList.toggle("active", b === btn); });
        panoBoard.classList.toggle("lens-filter-active", mode !== "all");
        pChips.forEach(function (ch) {
          if (mode === "all") {
            ch.classList.remove("dimmed", "match");
          } else {
            var hit = ch.getAttribute("data-" + mode) === "1";
            ch.classList.toggle("match", hit);
            ch.classList.toggle("dimmed", !hit);
          }
        });
      });
    });
  }

  /* ==================== Interactive B3 Value-Chain Hover Sync ==================== */
  document.querySelectorAll(".vc-svg").forEach(function (svg) {
    var segs = [].slice.call(svg.querySelectorAll("[data-vc-idx]"));
    function setHover(idx) {
      if (idx == null) {
        svg.classList.remove("has-hover");
        segs.forEach(function (el) { el.classList.remove("is-active"); });
      } else {
        svg.classList.add("has-hover");
        segs.forEach(function (el) {
          el.classList.toggle("is-active", el.getAttribute("data-vc-idx") === String(idx));
        });
      }
    }
    segs.forEach(function (el) {
      el.addEventListener("mouseenter", function () { setHover(el.getAttribute("data-vc-idx")); });
      el.addEventListener("mouseleave", function () { setHover(null); });
    });
  });

  /* ==================== Click-to-Zoom Unified Lightbox (SVG + Original PNG/JPG/GIF) ==================== */
  var chartModal = document.createElement("div");
  chartModal.className = "chart-modal";
  chartModal.id = "chartModal";
  chartModal.setAttribute("role", "dialog");
  chartModal.setAttribute("aria-modal", "true");
  chartModal.setAttribute("aria-hidden", "true");
  chartModal.innerHTML =
    '<div class="chart-modal-panel">' +
      '<div class="chart-modal-bar">' +
        '<div class="chart-modal-title" id="cmTitle">图表放大查看</div>' +
        '<div class="chart-modal-controls">' +
          '<a class="cm-btn cm-src" id="cmSourceLink" href="#" target="_blank" rel="noopener noreferrer" style="display:none">原图出处 ↗</a>' +
          '<button type="button" class="cm-btn" id="cmZoomOut" aria-label="缩小">−</button>' +
          '<button type="button" class="cm-btn" id="cmZoomReset" aria-label="重置缩放">100%</button>' +
          '<button type="button" class="cm-btn" id="cmZoomIn" aria-label="放大">+</button>' +
          '<button type="button" class="cm-btn close" id="cmClose" aria-label="关闭">✕</button>' +
        "</div>" +
      "</div>" +
      '<div class="chart-modal-viewport" id="cmViewport">' +
        '<div class="chart-modal-stage" id="cmStage"></div>' +
      "</div>" +
      '<div class="chart-modal-tip" id="cmTip">支持自由缩放与拖动 · 手机端可左右滑动或双指缩放 · 点击空白处或按 Esc 关闭</div>' +
    "</div>";
  document.body.appendChild(chartModal);

  var cmTitle = document.getElementById("cmTitle");
  var cmStage = document.getElementById("cmStage");
  var cmViewport = document.getElementById("cmViewport");
  var cmZoomReset = document.getElementById("cmZoomReset");
  var cmSourceLink = document.getElementById("cmSourceLink");
  var cmScale = 1;
  var cmBaseWidth = 960;

  function applyCmScale(nextScale) {
    cmScale = Math.max(0.5, Math.min(3.0, nextScale));
    var px = Math.round(cmBaseWidth * cmScale);
    cmStage.style.width = px + "px";
    cmStage.style.minWidth = px + "px";
    cmZoomReset.textContent = Math.round(cmScale * 100) + "%";
  }

  function openChartModal(svgEl, titleText) {
    var clone = svgEl.cloneNode(true);
    clone.querySelectorAll("[id]").forEach(function (el) { el.removeAttribute("id"); });
    cmStage.innerHTML = "";
    cmStage.appendChild(clone);
    cmTitle.textContent = titleText || "图表放大查看";
    cmSourceLink.style.display = "none";

    var vb = (svgEl.getAttribute("viewBox") || "").trim().split(/\s+/);
    var naturalW = vb.length === 4 ? parseFloat(vb[2]) : 960;
    var isMobile = window.innerWidth <= 900;
    cmBaseWidth = isMobile
      ? Math.max(Math.round(naturalW * 1.18), naturalW >= 800 ? 1120 : (naturalW >= 500 ? 700 : 540))
      : Math.min(1220, Math.max(Math.round(naturalW * 1.1), window.innerWidth * 0.78));
    applyCmScale(1);

    chartModal.classList.add("open");
    chartModal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    cmViewport.scrollLeft = 0;
    cmViewport.scrollTop = 0;
  }

  function openImageModal(src, caption, sourceUrl) {
    var img = document.createElement("img");
    img.src = src;
    img.alt = caption || "原图放大查看";
    img.className = "cm-orig-img";
    cmStage.innerHTML = "";
    cmStage.appendChild(img);
    cmTitle.textContent = caption || "原图放大查看";
    if (sourceUrl) {
      cmSourceLink.href = sourceUrl;
      cmSourceLink.style.display = "";
    } else {
      cmSourceLink.style.display = "none";
    }

    var isMobile = window.innerWidth <= 900;
    cmBaseWidth = isMobile ? Math.max(960, window.innerWidth * 2.2) : Math.min(1240, window.innerWidth * 0.82);
    applyCmScale(1);

    chartModal.classList.add("open");
    chartModal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    cmViewport.scrollLeft = 0;
    cmViewport.scrollTop = 0;
  }

  function closeChartModal() {
    chartModal.classList.remove("open");
    chartModal.setAttribute("aria-hidden", "true");
    if ((!reportModal || !reportModal.classList.contains("open")) && (!companyModal || !companyModal.classList.contains("open"))) {
      document.body.style.overflow = "";
    }
  }

  document.getElementById("cmZoomIn").addEventListener("click", function () { applyCmScale(cmScale + 0.25); });
  document.getElementById("cmZoomOut").addEventListener("click", function () { applyCmScale(cmScale - 0.25); });
  cmZoomReset.addEventListener("click", function () { applyCmScale(1); });
  document.getElementById("cmClose").addEventListener("click", closeChartModal);
  chartModal.addEventListener("click", function (e) {
    if (e.target === chartModal) closeChartModal();
  });

  // Attach click-to-zoom to every SVG chart box across Part A, B, C
  document.querySelectorAll(".chart-box").forEach(function (box) {
    var svg = box.querySelector("svg");
    if (!svg) return;
    box.classList.add("zoomable");
    var hint = document.createElement("span");
    hint.className = "chart-zoom-hint";
    hint.textContent = "⤢ 放大查看";
    box.appendChild(hint);

    box.addEventListener("click", function () {
      var label =
        svg.getAttribute("aria-label") ||
        (box.closest(".screen") && box.closest(".screen").getAttribute("data-nav-title")) ||
        "图表放大查看";
      openChartModal(svg, label);
    });
  });

  /* ==================== Full Report Reader Overlay (Part B Longform + Original Figures) ==================== */
  var reportModal = document.createElement("div");
  reportModal.className = "reader-modal";
  reportModal.id = "reportReaderModal";
  reportModal.setAttribute("role", "dialog");
  reportModal.setAttribute("aria-modal", "true");
  reportModal.setAttribute("aria-hidden", "true");
  reportModal.innerHTML =
    '<div class="reader-panel">' +
      '<div class="reader-topbar">' +
        '<div class="reader-meta" id="rrMeta"></div>' +
        '<div class="reader-actions">' +
          '<a class="cm-btn" id="rrOrigLink" href="#" target="_blank" rel="noopener noreferrer" style="display:none">原报告链接 ↗</a>' +
          '<button type="button" class="cm-btn close" id="rrClose" aria-label="关闭">✕ 关闭</button>' +
        "</div>" +
      "</div>" +
      '<div class="reader-scroll" id="rrBody"></div>' +
    "</div>";
  document.body.appendChild(reportModal);

  var rrMeta = document.getElementById("rrMeta");
  var rrOrigLink = document.getElementById("rrOrigLink");
  var rrBody = document.getElementById("rrBody");

  function openReportModal(reportId) {
    var item = reportsById[reportId];
    if (!item || !isAllowedItem(item)) return;

    var isConf = item.confidential === true || item.visibility === "internal";
    var cluster = item.cluster || item.topicCluster || "";
    rrMeta.innerHTML =
      '<span class="code-stamp">' + esc(item.code) + "</span>" +
      '<span class="rr-org">' + esc(item.org) + "</span>" +
      (cluster ? '<span class="sector-chip">' + esc(cluster) + "</span>" : "") +
      (item.publishDate ? '<span class="rr-date">' + esc(item.publishDate) + "</span>" : "") +
      (isConf ? '<span class="conf-badge">内部研讨 · 请勿外传</span>' : "");

    var primaryUrl = item.reportUrl || (item.sources && item.sources[0] && item.sources[0].url) || "";
    if (primaryUrl) {
      rrOrigLink.href = primaryUrl;
      rrOrigLink.style.display = "";
    } else {
      rrOrigLink.style.display = "none";
    }

    var allFigs = item.figures || [];
    var usedFigIndices = {};

    function renderReaderPara(p) {
      var trimmed = String(p || "").trim();
      if (trimmed.indexOf("| ---") !== -1 || trimmed.indexOf("|---") !== -1) {
        // Parse compact single-line or multi-line Markdown pipe table into a clean HTML table
        var rows = trimmed
          .replace(/\|\s*\|/g, "|\n|")
          .split(/\n+/)
          .map(function (r) { return r.trim(); })
          .filter(function (r) { return r.indexOf("|") !== -1; });
        var dataRows = rows.filter(function (r) {
          return !/^\|[\s\-:|]+\|$/.test(r);
        });
        if (dataRows.length >= 2) {
          var parseCells = function (rowStr) {
            return rowStr.replace(/^\|/, "").replace(/\|$/, "").split("|").map(function (c) { return c.trim(); });
          };
          var headCells = parseCells(dataRows[0]).map(function (c) { return "<th>" + esc(c) + "</th>"; }).join("");
          var bodyRows = dataRows.slice(1).map(function (r) {
            return "<tr>" + parseCells(r).map(function (c) { return "<td>" + esc(c) + "</td>"; }).join("") + "</tr>";
          }).join("");
          return '<div class="rr-table-wrap"><table class="rr-table"><thead><tr>' + headCells + "</tr></thead><tbody>" + bodyRows + "</tbody></table></div>";
        }
      }
      return "<p>" + renderReaderInline(p) + "</p>";
    }

    var sectionsHtml = (item.sections || [])
      .map(function (sec, sIdx) {
        var bodyHtml = "";
        if (sec.blocks && sec.blocks.length) {
          var i = 0;
          while (i < sec.blocks.length) {
            var b = sec.blocks[i];
            if (b.type === "bullet") {
              var lis = [];
              while (i < sec.blocks.length && sec.blocks[i].type === "bullet") {
                lis.push("<li>" + renderReaderInline(sec.blocks[i].text) + "</li>");
                i++;
              }
              bodyHtml += '<ul class="clean-list">' + lis.join("") + "</ul>";
              continue;
            }
            if (b.type === "figure") {
              var figCards = [];
              while (i < sec.blocks.length && sec.blocks[i].type === "figure") {
                var fIdx = sec.blocks[i].figIndex;
                if (allFigs[fIdx]) {
                  usedFigIndices[fIdx] = true;
                  figCards.push(renderFigureCard(allFigs[fIdx], fIdx, false));
                }
                i++;
              }
              if (figCards.length) {
                bodyHtml += '<div class="orig-fig-grid rr-inline-figs ' + (figCards.length === 1 ? "single" : "") + '">' + figCards.join("") + "</div>";
              }
              continue;
            }
            if (b.type === "link-fig") {
              bodyHtml +=
                '<div class="rr-link-fig">' +
                  '<div class="rr-link-fig-meta">' +
                    '<span class="rr-link-fig-tag">原文交互图</span>' +
                    '<span class="rr-link-fig-title">' + esc(b.title || "查看原文图表") + "</span>" +
                  "</div>" +
                  (b.url ? '<a class="rr-link-fig-btn" href="' + esc(b.url) + '" target="_blank" rel="noopener noreferrer">查看官网交互图 ↗</a>' : "") +
                "</div>";
            } else if (b.type === "subhead") {
              bodyHtml += '<h4 class="rr-subhead">' + esc(b.text) + "</h4>";
            } else if (b.type === "quote") {
              bodyHtml += '<blockquote class="rr-quote">' + renderReaderInline(b.text) + "</blockquote>";
            } else if (b.type === "table") {
              var ths = (b.headers || []).map(function (c) { return "<th>" + renderReaderInline(c) + "</th>"; }).join("");
              var trs = (b.rows || []).map(function (row) {
                return "<tr>" + row.map(function (c) { return "<td>" + renderReaderInline(c) + "</td>"; }).join("") + "</tr>";
              }).join("");
              bodyHtml += '<div class="rr-table-wrap"><table class="rr-table"><thead><tr>' + ths + "</tr></thead><tbody>" + trs + "</tbody></table></div>";
            } else if (b.type === "p") {
              bodyHtml += renderReaderPara(b.text);
            }
            i++;
          }
        } else {
          var paras = (sec.paragraphs || []).map(renderReaderPara).join("");
          var bullets = sec.bullets && sec.bullets.length
            ? '<ul class="clean-list">' + sec.bullets.map(function (b) { return "<li>" + esc(b) + "</li>"; }).join("") + "</ul>"
            : "";
          var callout = sec.callout ? '<div class="rr-callout">' + esc(sec.callout) + "</div>" : "";
          var inlineFigs = [];
          if (sec.figureRefs && sec.figureRefs.length) {
            sec.figureRefs.forEach(function (fIdx) {
              if (allFigs[fIdx]) {
                usedFigIndices[fIdx] = true;
                inlineFigs.push(renderFigureCard(allFigs[fIdx], fIdx, false));
              }
            });
          }
          if (sec.figures && sec.figures.length) {
            sec.figures.forEach(function (f, fi) {
              inlineFigs.push(renderFigureCard(f, fi, false));
            });
          }
          var figBlock = inlineFigs.length
            ? '<div class="orig-fig-grid ' + (inlineFigs.length === 1 ? "single" : "") + '">' + inlineFigs.join("") + "</div>"
            : "";
          bodyHtml = paras + bullets + callout + figBlock;
        }

        return (
          '<section class="rr-section">' +
            '<h3><span class="rr-sec-idx">' + (sIdx < 9 ? "0" : "") + (sIdx + 1) + "</span>" + esc(sec.heading) + "</h3>" +
            bodyHtml +
          "</section>"
        );
      })
      .join("");

    // Render any remaining original figures not placed inline inside sections[]
    var remainingFigs = [];
    allFigs.forEach(function (f, idx) {
      if (!usedFigIndices[idx]) remainingFigs.push(renderFigureCard(f, idx, false));
    });
    var galleryHtml = remainingFigs.length
      ? '<section class="rr-section"><h3><span class="rr-sec-idx">FIG</span>原报告完整图表</h3><div class="orig-fig-grid">' + remainingFigs.join("") + "</div></section>"
      : "";

    var episodesHtml = item.episodes && item.episodes.length
      ? '<section class="rr-section"><h3><span class="rr-sec-idx">POD</span>高价值播客索引</h3>' + renderPodcastIndex(item.episodes) + "</section>"
      : "";

    var editorNoteHtml = item.editorNote
      ? '<div class="rr-editor-note"><b>极短点评</b><p>' + esc(item.editorNote) + "</p></div>"
      : "";

    var postCmtsHtml = renderCommentaries(item.postCommentaries, "reader-" + item.id, "外部观点与讨论");

    var emptyNotice = !sectionsHtml && !galleryHtml && !episodesHtml && isPreviewMode
      ? '<div class="rr-empty">正文待补 · 等待月报写入完整编译与原图资源</div>'
      : "";

    rrBody.innerHTML =
      '<div class="rr-container">' +
        '<h2 class="rr-title">' + esc(item.title) + "</h2>" +
        (item.reportTitle ? '<div class="rr-subtitle">' + esc(item.reportTitle) + "</div>" : "") +
        (item.quote ? '<div class="rr-thesis">' + esc(item.quote) + "</div>" : "") +
        editorNoteHtml +
        sectionsHtml +
        galleryHtml +
        episodesHtml +
        emptyNotice +
        postCmtsHtml +
        renderSources(item.sources, "事实来源", "fact") +
      "</div>";

    if (typeof enhanceGlossaryTerms === "function") {
      enhanceGlossaryTerms(rrBody, ".rr-section, .rr-thesis");
    }

    reportModal.classList.add("open");
    reportModal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    rrBody.scrollTop = 0;
  }

  function closeReportModal() {
    reportModal.classList.remove("open");
    reportModal.setAttribute("aria-hidden", "true");
    if ((!chartModal || !chartModal.classList.contains("open")) && (!companyModal || !companyModal.classList.contains("open"))) {
      document.body.style.overflow = "";
    }
  }

  document.getElementById("rrClose").addEventListener("click", closeReportModal);
  reportModal.addEventListener("click", function (e) {
    if (e.target === reportModal) closeReportModal();
  });

  /* ==================== Company Deep-Dive Drawer (Part C Deal Profiles) ==================== */
  var companyModal = document.createElement("div");
  companyModal.className = "reader-modal";
  companyModal.id = "companyModal";
  companyModal.setAttribute("role", "dialog");
  companyModal.setAttribute("aria-modal", "true");
  companyModal.setAttribute("aria-hidden", "true");
  companyModal.innerHTML =
    '<div class="reader-panel compact">' +
      '<div class="reader-topbar">' +
        '<div class="reader-meta" id="coMeta"></div>' +
        '<div class="reader-actions">' +
          '<a class="cm-btn" id="coSrcLink" href="#" target="_blank" rel="noopener noreferrer" style="display:none">一手信源 ↗</a>' +
          '<button type="button" class="cm-btn close" id="coClose" aria-label="关闭">✕ 关闭</button>' +
        "</div>" +
      "</div>" +
      '<div class="reader-scroll" id="coBody"></div>' +
    "</div>";
  document.body.appendChild(companyModal);

  var coMeta = document.getElementById("coMeta");
  var coSrcLink = document.getElementById("coSrcLink");
  var coBody = document.getElementById("coBody");

  function openCompanyModal(dealKey) {
    var d = dealsProfileRegistry[dealKey];
    if (!d || !d.profile) return;
    var p = d.profile;
    var stageLabel = p.stageType === "zero-to-one" ? "从 0 到 1 新公司" : "已有融资公司";

    coMeta.innerHTML =
      '<span class="code-stamp">' + esc(d.sector) + "</span>" +
      '<span class="rr-org">' + esc(d.round + " · " + d.amount) + "</span>" +
      '<span class="sector-chip">' + esc(stageLabel) + "</span>";

    if (d.sourceUrl) {
      coSrcLink.href = d.sourceUrl;
      coSrcLink.style.display = "";
    } else {
      coSrcLink.style.display = "none";
    }

    var fieldDefs = p.stageType === "zero-to-one"
      ? [
          ["业务本质（干什么）", p.summary],
          ["商业模式与创新点", p.businessModel],
          ["技术路线与故事", p.techRoute],
          ["创始团队背景", p.founders],
          ["领投方与关注点", p.investorFocus || d.investors],
          ["相关评述", p.commentary]
        ]
      : [
          ["公司定位", p.summary],
          ["融资前成绩", p.priorMetrics],
          ["最新进展与成果", p.latestProgress],
          ["本轮资金用途", p.useOfFunds],
          ["竞争环境变化", p.competition],
          ["投资方与背书", p.investorFocus || d.investors],
          ["外部评述", p.commentary]
        ];

    var rowsHtml = fieldDefs
      .filter(function (row) { return row[1] || isPreviewMode; })
      .map(function (row) {
        var val = row[1] ? renderInline(row[1]) : '<span class="preview-mini-slot">待补</span>';
        return "<tr><td>" + esc(row[0]) + "</td><td>" + val + "</td></tr>";
      })
      .join("");

    coBody.innerHTML =
      '<div class="rr-container">' +
        '<h2 class="rr-title">' + esc(d.company) + "</h2>" +
        '<div class="rr-subtitle">' + esc(d.date + " · " + d.round + " · " + d.amount + (d.valuation ? " · 估值 " + d.valuation : "")) + "</div>" +
        '<table class="case-table co-profile-table"><tbody>' + rowsHtml + "</tbody></table>" +
      "</div>";

    if (typeof enhanceGlossaryTerms === "function") {
      enhanceGlossaryTerms(coBody, ".co-profile-table");
    }

    companyModal.classList.add("open");
    companyModal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    coBody.scrollTop = 0;
  }

  function closeCompanyModal() {
    companyModal.classList.remove("open");
    companyModal.setAttribute("aria-hidden", "true");
    if ((!chartModal || !chartModal.classList.contains("open")) && (!reportModal || !reportModal.classList.contains("open"))) {
      document.body.style.overflow = "";
    }
  }

  document.getElementById("coClose").addEventListener("click", closeCompanyModal);
  companyModal.addEventListener("click", function (e) {
    if (e.target === companyModal) closeCompanyModal();
  });

  /* ==================== Delegated Interactive Clicks (Commentaries, Reports, Deals, Original Images) ==================== */
  document.addEventListener("click", function (e) {
    // 1. Commentary stance/channel filter pills
    var cmtBtn = e.target.closest(".cmt-filter-btn");
    if (cmtBtn) {
      var flt = cmtBtn.getAttribute("data-cmt-filter") || cmtBtn.getAttribute("data-cmt-type") || "all";
      var sec = cmtBtn.closest(".cmt-section");
      if (sec) {
        sec.querySelectorAll(".cmt-filter-btn").forEach(function (b) { b.classList.toggle("active", b === cmtBtn); });
        var visibleCount = 0;
        sec.querySelectorAll(".cmt-card").forEach(function (card) {
          var match = false;
          if (flt === "all") match = true;
          else if (flt.indexOf("stance:") === 0) match = card.getAttribute("data-cmt-stance") === flt.slice(7);
          else if (flt.indexOf("type:") === 0) match = card.getAttribute("data-cmt-type") === flt.slice(5);
          else match = card.getAttribute("data-cmt-type") === flt;
          card.style.display = match ? "" : "none";
          if (match) visibleCount++;
        });
        var grid = sec.querySelector(".cmt-grid");
        if (grid) {
          grid.className = "cmt-grid cnt-" + Math.max(1, Math.min(visibleCount, 6));
        }
      }
      return;
    }

    // 2. Open Full Report Reader (or jump to slide if summary-only)
    var repBtn = e.target.closest("[data-open-report]");
    if (repBtn) {
      var repId = repBtn.getAttribute("data-open-report");
      var repItem = reportsById[repId];
      if (repItem && (hasFullReportContent(repItem) || isPreviewMode)) {
        openReportModal(repId);
      } else {
        var targetSec = document.getElementById(repId);
        if (targetSec) targetSec.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth" });
      }
      return;
    }

    // 3. Open Company Profile Deep-Dive
    var dealBtn = e.target.closest("[data-open-deal]");
    if (dealBtn) {
      openCompanyModal(dealBtn.getAttribute("data-open-deal"));
      return;
    }

    // 4. Zoom any Original Figure Image (PNG / JPG / GIF)
    var imgBox = e.target.closest(".zoomable-img");
    if (imgBox) {
      openImageModal(
        imgBox.getAttribute("data-img-src"),
        imgBox.getAttribute("data-img-caption"),
        imgBox.getAttribute("data-img-source")
      );
      return;
    }
  });

  /* ==================== Interactive Collapsible Detail Drawers + Global Mode Toggle ==================== */
  var foldBlocks = [].slice.call(document.querySelectorAll(".fold-block"));

  function setFoldState(block, open) {
    block.setAttribute("data-fold", open ? "open" : "closed");
    var btn = block.querySelector(".fold-trigger");
    var icon = block.querySelector(".fold-icon");
    var state = block.querySelector(".fold-state");
    if (btn) btn.setAttribute("aria-expanded", open ? "true" : "false");
    if (icon) icon.textContent = open ? "−" : "+";
    if (state) state.textContent = open ? "收起" : "展开";
  }

  foldBlocks.forEach(function (block) {
    var btn = block.querySelector(".fold-trigger");
    if (!btn) return;
    btn.addEventListener("click", function () {
      var isOpen = block.getAttribute("data-fold") === "open";
      setFoldState(block, !isOpen);
      syncGlobalFoldButton();
    });
  });

  // Inject compact global toggle button in Topbar before slide counter
  var globalFoldBtn = null;
  var topbarCounter = document.querySelector(".topbar .counter");
  if (topbarCounter && foldBlocks.length) {
    globalFoldBtn = document.createElement("button");
    globalFoldBtn.type = "button";
    globalFoldBtn.className = "fold-all-btn";
    globalFoldBtn.textContent = "+ 全部展开";
    globalFoldBtn.setAttribute("aria-pressed", "false");
    topbarCounter.parentNode.insertBefore(globalFoldBtn, topbarCounter);

    globalFoldBtn.addEventListener("click", function () {
      var anyClosed = foldBlocks.some(function (b) { return b.getAttribute("data-fold") !== "open"; });
      foldBlocks.forEach(function (b) { setFoldState(b, anyClosed); });
      syncGlobalFoldButton();
    });
  }

  function syncGlobalFoldButton() {
    if (!globalFoldBtn) return;
    var allOpen = foldBlocks.every(function (b) { return b.getAttribute("data-fold") === "open"; });
    globalFoldBtn.textContent = allOpen ? "− 极简视图" : "+ 全部展开";
    globalFoldBtn.classList.toggle("active", allOpen);
    globalFoldBtn.setAttribute("aria-pressed", allOpen ? "true" : "false");
  }

  /* ==================== Subtle Cursor Light Sheen on Cards ==================== */
  if (!prefersReducedMotion) {
    document.querySelectorAll(".card").forEach(function (card) {
      card.addEventListener("mousemove", function (e) {
        var r = card.getBoundingClientRect();
        card.style.setProperty("--mx", (e.clientX - r.left).toFixed(1) + "px");
        card.style.setProperty("--my", (e.clientY - r.top).toFixed(1) + "px");
      });
    });
  }

  /* ==================== 3D Rotating Fibonacci Cobalt Dot-Sphere (Cover Art) ==================== */
  var canvas = document.getElementById("halftoneCanvas");
  if (canvas && canvas.getContext) {
    var ctx = canvas.getContext("2d");
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var size = 680;
    canvas.width = size * dpr;
    canvas.height = size * dpr;
    ctx.scale(dpr, dpr);

    // Build 520 evenly distributed points on a 3D unit sphere (Fibonacci lattice)
    var pts = [];
    var count = 520;
    var golden = Math.PI * (3 - Math.sqrt(5));
    for (var i = 0; i < count; i++) {
      var y = 1 - (i / (count - 1)) * 2;
      var rAtY = Math.sqrt(1 - y * y);
      var theta = golden * i;
      pts.push({
        x: Math.cos(theta) * rAtY,
        y: y,
        z: Math.sin(theta) * rAtY
      });
    }

    var cx = size * 0.52;
    var cy = size * 0.5;
    var radius = size * 0.34;
    var rotY = 0;
    var rotX = 0.24;
    var targetMouseX = 0;
    var targetMouseY = 0;
    var smoothX = 0;
    var smoothY = 0;

    function draw3DSphere() {
      ctx.clearRect(0, 0, size, size);

      // Soft ambient blue core aura
      var glow = ctx.createRadialGradient(
        cx + radius * 0.22 + smoothX * 0.6,
        cy + radius * 0.22 + smoothY * 0.6,
        radius * 0.1,
        cx,
        cy,
        radius * 1.15
      );
      glow.addColorStop(0, "rgba(29, 78, 216, 0.14)");
      glow.addColorStop(0.55, "rgba(59, 130, 246, 0.05)");
      glow.addColorStop(1, "rgba(255, 255, 255, 0)");
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(cx, cy, radius * 1.15, 0, Math.PI * 2);
      ctx.fill();

      // Architectural Neo-Brutalist registration rings & precision reticle
      ctx.save();
      ctx.strokeStyle = "rgba(10, 15, 28, 0.12)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(cx + smoothX * 0.22, cy + smoothY * 0.22, radius * 1.14, 0, Math.PI * 2);
      ctx.stroke();

      // Rotating Klein Blue kinetic arc
      ctx.strokeStyle = "rgba(29, 78, 216, 0.58)";
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.arc(cx + smoothX * 0.36, cy + smoothY * 0.36, radius * 1.24, rotY * 0.8, rotY * 0.8 + 1.9);
      ctx.stroke();

      // Precision crosshair ticks at N/E/S/W
      var rx = cx + smoothX * 0.22;
      var ry = cy + smoothY * 0.22;
      var rOut = radius * 1.32;
      var rIn = radius * 1.18;
      ctx.strokeStyle = "rgba(10, 15, 28, 0.22)";
      ctx.lineWidth = 1;
      [0, Math.PI * 0.5, Math.PI, Math.PI * 1.5].forEach(function (ang) {
        ctx.beginPath();
        ctx.moveTo(rx + Math.cos(ang) * rIn, ry + Math.sin(ang) * rIn);
        ctx.lineTo(rx + Math.cos(ang) * rOut, ry + Math.sin(ang) * rOut);
        ctx.stroke();
      });

      ctx.strokeStyle = "rgba(10, 15, 28, 0.14)";
      ctx.setLineDash([2, 6]);
      ctx.beginPath();
      ctx.ellipse(cx + smoothX * 0.28, cy + smoothY * 0.28, radius * 1.34, radius * 0.42, -0.32, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();

      var cosY = Math.cos(rotY + smoothX * 0.012);
      var sinY = Math.sin(rotY + smoothX * 0.012);
      var cosX = Math.cos(rotX + smoothY * 0.01);
      var sinX = Math.sin(rotX + smoothY * 0.01);

      var projected = [];
      for (var k = 0; k < pts.length; k++) {
        var p = pts[k];
        var x1 = p.x * cosY - p.z * sinY;
        var z1 = p.x * sinY + p.z * cosY;
        var y2 = p.y * cosX - z1 * sinX;
        var z2 = p.y * sinX + z1 * cosX;
        projected.push({ x: x1, y: y2, z: z2 });
      }
      // Back-to-front depth sort
      projected.sort(function (a, b) { return a.z - b.z; });

      for (var j = 0; j < projected.length; j++) {
        var q = projected[j];
        var depth = (q.z + 1) * 0.5; // 0 (back) -> 1 (front)
        var persp = 0.86 + depth * 0.22;
        var px = cx + q.x * radius * persp + smoothX * (0.2 + depth * 0.5);
        var py = cy + q.y * radius * persp + smoothY * (0.2 + depth * 0.5);

        // Directional halftone shading: light from top-left, deep cobalt on bottom-right front
        var shade = Math.max(0, Math.min(1, (q.x * 0.5 + q.y * 0.5 + 0.55) * 0.65 + depth * 0.35));
        var dotR = (0.7 + shade * 3.1) * (0.55 + depth * 0.55);

        if (depth > 0.56 && shade > 0.55) {
          ctx.fillStyle = "rgba(29, 78, 216, " + (0.42 + depth * 0.5).toFixed(2) + ")";
        } else if (depth > 0.32) {
          ctx.fillStyle = "rgba(59, 130, 246, " + (0.2 + depth * 0.42).toFixed(2) + ")";
        } else {
          ctx.fillStyle = "rgba(148, 163, 184, " + (0.14 + depth * 0.28).toFixed(2) + ")";
        }

        ctx.beginPath();
        ctx.arc(px, py, dotR, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    draw3DSphere();

    if (!prefersReducedMotion) {
      window.addEventListener("mousemove", function (e) {
        targetMouseX = ((e.clientX / window.innerWidth) - 0.5) * 18;
        targetMouseY = ((e.clientY / window.innerHeight) - 0.5) * 18;
      });
      function loop() {
        rotY += 0.0042;
        smoothX += (targetMouseX - smoothX) * 0.06;
        smoothY += (targetMouseY - smoothY) * 0.06;
        draw3DSphere();
        window.requestAnimationFrame(loop);
      }
      window.requestAnimationFrame(loop);
    }
  }

  /* ==================== Commercial Glossary: Inline Hover (PC) + Bottom Sheet (Mobile) ==================== */
  var glossaryList = Array.isArray(window.MONTHLY_GLOSSARY) ? window.MONTHLY_GLOSSARY : [];
  var glossaryById = {};
  var glossaryAliasMap = {};
  var glossaryRegex = null;

  if (glossaryList.length) {
    var allAliases = [];
    glossaryList.forEach(function (entry) {
      if (!entry || !entry.id) return;
      glossaryById[entry.id] = entry;
      (entry.aliases || [entry.term]).forEach(function (al) {
        if (!al) return;
        var key = al.toLowerCase();
        if (!glossaryAliasMap[key]) {
          glossaryAliasMap[key] = entry;
          allAliases.push(al);
        }
      });
    });
    allAliases.sort(function (a, b) { return b.length - a.length; });
    if (allAliases.length) {
      var escaped = allAliases.map(function (s) {
        return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      });
      glossaryRegex = new RegExp("(" + escaped.join("|") + ")", "gi");
    }
  }

  function isAsciiWordChar(ch) {
    return Boolean(ch && /[A-Za-z0-9_]/.test(ch));
  }

  function isAsciiAlias(str) {
    return /^[A-Za-z0-9\s\-]+$/.test(str);
  }

  var GLOSS_PROSE_SELECTOR = [
    ".verdict-statement",
    ".verdict-body",
    ".exec-verdict",
    ".news-bg-strip p",
    ".timeline > div",
    ".debate-dim p",
    ".debate-dim-points li",
    ".debate-camp li",
    ".nvs-row-text",
    ".cmt-points li",
    ".china-bullets li",
    ".china-item p",
    ".syn-list li",
    ".water-item p",
    ".macro-card p",
    ".macro-card li",
    ".macro-block li",
    ".co-profile-table td",
    ".topic-thesis",
    ".topic-card p",
    ".topic-card li",
    ".inspector-text",
    ".inspector-item-text",
    ".migration-card p",
    ".inclusion-bar p",
    ".va-note",
    ".primer-card p",
    ".spot-table td",
    ".spot-takeaway-text",
    ".spot-step p",
    ".spot-case-desc",
    ".vc-table td",
    ".bb-row-text",
    ".acc-summary",
    ".matrix-cell > div",
    ".cp-row-text",
    ".rr-thesis",
    ".rr-section p",
    ".rr-section li",
    ".rr-section td",
    ".rr-quote"
  ].join(", ");

  var GLOSS_SKIP_SELECTOR = "a, button, svg, script, style, code, pre, time, h1, h2, h3, .gloss-term, .cmt-badges, .src-badge, .eyebrow, .fig-cap-text, .chart-zoom-hint";

  function enhanceGlossaryTerms(rootEl, scopeSelector) {
    if (!glossaryRegex || !rootEl) return;
    var scopes = scopeSelector ? Array.prototype.slice.call(rootEl.querySelectorAll(scopeSelector)) : [rootEl];
    if (!scopes.length) scopes = [rootEl];

    scopes.forEach(function (scope) {
      var seenTerms = {};
      var proseNodes = Array.prototype.slice.call(scope.querySelectorAll(GLOSS_PROSE_SELECTOR));
      if (scope.matches && scope.matches(GLOSS_PROSE_SELECTOR)) proseNodes.unshift(scope);

      proseNodes.forEach(function (container) {
        var walker = document.createTreeWalker(container, NodeFilter.SHOW_TEXT, null);
        var textNodes = [];
        var node;
        while ((node = walker.nextNode())) {
          if (!node.nodeValue || !node.nodeValue.trim()) continue;
          var parentEl = node.parentElement;
          if (!parentEl || parentEl.closest(GLOSS_SKIP_SELECTOR)) continue;
          textNodes.push(node);
        }

        textNodes.forEach(function (tNode) {
          var txt = tNode.nodeValue;
          glossaryRegex.lastIndex = 0;
          var matches = [];
          var m;
          while ((m = glossaryRegex.exec(txt)) !== null) {
            var matchedStr = m[0];
            var termKey = matchedStr.toLowerCase();
            var entry = glossaryAliasMap[termKey];
            if (!entry || seenTerms[termKey]) continue;
            if (isAsciiAlias(matchedStr)) {
              var prevCh = m.index > 0 ? txt.charAt(m.index - 1) : "";
              var nextCh = m.index + matchedStr.length < txt.length ? txt.charAt(m.index + matchedStr.length) : "";
              if (isAsciiWordChar(prevCh) || isAsciiWordChar(nextCh)) continue;
            }
            seenTerms[termKey] = true;
            matches.push({ start: m.index, end: m.index + matchedStr.length, text: matchedStr, entry: entry });
          }

          if (!matches.length) return;
          var frag = document.createDocumentFragment();
          var cursor = 0;
          matches.forEach(function (hit) {
            if (hit.start > cursor) {
              frag.appendChild(document.createTextNode(txt.slice(cursor, hit.start)));
            }
            var span = document.createElement("span");
            span.className = "gloss-term";
            span.setAttribute("data-gloss-id", hit.entry.id);
            span.setAttribute("tabindex", "0");
            span.setAttribute("role", "button");
            span.setAttribute("aria-label", hit.entry.term + "：" + hit.entry.def);
            span.textContent = hit.text;
            frag.appendChild(span);
            cursor = hit.end;
          });
          if (cursor < txt.length) {
            frag.appendChild(document.createTextNode(txt.slice(cursor)));
          }
          if (tNode.parentNode) {
            tNode.parentNode.replaceChild(frag, tNode);
          }
        });
      });
    });
  }

  function initGlossaryPopover() {
    if (!glossaryList.length) return;

    var backdrop = document.createElement("div");
    backdrop.id = "glossBackdrop";
    backdrop.className = "gloss-backdrop";
    backdrop.setAttribute("aria-hidden", "true");

    var pop = document.createElement("div");
    pop.id = "glossPopover";
    pop.className = "gloss-popover";
    pop.setAttribute("role", "dialog");
    pop.setAttribute("aria-hidden", "true");
    pop.innerHTML =
      '<div class="gloss-sheet-handle" aria-hidden="true"></div>' +
      '<div class="gloss-pop-head">' +
        '<span class="gloss-pop-cat"></span>' +
        '<button type="button" class="gloss-pop-close" aria-label="关闭术语解释">×</button>' +
      "</div>" +
      '<div class="gloss-pop-term"></div>' +
      '<p class="gloss-pop-def"></p>';

    document.body.appendChild(backdrop);
    document.body.appendChild(pop);

    var catEl = pop.querySelector(".gloss-pop-cat");
    var termEl = pop.querySelector(".gloss-pop-term");
    var defEl = pop.querySelector(".gloss-pop-def");
    var closeBtn = pop.querySelector(".gloss-pop-close");

    var activeTrigger = null;
    var isPinned = false;
    var hideTimer = null;

    function isSheetMode() {
      return window.innerWidth <= 768 || (window.matchMedia && window.matchMedia("(hover: none)").matches);
    }

    function cancelHide() {
      if (hideTimer) {
        clearTimeout(hideTimer);
        hideTimer = null;
      }
    }

    function hidePopover() {
      cancelHide();
      if (activeTrigger) {
        activeTrigger.classList.remove("active");
        activeTrigger = null;
      }
      isPinned = false;
      pop.classList.remove("open", "is-sheet", "above", "below");
      pop.setAttribute("aria-hidden", "true");
      backdrop.classList.remove("open");
      backdrop.setAttribute("aria-hidden", "true");
    }

    function positionPopover(trigger) {
      var sheet = isSheetMode();
      pop.classList.toggle("is-sheet", sheet);
      if (sheet) {
        pop.style.left = "";
        pop.style.top = "";
        pop.classList.remove("above", "below");
        backdrop.classList.add("open");
        backdrop.setAttribute("aria-hidden", "false");
        return;
      }
      backdrop.classList.remove("open");
      backdrop.setAttribute("aria-hidden", "true");

      var rects = trigger.getClientRects();
      var rect = (rects && rects.length ? rects[0] : trigger.getBoundingClientRect());
      var vw = window.innerWidth;
      var vh = window.innerHeight;
      var popW = Math.min(320, vw - 28);
      pop.style.width = popW + "px";
      pop.style.left = "0px";
      pop.style.top = "0px";
      var popH = pop.offsetHeight || 120;

      var left = rect.left + rect.width / 2 - popW / 2;
      left = Math.max(14, Math.min(left, vw - popW - 14));

      var placeAbove = rect.top > popH + 18;
      var top = placeAbove ? (rect.top - popH - 10) : (rect.bottom + 10);
      if (!placeAbove && top + popH > vh - 12) {
        top = Math.max(12, vh - popH - 12);
      }

      pop.classList.toggle("above", placeAbove);
      pop.classList.toggle("below", !placeAbove);
      pop.style.left = Math.round(left) + "px";
      pop.style.top = Math.round(top) + "px";
    }

    function showPopover(trigger, pin) {
      cancelHide();
      var id = trigger.getAttribute("data-gloss-id");
      var entry = glossaryById[id];
      if (!entry) return;

      if (activeTrigger && activeTrigger !== trigger) {
        activeTrigger.classList.remove("active");
      }
      activeTrigger = trigger;
      activeTrigger.classList.add("active");
      isPinned = Boolean(pin);

      catEl.textContent = entry.category || "商业化术语";
      termEl.textContent = entry.term;
      defEl.textContent = entry.def;

      pop.classList.add("open");
      pop.setAttribute("aria-hidden", "false");
      positionPopover(trigger);
    }

    // Desktop hover
    document.addEventListener("mouseover", function (e) {
      if (isSheetMode()) return;
      var t = e.target && e.target.closest ? e.target.closest(".gloss-term") : null;
      if (t) {
        showPopover(t, false);
      }
    });

    document.addEventListener("mouseout", function (e) {
      if (isSheetMode() || isPinned) return;
      var t = e.target && e.target.closest ? e.target.closest(".gloss-term") : null;
      if (!t) return;
      var to = e.relatedTarget;
      if (to && (pop.contains(to) || t.contains(to))) return;
      cancelHide();
      hideTimer = setTimeout(hidePopover, 160);
    });

    pop.addEventListener("mouseenter", cancelHide);
    pop.addEventListener("mouseleave", function () {
      if (isSheetMode() || isPinned) return;
      cancelHide();
      hideTimer = setTimeout(hidePopover, 140);
    });

    // Click / Tap (works for both mobile bottom sheet & desktop pin-toggle)
    document.addEventListener("click", function (e) {
      var t = e.target && e.target.closest ? e.target.closest(".gloss-term") : null;
      if (t) {
        e.preventDefault();
        e.stopPropagation();
        if (activeTrigger === t && (isPinned || isSheetMode()) && pop.classList.contains("open")) {
          hidePopover();
        } else {
          showPopover(t, true);
        }
        return;
      }
      if (pop.classList.contains("open") && !pop.contains(e.target)) {
        hidePopover();
      }
    });

    // Keyboard focus support
    document.addEventListener("focusin", function (e) {
      var t = e.target && e.target.closest ? e.target.closest(".gloss-term") : null;
      if (t && !isSheetMode()) {
        showPopover(t, false);
      }
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && pop.classList.contains("open")) {
        hidePopover();
      }
    });

    closeBtn.addEventListener("click", function (e) {
      e.stopPropagation();
      hidePopover();
    });
    backdrop.addEventListener("click", hidePopover);

    window.addEventListener("scroll", function () {
      if (pop.classList.contains("open") && !isSheetMode()) {
        hidePopover();
      }
    }, { passive: true });

    window.addEventListener("resize", function () {
      if (pop.classList.contains("open") && activeTrigger) {
        positionPopover(activeTrigger);
      }
    });

    // Annotate initial deck slides (1st occurrence per term per slide)
    enhanceGlossaryTerms(document.body, "section.screen");
  }

  initGlossaryPopover();
})();
