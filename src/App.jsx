import { useEffect, useState } from "react";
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

function initialEnabled() {
  const saved = loadSettings();
  const allowed = new Set(languages.map((lang) => lang.id));
  const fromSaved = Array.isArray(saved?.langs)
    ? saved.langs.filter((id) => allowed.has(id))
    : [];
  if (!fromSaved.length) return languages.map((lang) => lang.id);
  return languages.map((lang) => lang.id).filter((id) => fromSaved.includes(id));
}

function initialFlag(key) {
  const saved = loadSettings();
  return Boolean(saved?.[key]);
}

function pick(list) {
  return list[Math.floor(Math.random() * list.length)];
}

function drawCard(enabledIds, previous) {
  const direction = Math.random() < 0.5 ? "to-ja" : "from-ja";
  const lang = pick(enabledIds);
  let verb = pick(verbs);
  let guard = 0;
  while (
    previous &&
    verb.id === previous.verbId &&
    lang === previous.lang &&
    direction === previous.direction &&
    verbs.length > 1 &&
    guard < 8
  ) {
    verb = pick(verbs);
    guard += 1;
  }
  return {
    verbId: verb.id,
    lang,
    direction,
    nonce: Math.random().toString(36).slice(2),
  };
}

function languageById(id) {
  return languages.find((lang) => lang.id === id);
}

function FormLine({ label, form, showKanji, showPhonetic, primary }) {
  return (
    <div className={primary ? "form-line is-primary" : "form-line"}>
      <p className="form-label">{label}</p>
      <p className="kana" lang="ja">
        {form.kana}
      </p>
      {showKanji && form.kanji ? (
        <p className="kanji" lang="ja">
          {form.kanji}
        </p>
      ) : null}
      {showPhonetic ? <p className="phonetic">{form.romaji}</p> : null}
    </div>
  );
}

function JapaneseBlock({ verb, showKanji, showPhonetic, showDictionary, compact = false }) {
  return (
    <div className={compact ? "ja is-recap" : "ja"}>
      <FormLine
        label="ます"
        form={verb.polite}
        showKanji={showKanji}
        showPhonetic={showPhonetic}
        primary
      />
      {showDictionary ? (
        <FormLine
          label="dictionary"
          form={verb.dictionary}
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

export default function App() {
  const [enabled, setEnabled] = useState(initialEnabled);
  const [showKanji, setShowKanji] = useState(() => initialFlag("kanji"));
  const [showPhonetic, setShowPhonetic] = useState(() => initialFlag("phonetic"));
  const [card, setCard] = useState(() => drawCard(initialEnabled(), null));
  const [flipped, setFlipped] = useState(false);
  const [animate, setAnimate] = useState(true);

  useEffect(() => {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ langs: enabled, kanji: showKanji, phonetic: showPhonetic }),
    );
  }, [enabled, showKanji, showPhonetic]);

  useEffect(() => {
    setCard((current) => {
      if (current && enabled.includes(current.lang)) return current;
      return drawCard(enabled, current);
    });
  }, [enabled]);

  useEffect(() => {
    function onKey(event) {
      if (event.key !== "ArrowRight") return;
      event.preventDefault();
      goNext();
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  function toggleLang(id) {
    const turningOffCurrent = card.lang === id && enabled.includes(id) && enabled.length > 1;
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

  function goNext() {
    setAnimate(false);
    setFlipped(false);
    setCard((current) => drawCard(enabled, current));
    requestAnimationFrame(() => {
      requestAnimationFrame(() => setAnimate(true));
    });
  }

  const verb = verbs.find((item) => item.id === card.verbId) ?? verbs[0];
  const promptLang = languageById(card.lang);
  const toJapanese = card.direction === "to-ja";

  return (
    <div className="wrap">
      <div className="desk">
      <div className="side">
      <header className="mast">
        <p className="eyebrow">Flashcards</p>
        <h1>Verbs, one flip at a time.</h1>
        <p className="lede">
          {verbs.length} verbs. One side is Japanese. The other is whichever of German,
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
          <h2>Japanese on the card</h2>
          <div className="toggles" role="group" aria-label="Japanese script">
            <span className="chip-lock" title="Hiragana and katakana stay visible">
              Kana
            </span>
            <button
              type="button"
              className={showKanji ? "toggle is-on" : "toggle"}
              aria-pressed={showKanji}
              onClick={() => setShowKanji((value) => !value)}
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
      </section>
      </div>

      <div className="stage">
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
              <p className="category">{verb.category}</p>
              <p className="prompt-lang">{toJapanese ? promptLang.native : "Japanese"}</p>
              {toJapanese ? (
                <p className={`hero-gloss${promptLang && verb[card.lang].length > 22 ? " is-long" : ""}`}>
                  {verb[card.lang]}
                </p>
              ) : (
                <JapaneseBlock
                  verb={verb}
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
              <p className="category">{verb.category}</p>
              <p className="prompt-lang">{toJapanese ? "Japanese" : promptLang.name}</p>
              {toJapanese ? (
                <JapaneseBlock
                  verb={verb}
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

        <div className="actions">
          <button type="button" className="next" onClick={goNext}>
            Next card
          </button>
          <p className="keyhint">Right arrow also deals the next card.</p>
        </div>
      </div>
      </div>
    </div>
  );
}
