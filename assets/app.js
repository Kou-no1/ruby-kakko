
import { Kuroshiro } from "https://cdn.jsdelivr.net/npm/kuroshiro-browser@0.1.0/+esm";

const $ = (id) => document.getElementById(id);
const els = {
  source: $("sourceText"),
  output: $("outputText"),
  convert: $("convertBtn"),
  sample: $("sampleBtn"),
  clear: $("clearBtn"),
  copy: $("copyBtn"),
  saveTxt: $("saveTxtBtn"),
  saveHtml: $("saveHtmlBtn"),
  bracket: $("bracketStyle"),
  preserve: $("preserveExisting"),
  cleanup: $("cleanupMarkdown"),
  customDictionary: $("customDictionary"),
  preview: $("preview"),
  engineStatus: $("engineStatus"),
  rubyCount: $("rubyCount"),
  unreadCount: $("unreadCount"),
  warningBox: $("warningBox"),
  warningText: $("warningText")
};

const SAMPLE_TEXT = "# 10月：錯覚と脳のふしぎ\n\n## はじめに：脳が作り出す「ウソ」の世界\n\n10月は、芸術の秋です。美術館などで、目を疑うような「だまし絵」や「錯視」を見たことはありますか？\n\n私たちの目は、光を受け取るカメラのような働きをしていますが、実際に「見る」という作業を行っているのは、脳です。脳は、目から送られてきた情報を元に、「世界はこうなっているはずだ」と予測して、世界の姿を作り出しています。\n\nこの予測が外れたときに起こるのが、「錯覚」です。今月のコラムでは、脳が作り出す不思議な世界と、錯覚を使って脳の働きを解き明かそうとしている最新の研究について紹介します。\n\n## 1. メインコンテンツ：脳は世界を「予測」する\n\n### 1-1. 錯覚が起こるメカニズム\n\n錯覚の多くは、目ではなく、脳で起こっています。脳は、毎日の経験から「物は遠くにあると小さく見える」とか、「影の中の色は実際よりも暗い」といったルール（るーる）を学んでいます。\n\n錯視の絵を見たとき、脳は目から入ってきた情報を、この経験から学んだルール（るーる）に当てはめようとします。その結果、実際とは違う形や色に見えてしまうのです。\n\n### 1-2. 錯覚で脳の秘密を解き明かす\n\n科学者は、錯覚が起こる時の脳の動きを調べることで、「脳が世界をどう認識しているか」の謎を解き明かそうとしています。\n\n1.錯覚を作る神経****細胞：最新の研究では、実際には線がないのに、四角形や三角形が見える「錯覚の輪郭」を脳が作り出す時に働く特定の神経****細胞が発見されました。科学者は、光の刺激を使って、この神経****細胞を動かし、錯覚を意図的に起こさせることにも成功しています。\n\n2.脳の病気の解明：錯覚の研究は、統合失調症など、脳の情報****処理に問題が起こる病気の原因を理解する手がかりにもなると期待されています。\n\n## 2. じっけん・かんさつコーナー：錯覚を体験しよう\n\n簡単な錯覚を体験して、脳が情報を勝手に補っている様子を観察してみましょう。\n\n### じっけんの準備\n\n•材料：白い紙、黒いペン、定規。\n\n•注意：目を使う実験なので、疲れたら休みましょう。\n\n### じっけんの方法：ミュラー・リヤー錯視\n\n1.白い紙に、定規を使って全く同じ長さの2本の線を引きます。\n\n2.上の線の両端に、外側に開いた「矢羽」を描き足します。\n\n3.下の線の両端に、内側に閉じた「矢羽」を描き足します。\n\n### 観察のポイント\n\n•上の線と下の線は、どちらが長く見えますか？\n\n実際には同じ長さなのに、下の線の方が長く見えるはずです。これは「ミュラー（みゅらー）・リヤー（りやー）錯視」と呼ばれ、脳が矢羽の向きから、線を遠近法の建物の角のように解釈しようとすることで起こると考えられています。\n\n## 3. まとめ：脳は最高のアーティスト\n\n錯覚は、私たちの脳がいかに****活発に働き、目から入る情報を元に「現実」を作り出しているかを教えてくれます。\n\n最新の研究は、錯覚という現象を使って、脳の情報****処理の仕組みを深く理解しようとしています。身近な錯覚を楽しみながら、自分の脳の不思議な力を感じてみてください。\n\n## 4. もっと知りたい！アドバンス学習\n\n### 錯覚****の利用\n\n錯覚は、芸術だけでなく、日常でも利用されています。例えば、服の縦縞模様は、実際よりも細く見せる錯覚を利用しています。また、高速****道路の標識は、遠くからでも読めるように、実際には大きく見えるように工夫されています。\n\n### 脳****の可塑性\n\n脳は、経験によって変わる力（可塑性）を持っています。錯覚を繰り返し見ることで、脳の反応が変わるかどうかも、興味****深い研究****テーマ（てーま）です。\n\n## 5. 安全のための注意\n\n•実験で使う道具は、安全なものを使い、目を突いたりしないように注意しましょう。\n\n•錯覚を見て気分が悪くなったり、目が疲れたりしたら、すぐに休みましょう。\n\n## 参考文献\n\n[1] Illusion-Making Neurons Show How the Brain Constructs Reality. Neuroscience News. (2025年9月15日).\n\n[2] Scientists shoot lasers into brain cells to uncover how illusions work. Allen Institute. (発行日不明).";
const STORAGE_KEY = "parenthetical-furigana-generator:v1";
const DICT_BASE = "https://cdn.jsdelivr.net/npm/kuroshiro-browser@0.1.0/dist/dict/";

