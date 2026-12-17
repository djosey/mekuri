import { Fragment, useEffect, useRef, useState } from "react";
import { languages, verbs } from "./verbs.js";

const STORAGE_KEY = "flashcards-settings";

function loadSettings() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function settingsFrom(saved) {
  const allowed = new Set(languages.map((lang) => lang.id));
  const fromSaved = Array.isArray(saved?.langs)
    ? saved.langs.filter((id) => allowed.has(id))
    : [];
  const marks = {};
  if (saved?.marks && typeof saved.marks === "object") {
    for (const [key, value] of Object.entries(saved.marks)) {
      if (value === "green" || value === "red") marks[key] = value;
    }
  }
  const size = Number(saved?.setSize);
  return {
    langs: fromSaved.length
      ? languages.map((lang) => lang.id).filter((id) => fromSaved.includes(id))
      : languages.map((lang) => lang.id),
    kana: typeof saved?.kana === "boolean" ? saved.kana : true,
    kanji: Boolean(saved?.kanji),
    phonetic: Boolean(saved?.phonetic),
    flipWords: Boolean(saved?.flipWords),
    marks,
    filter: saved?.filter === "green" || saved?.filter === "red" || saved?.filter === "set" ? saved.filter : "all",
    setKeys: Array.isArray(saved?.setKeys)
      ? saved.setKeys.filter((key) => typeof key === "string" && key.split("|").length === 3)
      : [],
    setSize: Number.isInteger(size) && size >= 1 ? size : 10,
    savedAt: typeof saved?.savedAt === "number" ? saved.savedAt : 0,
  };
}

function studyStamp(saved) {
  if (!saved || typeof saved !== "object") return 0;
  if (typeof saved.savedAt === "number" && saved.savedAt > 0) return saved.savedAt;
  const markCount = saved.marks && typeof saved.marks === "object" ? Object.keys(saved.marks).length : 0;
  const setCount = Array.isArray(saved.setKeys) ? saved.setKeys.length : 0;
  return markCount || setCount ? Date.now() : 0;
}

function initialEnabled() {
  return settingsFrom(loadSettings()).langs;
}

function initialFlag(key) {
  return Boolean(settingsFrom(loadSettings())[key]);
}

function initialKana() {
  return settingsFrom(loadSettings()).kana;
}

function initialMarks() {
  return settingsFrom(loadSettings()).marks;
}

function initialFilter() {
  return settingsFrom(loadSettings()).filter;
}

function initialSetSize() {
  return settingsFrom(loadSettings()).setSize;
}

function initialSet() {
  return settingsFrom(loadSettings()).setKeys;
}

function pick(list) {
  return list[Math.floor(Math.random() * list.length)];
}

function cardKey(card) {
  return `${card.verbId}|${card.direction}|${card.lang}`;
}

function eligibleKeys(enabledIds) {
  const keys = [];
  for (const verb of verbs) {
    for (const lang of enabledIds) {
      keys.push(`${verb.id}|to-ja|${lang}`);
      keys.push(`${verb.id}|from-ja|${lang}`);
    }
  }
  return keys;
}

function shuffle(list) {
  const next = [...list];
  for (let i = next.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [next[i], next[j]] = [next[j], next[i]];
  }
  return next;
}

function drawSet(enabledIds, size, marks) {
  const open = eligibleKeys(enabledIds).filter((key) => marks[key] !== "green");
  return shuffle(open).slice(0, Math.max(0, size));
}

function categorySetKeys(category, enabledIds) {
  const keys = [];
  for (const verb of verbs) {
    if (verb.category !== category) continue;
    for (const lang of enabledIds) {
      keys.push(`${verb.id}|to-ja|${lang}`);
      keys.push(`${verb.id}|from-ja|${lang}`);
    }
  }
  return shuffle(keys);
}

function verbCardKeys(verbId) {
  const keys = [];
  for (const lang of languages) {
    keys.push(`${verbId}|to-ja|${lang.id}`);
    keys.push(`${verbId}|from-ja|${lang.id}`);
  }
  return keys;
}

function verbMark(verbId, marks) {
  const values = verbCardKeys(verbId).map((key) => marks[key] ?? null);
  if (values.every((value) => value === "green")) return "green";
  if (values.every((value) => value === "red")) return "red";
  return null;
}

