(() => {
  "use strict";
  const HAN = /\p{Script=Han}/u;
  function make(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }
  function describeMark(mark) {
    if (!mark) return "";
    const parts = [];
    if (mark.mandarinTone) parts.push("普通话声调：" + mark.mandarinTone);
    if (mark.pingze) parts.push("中古平仄：" + mark.pingze);
    if (mark.mandarinPingze) parts.push("普通话平仄（仅供参考）：" + mark.mandarinPingze);
    if (mark.tone) parts.push("中古声调：" + mark.tone);
    if (mark.traditionalPingze) parts.push("传统平仄：" + mark.traditionalPingze);
    if (mark.note) parts.push("音韵说明：" + mark.note);
    if (mark.isRhyme === true) parts.push("韵脚");
    if (mark.rhymeGroup) parts.push("韵部：" + mark.rhymeGroup);
    if (mark.reading) parts.push("读音：" + mark.reading);
    if (mark.source) parts.push("依据：" + mark.source);
    if (mark.certainty) parts.push("标注状态：" + mark.certainty);
    return parts.join("；");
  }
  function renderLine(line, index, sourceParagraph) {
  const text = sourceParagraph
    ? sourceParagraph.textContent.trim()
    : (line.text || "");

  const emphasizedIndices = new Set();

  if (sourceParagraph) {
    const rawText = sourceParagraph.textContent;
    const leadingWhitespace = rawText.length - rawText.trimStart().length;

    sourceParagraph.querySelectorAll("strong, b").forEach((element) => {
      const range = document.createRange();
      range.selectNodeContents(sourceParagraph);
      range.setEndBefore(element);

      const start = range.toString().length - leadingWhitespace;
      const length = Array.from(element.textContent).length;

      for (let i = 0; i < length; i++) {
        emphasizedIndices.add(start + i);
      }
    });
  }

  const row = make("div", "prosody-line");
    row.setAttribute("role", "group");
    row.setAttribute("aria-label", "第 " + (index + 1) + " 行");
    const marks = Array.isArray(line.marks) ? line.marks : [];
    const markByIndex = new Map(marks.map((mark) => [mark.index, mark]));
    const readAfter = new Set(Array.isArray(line.readAfter) ? line.readAfter : []);
    Array.from(text).forEach((char, charIndex) => {
      if (!HAN.test(char)) {
        row.append(make("span", "prosody-punctuation", char));
        if (readAfter.has(charIndex)) row.append(make("small", "prosody-structure-marker", "读"));
        return;
      }
      const mark = markByIndex.get(charIndex) || null;
      const cell = make("span", "prosody-char", char);
      if (emphasizedIndices.has(charIndex)) {
  cell.classList.add("prosody-emphasis");
}
      cell.setAttribute("data-char-index", String(charIndex));
      if (mark && mark.pingze === "平") cell.classList.add("tone-ping");
      if (mark && mark.pingze === "仄") cell.classList.add("tone-ze");
      if (mark && mark.special === true) cell.classList.add("is-special");
      if (mark && mark.isRhyme === true) cell.classList.add("is-rhyme");
      if (mark && mark.rhymeGroup) {
        cell.dataset.rhymeGroup = mark.rhymeGroup;
        cell.append(make("small", "prosody-rhyme-group", mark.rhymeGroup));
      }
      const description = describeMark(mark);
      cell.title = description || "此字尚未标注";
      cell.setAttribute("aria-label", char + (description ? "，" + description : "，尚未标注"));
      row.append(cell);
    });
    if (line.ending) row.append(make("small", "prosody-structure-marker prosody-line-ending", line.ending));
    return row;
  }
  function setMode(viewer, mode) {
    viewer.dataset.mode = mode;
    viewer.querySelectorAll("[data-prosody-mode]").forEach((button) => {
      const active = button.dataset.prosodyMode === mode;
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-pressed", active ? "true" : "false");
    });
  }
  async function init(viewer) {
  const content = viewer.querySelector(".prosody-content");
  const source = viewer.querySelector(".prosody-source");

  const sourceParagraphs = source
    ? Array.from(source.querySelectorAll("p"))
        .filter(p => p.textContent.trim())
    : [];

  if (!content) {
    console.error("[prosody-viewer] .prosody-content not found");
    return;
  }
    try {
      const response = await fetch(viewer.dataset.prosodySrc, { credentials: "same-origin" });
      if (!response.ok) throw new Error("HTTP " + response.status);
      const data = await response.json();
      const heading = make("h3", "prosody-title", data.title || "声律标注");
      content.replaceChildren(heading);
      if (data.sourceNote) content.append(make("p", "prosody-source-note", data.sourceNote));
      const poem = make("div", "prosody-poem");

(Array.isArray(data.lines) ? data.lines : []).forEach((line, index) => {
  const sourceParagraph = sourceParagraphs[index] || null;
  poem.append(renderLine(line, index, sourceParagraph));
});

content.append(poem);
      const hasMarks = (data.lines || []).some((line) => Array.isArray(line.marks) && line.marks.length > 0);
      if (!hasMarks) {
        content.append(make("p", "prosody-unannotated", "文字已载入；中古声调、平仄与韵脚尚待逐字校定。"));
      } else if (data.annotationStatus) {
        content.append(make("p", "prosody-status", data.annotationStatus));
      }
      viewer.querySelectorAll("[data-prosody-mode]").forEach((button) => {
        button.addEventListener("click", () => setMode(viewer, button.dataset.prosodyMode));
      });
      setMode(viewer, viewer.dataset.mode || "all");
    } catch (error) {
      content.replaceChildren(make("p", "prosody-error", "声律数据载入失败，请检查数据文件路径与 JSON 格式。"));
      console.error("[prosody-viewer]", error);
    }
  }
  function start() {
    document.querySelectorAll(".prosody-viewer:not([data-prosody-ready])").forEach((viewer) => {
      viewer.dataset.prosodyReady = "true";
      init(viewer);
    });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start, { once: true });
  else start();
})();