let enginePromise = null;

// kuroshiro-browser production build requests ./dict/*.br.
// Redirect those requests to jsDelivr so the app remains a small GitHub Pages site.
const nativeFetch = window.fetch.bind(window);
window.fetch = (input, init) => {
  const raw = typeof input === "string" ? input : input?.url;
  if (typeof raw === "string") {
    const match = raw.match(/(?:^|\/)dict\/([^/?#]+\.dat\.br)(?:[?#].*)?$/);
    if (match) return nativeFetch(DICT_BASE + match[1], init);
  }
  return nativeFetch(input, init);
};

function setEngineStatus(text, kind = "") {
  els.engineStatus.textContent = text;
  els.engineStatus.className = `status-pill ${kind}`.trim();
}

async function getEngine() {
  if (!enginePromise) {
    setEngineStatus("読み辞書：読み込み中…");
    enginePromise = Kuroshiro.buildAndInitWithKuromoji(true)
      .then(engine => {
        setEngineStatus("読み辞書：準備完了", "ready");
        return engine;
      })
      .catch(err => {
        enginePromise = null;
        setEngineStatus("読み辞書：読込エラー", "error");
        throw err;
      });
  }
  return enginePromise;
}

function cleanMarkdown(text) {
  return text
    .replace(/\\\*\\\*\\\*\\\*/g, "")
    .replace(/\*{4}/g, "")
    .replace(/\[([^\]]+)\]\(#\)/g, "$1")
    .replace(/\\\[/g, "[")
    .replace(/\\\]/g, "]");
}

function parseCustomDictionary() {
  const map = new Map();
  els.customDictionary.value.split(/\r?\n/).forEach(line => {
    const t = line.trim();
    if (!t || t.startsWith("#")) return;
    const i = t.indexOf("=");
    if (i <= 0) return;
    const surface = t.slice(0, i).trim();
    const reading = t.slice(i + 1).trim();
    if (surface && reading) map.set(surface, reading);
  });
  return map;
}

function bracketPair() {
  return els.bracket.value === "half" ? ["(", ")"] : ["（", "）"];
}

function protectReadings(text) {
  const protectedItems = [];
  let counter = 0;
  const protect = (surface, reading) => {
    const token = `§§EXPLICITRUBY${counter++}§§`;
    protectedItems.push({ token, surface, reading });
    return token;
  };

  if (els.preserve.checked) {
    const re = /([一-龯々〆ヶぁ-ゖァ-ヺー]+)[（(]([ぁ-ゖァ-ヺー・]+)[）)]/g;
    text = text.replace(re, (_, surface, reading) => protect(surface, katakanaToHiragana(reading)));
  }

  const custom = [...parseCustomDictionary().entries()].sort((a,b) => b[0].length - a[0].length);
  for (const [surface, reading] of custom) {
    if (!surface) continue;
    const escaped = surface.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    text = text.replace(new RegExp(escaped, "g"), () => protect(surface, katakanaToHiragana(reading)));
  }
  return { text, protectedItems };
}

function restoreReadings(text, protectedItems) {
  const [open, close] = bracketPair();
  for (const item of protectedItems) {
    text = text.split(item.token).join(`${item.surface}${open}${item.reading}${close}`);
  }
  return text;
}

function katakanaToHiragana(str) {
  return str.replace(/[\u30a1-\u30f6]/g, ch =>
    String.fromCharCode(ch.charCodeAt(0) - 0x60)
  );
}

function rubyHtmlToParentheses(html) {
  const [open, close] = bracketPair();
  const doc = new DOMParser().parseFromString(`<div id="root">${html}</div>`, "text/html");
  const root = doc.getElementById("root");

  const convertNode = (node) => {
    if (node.nodeType === Node.TEXT_NODE) return node.nodeValue || "";
    if (node.nodeType !== Node.ELEMENT_NODE) return "";
    const tag = node.tagName.toLowerCase();

    if (tag === "ruby") {
      let base = "";
      let reading = "";
      for (const child of node.childNodes) {
        if (child.nodeType === Node.ELEMENT_NODE) {
          const childTag = child.tagName.toLowerCase();
          if (childTag === "rt") reading += child.textContent || "";
          else if (childTag === "rp") continue;
          else base += child.textContent || "";
        } else {
          base += child.nodeValue || "";
        }
      }
      reading = katakanaToHiragana(reading.trim());
      return reading ? `${base}${open}${reading}${close}` : base;
    }
    return [...node.childNodes].map(convertNode).join("");
  };

  return [...root.childNodes].map(convertNode).join("");
}

function findUnannotatedKanji(text) {
  // Remove annotated Han groups, then inspect remaining Han groups.
  const stripped = text
    .replace(/[一-龯々〆ヶ]+[（(][ぁ-ゖー・]+[）)]/g, "")
    .replace(/https?:\/\/\S+/g, "");
  const matches = stripped.match(/[一-龯々〆ヶ]+/g) || [];
  return [...new Set(matches)].slice(0, 30);
}

function countReadings(text) {
  return (text.match(/[一-龯々〆ヶ]+[（(][ぁ-ゖー・]+[）)]/g) || []).length;
}

function renderPreview(text) {
  els.preview.innerHTML = "";
  if (!text.trim()) {
    els.preview.innerHTML = '<p class="placeholder">変換するとここにプレビューされます。</p>';
    return;
  }

  for (const rawLine of text.split(/\r?\n/)) {
    const line = rawLine.trimEnd();
    if (!line.trim()) {
      const spacer = document.createElement("div");
      spacer.style.height = ".45em";
      els.preview.appendChild(spacer);
      continue;
    }

    let el;
    if (/^###\s+/.test(line)) {
      el = document.createElement("h3");
      el.textContent = line.replace(/^###\s+/, "");
    } else if (/^##\s+/.test(line)) {
      el = document.createElement("h2");
      el.textContent = line.replace(/^##\s+/, "");
    } else if (/^#\s+/.test(line)) {
      el = document.createElement("h1");
      el.textContent = line.replace(/^#\s+/, "");
    } else {
      el = document.createElement("p");
      if (/^[•・]\s*/.test(line)) el.className = "bullet";
      el.textContent = line;
    }
    els.preview.appendChild(el);
  }
}

async function convert() {
  let source = els.source.value;
  if (!source.trim()) return;

  els.convert.disabled = true;
  els.convert.textContent = "読みを解析しています…";
  try {
    if (els.cleanup.checked) source = cleanMarkdown(source);
    const protectedData = protectReadings(source);
    const engine = await getEngine();
    const furiganaHtml = await engine.getFurigana(protectedData.text);
    let result = rubyHtmlToParentheses(furiganaHtml);
    result = restoreReadings(result, protectedData.protectedItems);

    els.output.value = result;
    renderPreview(result);

    const count = countReadings(result);
    const unread = findUnannotatedKanji(result);
    els.rubyCount.textContent = `${count} 読み`;
    els.unreadCount.textContent = `未変換 ${unread.length}`;
    els.unreadCount.classList.toggle("has-warning", unread.length > 0);

    if (unread.length) {
      els.warningBox.hidden = false;
      els.warningText.textContent =
        `読みが付いていない可能性がある表記: ${unread.join("、")}。固有名詞や専門語は「読み上書き辞書」で指定できます。`;
    } else {
      els.warningBox.hidden = true;
      els.warningText.textContent = "";
    }
    saveState();
  } catch (err) {
    console.error(err);
    els.warningBox.hidden = false;
    els.warningText.textContent =
      "読み辞書の読み込みまたは変換に失敗しました。ネット接続を確認して再実行してください。";
  } finally {
    els.convert.disabled = false;
    els.convert.textContent = "漢字の後ろに（よみ）を付ける";
  }
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({
      source: els.source.value,
      output: els.output.value,
      customDictionary: els.customDictionary.value,
      bracket: els.bracket.value,
      preserve: els.preserve.checked,
      cleanup: els.cleanup.checked
    }));
  } catch {}
}

function restoreState() {
  try {
    const data = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
    if (data.source) els.source.value = data.source;
    if (data.output) {
      els.output.value = data.output;
      renderPreview(data.output);
      const unread = findUnannotatedKanji(data.output);
      els.rubyCount.textContent = `${countReadings(data.output)} 読み`;
      els.unreadCount.textContent = `未変換 ${unread.length}`;
      els.unreadCount.classList.toggle("has-warning", unread.length > 0);
    }
    if (data.customDictionary != null) els.customDictionary.value = data.customDictionary;
    if (data.bracket) els.bracket.value = data.bracket;
    if (typeof data.preserve === "boolean") els.preserve.checked = data.preserve;
    if (typeof data.cleanup === "boolean") els.cleanup.checked = data.cleanup;
    return !!data.source;
  } catch {
    return false;
  }
}

function timestamp() {
  const d = new Date();
  const p = n => String(n).padStart(2, "0");
  return `${d.getFullYear()}${p(d.getMonth()+1)}${p(d.getDate())}_${p(d.getHours())}${p(d.getMinutes())}`;
}

function downloadBlob(blob, filename) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function escapeHtml(s) {
  return String(s)
    .replaceAll("&","&amp;")
    .replaceAll("<","&lt;")
    .replaceAll(">","&gt;")
    .replaceAll('"',"&quot;");
}

function textToHtmlBody(text) {
  return text.split(/\r?\n/).map(line => {
    if (!line.trim()) return '<div class="spacer"></div>';
    if (/^###\s+/.test(line)) return `<h3>${escapeHtml(line.replace(/^###\s+/, ""))}</h3>`;
    if (/^##\s+/.test(line)) return `<h2>${escapeHtml(line.replace(/^##\s+/, ""))}</h2>`;
    if (/^#\s+/.test(line)) return `<h1>${escapeHtml(line.replace(/^#\s+/, ""))}</h1>`;
    return `<p>${escapeHtml(line)}</p>`;
  }).join("\n");
}

function saveHtml() {
  const text = els.output.value;
  if (!text.trim()) return;
  const html = `<!doctype html>
<html lang="ja">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>かっこルビ原稿</title>
<style>
body{max-width:1000px;margin:40px auto;padding:0 24px;color:#172e43;font-family:"Yu Gothic","Hiragino Kaku Gothic ProN","Noto Sans JP",sans-serif}
h1{font-size:28px}h2{margin-top:1.4em;font-size:22px}h3{margin-top:1.2em;font-size:18px}
p{font-size:16px;line-height:1.9;margin:.55em 0}.spacer{height:.5em}
</style>
</head>
<body>
${textToHtmlBody(text)}
</body>
</html>`;
  downloadBlob(new Blob([html], {type:"text/html;charset=utf-8"}), `furigana_${timestamp()}.html`);
}

els.convert.addEventListener("click", convert);
els.sample.addEventListener("click", () => {
  els.source.value = SAMPLE_TEXT;
  els.output.value = "";
  els.warningBox.hidden = true;
  els.rubyCount.textContent = "0 読み";
  els.unreadCount.textContent = "未変換 0";
  renderPreview("");
  saveState();
});
els.clear.addEventListener("click", () => {
  els.source.value = "";
  els.output.value = "";
  els.warningBox.hidden = true;
  els.rubyCount.textContent = "0 読み";
  els.unreadCount.textContent = "未変換 0";
  renderPreview("");
  saveState();
});
els.copy.addEventListener("click", async () => {
  if (!els.output.value) return;
  try {
    await navigator.clipboard.writeText(els.output.value);
    const old = els.copy.textContent;
    els.copy.textContent = "コピーしました";
    setTimeout(() => els.copy.textContent = old, 1200);
  } catch {
    els.output.select();
    document.execCommand("copy");
  }
});
els.saveTxt.addEventListener("click", () => {
  if (!els.output.value.trim()) return;
  downloadBlob(new Blob([els.output.value], {type:"text/plain;charset=utf-8"}), `furigana_${timestamp()}.txt`);
});
els.saveHtml.addEventListener("click", saveHtml);

[els.source, els.output, els.customDictionary].forEach(el => el.addEventListener("input", saveState));
[els.bracket, els.preserve, els.cleanup].forEach(el => el.addEventListener("change", saveState));

if (!restoreState()) {
  els.source.value = SAMPLE_TEXT;
  els.customDictionary.value = "錯視=さくし\n可塑性=かそせい\n統合失調症=とうごうしっちょうしょう\n神経細胞=しんけいさいぼう";
}