function activeSetKeys(enabledIds, setKeys) {
  const allowed = new Set(eligibleKeys(enabledIds));
  return setKeys.filter((key) => allowed.has(key));
}

function poolFor(enabledIds, marks, filter, setKeys = []) {
  if (filter === "set") {
    return activeSetKeys(enabledIds, setKeys).filter((key) => marks[key] !== "green");
  }
  const keys = eligibleKeys(enabledIds);
  if (filter === "all") return keys;
  return keys.filter((key) => marks[key] === filter);
}

function drawFromPool(pool, previousKey) {
  if (!pool.length) return null;
  let key = pick(pool);
  let guard = 0;
  while (previousKey && key === previousKey && pool.length > 1 && guard < 8) {
    key = pick(pool);
    guard += 1;
  }
  const [verbId, direction, lang] = key.split("|");
  return {
    verbId,
    direction,
    lang,
    nonce: Math.random().toString(36).slice(2),
  };
}

function dealNext(enabledIds, marks, filter, previousKey, setKeys = []) {
  return drawFromPool(poolFor(enabledIds, marks, filter, setKeys), previousKey);
}

function languageById(id) {
  return languages.find((lang) => lang.id === id);
}

function FormLine({ label, form, showKana, showKanji, showPhonetic, primary }) {
  const kanaVisible = showKana || !form.kanji;
  const kanjiVisible = Boolean(showKanji && form.kanji);
  return (
    <div className={primary ? "form-line is-primary" : "form-line"}>
      {label ? <p className="form-label">{label}</p> : null}
      {kanaVisible ? (
        <p className="kana" lang="ja">
          {form.kana}
        </p>
      ) : null}
      {kanjiVisible ? (
        <p className={showKana ? "kanji" : "kanji is-lead"} lang="ja">
          {form.kanji}
        </p>
      ) : null}
      {showPhonetic ? <p className="phonetic">{form.romaji}</p> : null}
    </div>
  );
}

function JapaneseBlock({ verb, showKana, showKanji, showPhonetic, showDictionary, compact = false }) {
  return (
    <div className={compact ? "ja is-recap" : "ja"}>
      <FormLine
        label={verb.dictionary ? "ます" : null}
        form={verb.polite}
        showKana={showKana}
        showKanji={showKanji}
        showPhonetic={showPhonetic}
        primary
      />
      {showDictionary && verb.dictionary ? (
        <FormLine
          label="dictionary"
          form={verb.dictionary}
          showKana={showKana}
          showKanji={showKanji}
          showPhonetic={showPhonetic}
        />
      ) : null}
    </div>
  );
}

function GlossList({ verb, enabledIds, focusId }) {
  const rows = languages.filter((lang) => enabledIds.includes(lang.id));
  return (
    <dl className="glosses">
      {rows.map((lang) => (
        <div key={lang.id} className={lang.id === focusId ? "is-focus" : undefined}>
          <dt>{lang.native}</dt>
          <dd lang={lang.id === "en" ? "en" : lang.id}>{verb[lang.id]}</dd>
        </div>
      ))}
    </dl>
  );
}

const directions = [
  { id: "to-ja", label: "to", hint: "Prompt in this language, answer in Japanese" },
  { id: "from-ja", label: "from", hint: "Prompt in Japanese, answer in this language" },
];

function markAt(marks, verbId, direction, langId) {
  const value = marks[`${verbId}|${direction}|${langId}`];
  return value === "green" || value === "red" ? value : "blank";
}

function directionStats(marks, langId, direction) {
  const stats = { green: 0, red: 0, blank: 0 };
  for (const verb of verbs) {
    stats[markAt(marks, verb.id, direction, langId)] += 1;
  }
  return stats;
}

function markLabel(mark) {
  if (mark === "green") return "check";
  if (mark === "red") return "X";
  return "unmarked";
}

function nextMark(mark) {
  if (mark === "green") return "red";
  if (mark === "red") return null;
  return "green";
}

const wordFaces = ["de", "en", "fr", "es", "ja"];

function nextWordFace(face) {
  const index = wordFaces.indexOf(face);
  return wordFaces[(index + 1) % wordFaces.length];
}

function wordFaceText(verb, face, showKana, showKanji) {
  if (face !== "ja") return verb[face];
  if (showKanji && verb.polite.kanji && !showKana) return verb.polite.kanji;
  return verb.polite.kana;
}

function wordFaceLabel(face) {
  if (face === "ja") return "日本語";
  return languages.find((lang) => lang.id === face)?.native ?? face;
}

function verbGroups() {
  const groups = [];
  for (const verb of verbs) {
    const last = groups[groups.length - 1];
    if (!last || last.category !== verb.category) {
      groups.push({ category: verb.category, verbs: [verb] });
    } else {
      last.verbs.push(verb);
    }
  }
  return groups;
}

function StackedBar({ stats, label }) {
  const parts = [
    ["green", stats.green],
    ["red", stats.red],
    ["blank", stats.blank],
  ].filter(([, count]) => count > 0);
  return (
    <div
      className="bar"
      role="img"
      aria-label={`${label}: ${stats.green} checks, ${stats.red} X, ${stats.blank} unmarked`}
    >
      {parts.map(([kind, count]) => (
        <span key={kind} className={`bar-${kind}`} style={{ flexGrow: count }} />
      ))}
    </div>
  );
}

function MarkBoard({
  marks,
  enabled,
  flipWords,
  showKana,
  showKanji,
  onToggleFlipWords,
  onCycleMark,
  onStartCategorySet,
}) {
  const [faces, setFaces] = useState({});
  const groups = verbGroups();

  function cycleWord(verbId) {
    setFaces((current) => {
      const showing = current[verbId] ?? "en";
      return { ...current, [verbId]: nextWordFace(showing) };
    });
  }
  const totals = { green: 0, red: 0, blank: 0 };
  for (const lang of languages) {
    for (const direction of directions) {
      const stats = directionStats(marks, lang.id, direction.id);
      totals.green += stats.green;
      totals.red += stats.red;
      totals.blank += stats.blank;
    }
  }

  return (
    <section className="board" aria-label="Checks and X marks across languages">
      <div className="board-head">
        <div>
          <h2>Marks across languages</h2>
          <p className="board-summary">
            <span className="n-green">{totals.green} checks</span>
            <span className="n-red">{totals.red} X</span>
            <span className="n-blank">{totals.blank} unmarked</span>
          </p>
        </div>
        <button
          type="button"
          className={flipWords ? "toggle is-on" : "toggle"}
          aria-pressed={flipWords}
          title="Click a word to show the next language. Japanese follows the Kana and Kanji toggles."
          onClick={onToggleFlipWords}
        >
          Flip the word
        </button>
      </div>
      <p className="board-note">
        {flipWords
          ? "Click a word to move through German, English, French, Spanish, and Japanese. Japanese follows the Kana and Kanji toggles. Click a box to set a check, an X, or clear it."
          : "Click a box to set a check, an X, or clear that one card. Flip the word to read each word in another language."}
      </p>
      <div className="board-bars">
        {languages.map((lang) => {
          const off = !enabled.includes(lang.id);
          return (
            <article key={lang.id} className={off ? "lang-card is-off" : "lang-card"}>
              <h3>
                {lang.native}
                {off ? <span className="off-tag">off</span> : null}
              </h3>
              {directions.map((direction) => {
                const stats = directionStats(marks, lang.id, direction.id);
                return (
                  <div key={direction.id} className="bar-row">
                    <div className="bar-label">
                      <span title={direction.hint}>{direction.label}</span>
                      <span className="bar-counts">
                        <span className="n-green">{stats.green}</span>
                        <span className="n-red">{stats.red}</span>
                        <span className="n-blank">{stats.blank}</span>
                      </span>
                    </div>
                    <StackedBar stats={stats} label={`${lang.native}, ${direction.hint}`} />
                  </div>
                );
              })}
            </article>
          );
        })}
      </div>
      <div className="board-scroll">
        <table className="board-table">
          <caption className="sr">
            Every card for each word. Columns are the language, then whether the prompt is in that language or in Japanese.
          </caption>
          <thead>
            <tr>
              <th className="verb-col" scope="col">
                Word
              </th>
              {languages.flatMap((lang) =>
                directions.map((direction) => (
                  <th
                    key={`${lang.id}-${direction.id}`}
                    className={enabled.includes(lang.id) ? undefined : "is-off"}
                    scope="col"
                    title={`${lang.native}. ${direction.hint}`}
                  >
                    <span className="col-lang">{lang.native}</span>
                    <span className="col-short">{lang.id.toUpperCase()}</span>
                    <span className="col-dir">{direction.label}</span>
                  </th>
                )),
              )}
            </tr>
          </thead>
          <tbody>
            {groups.map((group) => (
              <Fragment key={group.category}>
                <tr className="cat-row">
                  <th className="verb-col" scope="rowgroup">
                    <span className="cat-label">
                      <span>{group.category}</span>
                      <button
                        type="button"
                        className="cat-set"
                        aria-label={`Make a set of ${group.category}`}
                        onClick={() => onStartCategorySet(group.category)}
                      >
                        Make set
                      </button>
                    </span>
                  </th>
                  <td colSpan={languages.length * directions.length} />
                </tr>
                {group.verbs.map((item) => {
                  const face = flipWords ? faces[item.id] ?? "en" : "en";
                  const faceText = wordFaceText(item, face, showKana, showKanji);
                  return (
                  <tr key={item.id}>
                    <th className="verb-col" scope="row">
                      {flipWords ? (
                        <button
                          type="button"
                          className="verb-word"
                          lang={face === "ja" ? "ja" : face}
                          onClick={() => cycleWord(item.id)}
                        >
                          <span className="verb-face-lang">{wordFaceLabel(face)}</span>
                          <span className="verb-face">{faceText}</span>
                        </button>
                      ) : (
                        item.en
                      )}
                    </th>
                    {languages.flatMap((lang) =>
                      directions.map((direction) => {
                        const mark = markAt(marks, item.id, direction.id, lang.id);
                        const upcoming = nextMark(mark);
                        return (
                          <td
                            key={`${lang.id}-${direction.id}`}
                            className={enabled.includes(lang.id) ? `is-${mark}` : `is-${mark} is-off`}
                          >
                            <button
                              type="button"
                              className="mark-cell"
                              aria-label={`${item.en}, ${lang.native}, ${direction.hint}: ${markLabel(mark)}. Set to ${markLabel(upcoming ?? "blank")}.`}
                              onClick={() => onCycleMark(item.id, direction.id, lang.id)}
                            >
                              <span className="swatch" aria-hidden="true">
                                {mark === "green" ? <CheckIcon /> : null}
                                {mark === "red" ? <XIcon /> : null}
                              </span>
                            </button>
                          </td>
                        );
                      }),
                    )}
                  </tr>
                  );
                })}
              </Fragment>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

function CheckIcon() {
  return (
    <svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true">
      <path
        d="M5 12.5 9.5 17 19 7"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function XIcon() {
  return (
    <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
      <path
        d="M7 7l10 10M17 7 7 17"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

export default function App() {
  const [enabled, setEnabled] = useState(initialEnabled);
  const [showKana, setShowKana] = useState(initialKana);
  const [showKanji, setShowKanji] = useState(() => initialFlag("kanji"));
  const [showPhonetic, setShowPhonetic] = useState(() => initialFlag("phonetic"));
  const [flipWords, setFlipWords] = useState(() => initialFlag("flipWords"));
  const [marks, setMarks] = useState(initialMarks);
  const [filter, setFilter] = useState(initialFilter);
  const [setKeys, setSetKeys] = useState(initialSet);
  const [setSize, setSetSize] = useState(initialSetSize);
  const stageRef = useRef(null);
  const liveRef = useRef(null);
  const serverOk = useRef(false);
  const [backupReady, setBackupReady] = useState(false);
  const [backupNote, setBackupNote] = useState(
    "Your marks are saved on this computer, so another browser can open them.",
  );
  const [card, setCard] = useState(() =>
    dealNext(initialEnabled(), initialMarks(), initialFilter(), null, initialSet()),
  );
  const [flipped, setFlipped] = useState(false);
  const [animate, setAnimate] = useState(true);

  liveRef.current = {
    langs: enabled,
    kana: showKana,
    kanji: showKanji,
    phonetic: showPhonetic,
    flipWords,
    marks,
    filter,
    setKeys,
    setSize,
  };

  function matchesLive(saved) {
    const next = settingsFrom(saved);
    const live = liveRef.current;
    return (
      JSON.stringify(next.langs) === JSON.stringify(live.langs) &&
      next.kana === live.kana &&
      next.kanji === live.kanji &&
      next.phonetic === live.phonetic &&
      next.flipWords === live.flipWords &&
      next.filter === live.filter &&
      next.setSize === live.setSize &&
      JSON.stringify(next.setKeys) === JSON.stringify(live.setKeys) &&
      JSON.stringify(next.marks) === JSON.stringify(live.marks)
    );
  }

  function applySettings(saved) {
    const next = settingsFrom(saved);
    setEnabled(next.langs);
    setShowKana(next.kana);
    setShowKanji(next.kanji);
    setShowPhonetic(next.phonetic);
    setFlipWords(next.flipWords);
    setMarks(next.marks);
    setFilter(next.filter);
    setSetKeys(next.setKeys);
    setSetSize(next.setSize);
    setFlipped(false);
    setAnimate(false);
    setCard(dealNext(next.langs, next.marks, next.filter, null, next.setKeys));
    requestAnimationFrame(() => {
      requestAnimationFrame(() => setAnimate(true));
    });
  }

  useEffect(() => {
    let cancelled = false;
    (async () => {
      const local = loadSettings();
      const localAt = studyStamp(local);
      let remote = null;
      try {
        const response = await fetch("/api/state", { cache: "no-store" });
        if (response.ok) {
          remote = await response.json();
          serverOk.current = true;
        }
      } catch {
        remote = null;
      }
      if (cancelled) return;
      if (!remote || typeof remote !== "object") remote = null;
      const remoteAt = studyStamp(remote);
      if (remote && remoteAt > localAt) {
        if (!matchesLive(remote)) applySettings(remote);
        setBackupNote("Brought your saved marks over to this browser.");
      } else if (local && localAt > 0 && !matchesLive(local)) {
        applySettings(local);
      }
      setBackupReady(true);
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (!backupReady) return;
    const snapshot = {
      savedAt: Date.now(),
      langs: enabled,
      kana: showKana,
      kanji: showKanji,
      phonetic: showPhonetic,
      flipWords,
      marks,
      filter,
      setKeys,
      setSize,
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(snapshot));
    if (!serverOk.current) return undefined;
    const handle = setTimeout(() => {
      fetch("/api/state", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(snapshot),
      }).catch(() => {});
    }, 300);
    return () => clearTimeout(handle);
  }, [backupReady, enabled, showKana, showKanji, showPhonetic, flipWords, marks, filter, setKeys, setSize]);

  useEffect(() => {
    setCard((current) => {
      const pool = poolFor(enabled, marks, filter, setKeys);
      if (current && pool.includes(cardKey(current))) return current;
      return drawFromPool(pool, current ? cardKey(current) : null);
    });
  }, [enabled]);

  useEffect(() => {
    function onKey(event) {
      if (event.key !== "ArrowRight") return;
      event.preventDefault();
      skipCard();
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  function toggleLang(id) {
    const turningOffCurrent = card && card.lang === id && enabled.includes(id) && enabled.length > 1;
    if (turningOffCurrent) {
      setAnimate(false);
      setFlipped(false);
      requestAnimationFrame(() => {
        requestAnimationFrame(() => setAnimate(true));
      });
    }
    setEnabled((current) => {
      const on = current.includes(id);
      if (on && current.length === 1) return current;
      const next = on ? current.filter((item) => item !== id) : [...current, id];
      return languages.map((lang) => lang.id).filter((langId) => next.includes(langId));
    });
  }

  function showCard(next, previousKey) {
    setAnimate(false);
    setFlipped(false);
    setCard(next && previousKey && cardKey(next) === previousKey ? { ...next, nonce: Math.random().toString(36).slice(2) } : next);
    requestAnimationFrame(() => {
      requestAnimationFrame(() => setAnimate(true));
    });
  }

  function grade(color) {
    if (!card) return;
    const key = cardKey(card);
    const nextMarks = { ...marks, [key]: color };
    setMarks(nextMarks);
    showCard(dealNext(enabled, nextMarks, filter, key, setKeys), key);
  }

  function skipCard() {
    if (!card) return;
    const key = cardKey(card);
    showCard(dealNext(enabled, marks, filter, key, setKeys), key);
  }

  function reveal(next) {
    setAnimate(false);
    setFlipped(false);
    setCard(next);
    requestAnimationFrame(() => {
      requestAnimationFrame(() => setAnimate(true));
    });
  }

  function chooseFilter(next) {
    let keys = setKeys;
    if (next === "set" && keys.length === 0) {
      keys = drawSet(enabled, setSize, marks);
      setSetKeys(keys);
    }
    const pool = poolFor(enabled, marks, next, keys);
    setFilter(next);
    if (card && pool.includes(cardKey(card))) return;
    reveal(drawFromPool(pool, card ? cardKey(card) : null));
  }

  function beginSet(keys) {
    setSetKeys(keys);
    setFilter("set");
    reveal(drawFromPool(poolFor(enabled, marks, "set", keys), null));
    stageRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function startNewSet() {
    beginSet(drawSet(enabled, setSize, marks));
  }

  function startCategorySet(category) {
    beginSet(categorySetKeys(category, enabled));
  }

  function toggleKana() {
    if (showKana && !showKanji) setShowKanji(true);
    setShowKana((value) => !value);
  }

  function toggleKanji() {
    if (showKanji && !showKana) setShowKana(true);
    setShowKanji((value) => !value);
  }

  function applyMarks(nextMarks) {
    setMarks(nextMarks);
    const pool = poolFor(enabled, nextMarks, filter, setKeys);
    if (card && pool.includes(cardKey(card))) return;
    if (filter === "all") return;
    reveal(drawFromPool(pool, card ? cardKey(card) : null));
  }

  function markVerb(verbId, color) {
    const nextMarks = { ...marks };
    for (const key of verbCardKeys(verbId)) nextMarks[key] = color;
    applyMarks(nextMarks);
  }

  function markAllRed() {
    const nextMarks = {};
    for (const key of eligibleKeys(languages.map((lang) => lang.id))) nextMarks[key] = "red";
    applyMarks(nextMarks);
  }

  function resetMarks() {
    setMarks({});
    if (filter === "all") return;
    if (filter === "set") {
      reveal(drawFromPool(activeSetKeys(enabled, setKeys), null));
      return;
    }
    setAnimate(false);
    setFlipped(false);
    setCard(null);
    requestAnimationFrame(() => {
      requestAnimationFrame(() => setAnimate(true));
    });
  }

  function cycleCardMark(verbId, direction, langId) {
    const key = `${verbId}|${direction}|${langId}`;
    const upcoming = nextMark(marks[key] ?? null);
    const nextMarks = { ...marks };
    if (upcoming) nextMarks[key] = upcoming;
    else delete nextMarks[key];
    applyMarks(nextMarks);
  }

  function resetSetMarks() {
    const drop = new Set(setKeys);
    const nextMarks = {};
    for (const [key, value] of Object.entries(marks)) {
      if (!drop.has(key)) nextMarks[key] = value;
    }
    applyMarks(nextMarks);
  }

  const verb = card ? verbs.find((item) => item.id === card.verbId) ?? verbs[0] : null;
  const promptLang = card ? languageById(card.lang) : null;
  const toJapanese = card?.direction === "to-ja";
  const lastMark = card ? marks[cardKey(card)] : null;
  const counts = eligibleKeys(enabled).reduce(
    (total, key) => {
      if (marks[key] === "green") total.green += 1;
      if (marks[key] === "red") total.red += 1;
      return total;
    },
    { green: 0, red: 0 },
  );
  const markedCount = Object.keys(marks).length;
  const setMarkedCount = setKeys.filter((key) => marks[key]).length;
  const activeSet = activeSetKeys(enabled, setKeys);
  const setGreen = activeSet.filter((key) => marks[key] === "green").length;
  const setDone = filter === "set" && activeSet.length > 0 && setGreen === activeSet.length;
  const drawableCount = eligibleKeys(enabled).filter((key) => marks[key] !== "green").length;
  const drawCount = Math.min(setSize, drawableCount);

  return (
    <div className="wrap">
      <div className="desk">
      <div className="side">
      <header className="mast">
        <p className="eyebrow">Flashcards</p>
        <h1>One flip at a time.</h1>
        <p className="lede">
          Verbs, numbers, days, months, and family. One side is Japanese. The other is whichever of German,
          English, French, and Spanish you leave on. Tap the card to flip it.
        </p>
      </header>

      <section className="controls" aria-label="Study settings">
        <div className="control-block">
          <h2>Languages on the card</h2>
          <div className="toggles" role="group" aria-label="Languages">
            {languages.map((lang) => {
              const on = enabled.includes(lang.id);
              const last = on && enabled.length === 1;
              return (
                <button
                  key={lang.id}
                  type="button"
                  className={on ? "toggle is-on" : "toggle"}
                  aria-pressed={on}
                  title={last ? "Leave at least one language on" : undefined}
                  onClick={() => toggleLang(lang.id)}
                >
                  {lang.native}
                </button>
              );
            })}
          </div>
        </div>

        <div className="control-block">
          <h2>Which cards</h2>
          <div className="toggles" role="group" aria-label="Which cards to study">
            <button
              type="button"
              className={filter === "all" ? "toggle is-on" : "toggle"}
              aria-pressed={filter === "all"}
              onClick={() => chooseFilter("all")}
            >
              All cards
            </button>
            <button
              type="button"
              className={filter === "green" ? "toggle is-on is-green" : "toggle"}
              aria-pressed={filter === "green"}
              onClick={() => chooseFilter("green")}
            >
              Green checks
              <span className="count">{counts.green}</span>
            </button>
            <button
              type="button"
              className={filter === "red" ? "toggle is-on is-red" : "toggle"}
              aria-pressed={filter === "red"}
              onClick={() => chooseFilter("red")}
            >
              Red marks
              <span className="count">{counts.red}</span>
            </button>
            <button
              type="button"
              className={filter === "set" ? "toggle is-on" : "toggle"}
              aria-pressed={filter === "set"}
              onClick={() => chooseFilter("set")}
            >
              Set
              <span className="count">
                {setKeys.length ? `${setGreen}/${activeSet.length}` : setSize}
              </span>
            </button>
          </div>
          {filter === "set" ? (
            <div className="set-tools">
              <div className="stepper" aria-label="How many cards in the set">
                <button
                  type="button"
                  aria-label="Fewer cards"
                  onClick={() => setSetSize((size) => Math.max(1, size - 1))}
                  disabled={setSize <= 1}
                >
                  −
                </button>
                <span>{drawCount}</span>
                <button
                  type="button"
                  aria-label="More cards"
                  onClick={() => setSetSize((size) => Math.min(drawableCount, size + 1))}
                  disabled={setSize >= drawableCount}
                >
                  +
                </button>
              </div>
              <button type="button" className="new-set" onClick={startNewSet} disabled={drawableCount === 0}>
                New set
              </button>
              <p className="set-note">
                {setDone
                  ? "Every card in this set has a green check."
                  : "New sets come from unmarked and red cards, then cycle until each one is green."}
              </p>
            </div>
          ) : null}
          <details className="word-menu">
            <summary>English words</summary>
            <ul className="word-list">
              {verbs.map((item) => {
                const state = verbMark(item.id, marks);
                return (
                  <li key={item.id}>
                    <span>{item.en}</span>
                    <button
                      type="button"
                      className={state === "green" ? "mini is-green" : "mini"}
                      aria-label={`Green check for ${item.en}`}
                      aria-pressed={state === "green"}
                      onClick={() => markVerb(item.id, "green")}
                    >
                      <CheckIcon />
                    </button>
                    <button
                      type="button"
                      className={state === "red" ? "mini is-red" : "mini"}
                      aria-label={`Red mark for ${item.en}`}
                      aria-pressed={state === "red"}
                      onClick={() => markVerb(item.id, "red")}
                    >
                      <XIcon />
                    </button>
                  </li>
                );
              })}
            </ul>
          </details>
          <div className="mark-actions">
            <button
              type="button"
              className="reset"
              onClick={resetMarks}
              disabled={markedCount === 0}
            >
              Reset checks
            </button>
            <button
              type="button"
              className="reset"
              onClick={resetSetMarks}
              disabled={setMarkedCount === 0}
              title="Clears checks and X marks on the cards in this set. Cards outside the set stay as they are."
            >
              Reset checks in this set
            </button>
            <button type="button" className="reset" onClick={markAllRed}>
              Set all cards to X
            </button>
          </div>
          <p className="backup-note">{backupNote}</p>
        </div>
      </section>
      </div>

      <div className="stage" ref={stageRef}>
        <div className="script-bar">
          <h2>Japanese on the card</h2>
          <div className="toggles" role="group" aria-label="Japanese script">
            <button
              type="button"
              className={showKana ? "toggle is-on" : "toggle"}
              aria-pressed={showKana}
              title="Hiragana and katakana"
              onClick={toggleKana}
            >
              Kana
            </button>
            <button
              type="button"
              className={showKanji ? "toggle is-on" : "toggle"}
              aria-pressed={showKanji}
              title="Kanji"
              onClick={toggleKanji}
            >
              Kanji
            </button>
            <button
              type="button"
              className={showPhonetic ? "toggle is-on" : "toggle"}
              aria-pressed={showPhonetic}
              onClick={() => setShowPhonetic((value) => !value)}
            >
              Phonetic
            </button>
          </div>
        </div>
        {card && verb && promptLang ? (
        <button
          type="button"
          className="card-hit"
          onClick={() => setFlipped((value) => !value)}
          aria-pressed={flipped}
          aria-label={flipped ? "Flip the card back" : "Flip the card"}
        >
          <div
            className={
              animate ? (flipped ? "flip is-flipped" : "flip") : "flip no-motion"
            }
          >
            <div className="face face-front" aria-hidden={flipped}>
              <p className="category">
                {verb.category}
                {lastMark === "green" ? <span className="badge badge-green">Green check</span> : null}
                {lastMark === "red" ? <span className="badge badge-red">Red mark</span> : null}
              </p>
              <p className="prompt-lang">{toJapanese ? promptLang.native : "Japanese"}</p>
              {toJapanese ? (
                <p className={`hero-gloss${promptLang && verb[card.lang].length > 22 ? " is-long" : ""}`}>
                  {verb[card.lang]}
                </p>
              ) : (
                <JapaneseBlock
                  verb={verb}
                  showKana={showKana}
                  showKanji={showKanji}
                  showPhonetic={showPhonetic}
                  showDictionary={false}
                />
              )}
              <p className="task">
                {toJapanese ? "Say it in Japanese" : `Say it in ${promptLang.name}`}
              </p>
              <p className="hint">Tap to flip</p>
            </div>

            <div className="face face-back" aria-hidden={!flipped}>
              <p className="category">
                {verb.category}
                {lastMark === "green" ? <span className="badge badge-green">Green check</span> : null}
                {lastMark === "red" ? <span className="badge badge-red">Red mark</span> : null}
              </p>
              <p className="prompt-lang">{toJapanese ? "Japanese" : promptLang.name}</p>
              {toJapanese ? (
                <JapaneseBlock
                  verb={verb}
                  showKana={showKana}
                  showKanji={showKanji}
                  showPhonetic={showPhonetic}
                  showDictionary
                />
              ) : (
                <p className={`hero-gloss${verb[card.lang].length > 22 ? " is-long" : ""}`}>
                  {verb[card.lang]}
                </p>
              )}
              {!toJapanese ? (
                <JapaneseBlock
                  verb={verb}
                  showKana={showKana}
                  showKanji={showKanji}
                  showPhonetic={showPhonetic}
                  showDictionary
                  compact
                />
              ) : null}
              <GlossList verb={verb} enabledIds={enabled} focusId={card.lang} />
              <p className="hint">Tap to turn it back</p>
            </div>
          </div>
        </button>
        ) : (
          <div className="empty-card">
            {filter === "set" && setDone ? (
              <>
                <p>All {activeSet.length} are green.</p>
                <button type="button" className="new-set" onClick={startNewSet} disabled={drawableCount === 0}>
                  New set of {drawCount}
                </button>
              </>
            ) : (
              <>
                <p>
                  {filter === "green"
                    ? "No green checks yet."
                    : filter === "set"
                      ? drawableCount === 0
                        ? "No unmarked or red cards left."
                        : "No cards left in this set."
                      : "No red marks yet."}
                </p>
                <p className="hint">
                  {filter === "set"
                    ? "Draw a new set, or switch back to all cards."
                    : "Switch back to all cards, or mark a few first."}
                </p>
              </>
            )}
          </div>
        )}

        <div className="actions">
          <button
            type="button"
            className="mark mark-green"
            onClick={() => grade("green")}
            disabled={!card}
            aria-label="Green check"
          >
            <CheckIcon />
          </button>
          <button
            type="button"
            className="mark mark-red"
            onClick={() => grade("red")}
            disabled={!card}
            aria-label="Red mark"
          >
            <XIcon />
          </button>
          <button type="button" className="skip" onClick={skipCard} disabled={!card}>
            Skip
          </button>
          <p className="keyhint">Right arrow skips without a mark.</p>
        </div>
      </div>
      </div>
      <MarkBoard
        marks={marks}
        enabled={enabled}
        flipWords={flipWords}
        showKana={showKana}
        showKanji={showKanji}
        onToggleFlipWords={() => setFlipWords((value) => !value)}
        onCycleMark={cycleCardMark}
        onStartCategorySet={startCategorySet}
      />
    </div>
  );
}
