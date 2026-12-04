"use client";

import React, { useMemo, useState, useSyncExternalStore } from "react";
import {
  Check,
  Copy,
  Feather,
  MessageSquareHeart,
  Send,
  Share2,
  Trash2,
} from "lucide-react";
import { SITE_CONFIG } from "@/lib/site";
import { useLanguage } from "@/components/LanguageProvider";
import { formatPostDate, toDevanagariDigits } from "@/lib/format";

export type SuggestionCategory = "poem-topic" | "appreciation" | "improvement";

interface ReaderSuggestion {
  id: string;
  name: string;
  category: SuggestionCategory;
  message: string;
  date: string;
}

const STORAGE_KEY = "kavitachi-reader-suggestions";
const CHANGE_EVENT = "kavitachi-suggestions-change";

const CATEGORY_OPTIONS: Array<{
  id: SuggestionCategory;
  labelMr: string;
  labelEn: string;
}> = [
  {
    id: "appreciation",
    labelMr: "अभिप्राय / कौतुक",
    labelEn: "Appreciation",
  },
  {
    id: "poem-topic",
    labelMr: "कवितेचा विषय सुचवा",
    labelEn: "Poem topic idea",
  },
  {
    id: "improvement",
    labelMr: "पुस्तिकेबद्दल सूचना",
    labelEn: "Site suggestion",
  },
];

function subscribeSuggestions(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(CHANGE_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(CHANGE_EVENT, callback);
  };
}

function getClientSuggestionsSnapshot(): string {
  try {
    return window.localStorage.getItem(STORAGE_KEY) || "[]";
  } catch {
    return "[]";
  }
}

function getServerSuggestionsSnapshot(): string {
  return "[]";
}

function saveSuggestions(items: ReaderSuggestion[]) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  } catch {
    // Ignore storage quota/restriction errors
  }
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

export function SuggestionSection() {
  const { lang } = useLanguage();
  const isEn = lang === "en";

  const rawJson = useSyncExternalStore(
    subscribeSuggestions,
    getClientSuggestionsSnapshot,
    getServerSuggestionsSnapshot,
  );

  const suggestions = useMemo<ReaderSuggestion[]>(() => {
    try {
      const parsed = JSON.parse(rawJson);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }, [rawJson]);

  const [name, setName] = useState("");
  const [category, setCategory] = useState<SuggestionCategory>("appreciation");
  const [message, setMessage] = useState("");
  const [submittedNote, setSubmittedNote] = useState<ReaderSuggestion | null>(
    null,
  );
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState("");

  const getCategoryLabel = (cat: SuggestionCategory) => {
    const found = CATEGORY_OPTIONS.find((opt) => opt.id === cat);
    if (!found) return cat;
    return isEn ? found.labelEn : found.labelMr;
  };

  const formatNoteForShare = (note: ReaderSuggestion) => {
    const label = getCategoryLabel(note.category);
    return isEn
      ? `[${label}] Feedback for ${SITE_CONFIG.englishName}\nFrom: ${note.name}\n\n"${note.message}"`
      : `[${label}] ${SITE_CONFIG.name} साठी अभिप्राय\nनाव: ${note.name}\n\n"${note.message}"`;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedMessage = message.trim();
    const trimmedName = name.trim();

    if (!trimmedMessage) {
      setErrorMsg(
        isEn
          ? "Please write your suggestion or message before saving."
          : "कृपया नोंद करण्यापूर्वी तुमचा अभिप्राय किंवा सूचना लिहा.",
      );
      return;
    }

    setErrorMsg("");
    const todayIso = new Date().toISOString().slice(0, 10);
    const newEntry: ReaderSuggestion = {
      id: `${Date.now()}`,
      name: trimmedName || (isEn ? "A Reader" : "एक वाचक"),
      category,
      message: trimmedMessage,
      date: todayIso,
    };

    const next = [newEntry, ...suggestions].slice(0, 20);
    saveSuggestions(next);
    setSubmittedNote(newEntry);
    setMessage("");
    setName("");
  };

  const handleCopyNote = async (note: ReaderSuggestion) => {
    try {
      await navigator.clipboard.writeText(formatNoteForShare(note));
      setCopiedId(note.id);
      setTimeout(() => setCopiedId(null), 2000);
    } catch {
      // Ignore clipboard failures
    }
  };

  const handleWhatsAppNote = (note: ReaderSuggestion) => {
    const text = formatNoteForShare(note);
    window.open(
      `https://wa.me/?text=${encodeURIComponent(text)}`,
      "_blank",
      "noopener,noreferrer",
    );
  };

  const handleDeleteNote = (id: string) => {
    const next = suggestions.filter((item) => item.id !== id);
    saveSuggestions(next);
    if (submittedNote?.id === id) {
      setSubmittedNote(null);
    }
  };

  return (
    <div className="mt-8 grid gap-8 lg:grid-cols-12">
      {/* Left: Handwritten-feel Feedback Slip Form */}
      <div className="lg:col-span-7">
        <form
          onSubmit={handleSubmit}
          className="rounded-sm border border-[#2A2118]/20 bg-[#FFFDF8] p-6 shadow-[2px_2px_0_rgba(42,33,24,0.08)] sm:p-7"
        >
          <div className="flex items-center justify-between border-b border-dashed border-[#2A2118]/20 pb-4">
            <div className="flex items-center gap-2">
              <Feather className="h-4 w-4 text-[#A53317]" strokeWidth={1.6} />
              <h3 className="font-serif text-lg font-semibold text-[#2A2118]">
                {isEn
                  ? "Leave a note or suggestion"
                  : "अभिप्राय किंवा सूचना नोंदवा"}
              </h3>
            </div>
            <span className="font-mono text-[11px] text-[#7C6D5E]">
              {isEn ? "READER SLIP" : "वाचक पान"}
            </span>
          </div>

          {/* Category pills */}
          <div className="mt-5">
            <p className="text-xs font-medium text-[#584A3D]">
              {isEn ? "Topic" : "विषय निवडा"}
            </p>
            <div className="mt-2 flex flex-wrap gap-2">
              {CATEGORY_OPTIONS.map((opt) => {
                const active = category === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setCategory(opt.id)}
                    className={`rounded-sm border px-3 py-1.5 text-xs font-medium transition-colors ${
                      active
                        ? "border-[#2A2118] bg-[#2A2118] text-[#FBF5E8]"
                        : "border-[#2A2118]/20 bg-[#FBF5E8] text-[#584A3D] hover:border-[#A53317]/50 hover:text-[#2A2118]"
                    }`}
                  >
                    {isEn ? opt.labelEn : opt.labelMr}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Name input */}
          <div className="mt-5">
            <label
              htmlFor="suggestion-name"
              className="block text-xs font-medium text-[#584A3D]"
            >
              {isEn ? "Your name (optional)" : "तुमचे नाव (ऐच्छिक)"}
            </label>
            <input
              id="suggestion-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder={isEn ? "e.g., Sneha Kulkarni" : "उदा. स्नेहा कुलकर्णी"}
              className="mt-1.5 w-full rounded-sm border border-[#2A2118]/20 bg-[#FBF5E8]/60 px-3.5 py-2 text-sm text-[#2A2118] placeholder:text-[#7C6D5E]/70 focus:border-[#A53317] focus:bg-[#FFFDF8] focus:outline-none"
            />
          </div>

          {/* Message textarea */}
          <div className="mt-4">
            <label
              htmlFor="suggestion-message"
              className="block text-xs font-medium text-[#584A3D]"
            >
              {isEn
                ? "Your suggestion, poem idea, or feedback"
                : "तुमची सूचना, कवितेचा विषय किंवा अभिप्राय"}
            </label>
            <textarea
              id="suggestion-message"
              rows={4}
              value={message}
              onChange={(e) => {
                setMessage(e.target.value);
                if (errorMsg) setErrorMsg("");
              }}
              placeholder={
                isEn
                  ? "Write a thoughtful note for Kavita, suggest a poem theme, or share ideas for this literary notebook..."
                  : "कवितासाठी तुमचा अभिप्राय लिहा, पुढच्या कवितेसाठी एखादा विषय सुचवा किंवा या पुस्तिकेबद्दल तुमचं मत मांडा..."
              }
              className="mt-1.5 w-full resize-y rounded-sm border border-[#2A2118]/20 bg-[#FBF5E8]/60 px-3.5 py-2.5 text-sm leading-[1.75] text-[#2A2118] placeholder:text-[#7C6D5E]/70 focus:border-[#A53317] focus:bg-[#FFFDF8] focus:outline-none"
            />
          </div>

          {errorMsg && (
            <p className="mt-3 text-xs font-medium text-[#A53317]">
              {errorMsg}
            </p>
          )}

          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#2A2118]/10 pt-4">
            <span className="text-[11px] text-[#7C6D5E]">
              {isEn
                ? "Saved in your notebook & ready to share directly"
                : "तुमच्या वहीत जपले जाईल आणि थेट पाठवता येईल"}
            </span>
            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-sm bg-[#A53317] px-5 py-2 text-xs font-semibold text-[#FFFDF8] shadow-[2px_2px_0_rgba(42,33,24,0.25)] transition-colors hover:bg-[#7F240E]"
            >
              <Send className="h-3.5 w-3.5" strokeWidth={1.6} />
              <span>{isEn ? "Pin to guestbook" : "वहीत नोंदवा"}</span>
            </button>
          </div>
        </form>

        {/* Immediate confirmation + direct send actions */}
        {submittedNote && (
          <div className="mt-4 rounded-sm border border-[#A53317]/30 bg-[#F2E7D4] p-4">
            <p className="font-serif text-sm font-semibold text-[#2A2118]">
              {isEn
                ? "Thank you! Your note is pinned in the reader ledger."
                : "धन्यवाद! तुमचा अभिप्राय वाचक नोंदवहीत जतन झाला आहे."}
            </p>
            <p className="mt-1 text-xs text-[#584A3D]">
              {isEn
                ? "Want to send it directly to Kavita as well? Share via WhatsApp or copy the formatted note:"
                : "हा अभिप्राय आईपर्यंत थेट पोहोचवायचा असल्यास WhatsApp वर पाठवा किंवा कॉपी करा:"}
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => handleWhatsAppNote(submittedNote)}
                className="inline-flex items-center gap-1.5 rounded-sm border border-[#2A2118]/20 bg-[#FFFDF8] px-3 py-1.5 text-xs font-medium text-[#2A2118] transition-colors hover:border-[#A53317]/60 hover:text-[#A53317]"
              >
                <Share2 className="h-3.5 w-3.5" strokeWidth={1.6} />
                <span>{isEn ? "Send via WhatsApp" : "WhatsApp वर पाठवा"}</span>
              </button>
              <button
                type="button"
                onClick={() => handleCopyNote(submittedNote)}
                className="inline-flex items-center gap-1.5 rounded-sm border border-[#2A2118]/20 bg-[#FFFDF8] px-3 py-1.5 text-xs font-medium text-[#2A2118] transition-colors hover:border-[#A53317]/60 hover:text-[#A53317]"
              >
                {copiedId === submittedNote.id ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[#A53317]" strokeWidth={1.6} />
                    <span className="text-[#A53317]">
                      {isEn ? "Copied" : "कॉपी झाले"}
                    </span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" strokeWidth={1.6} />
                    <span>{isEn ? "Copy note" : "संदेश कॉपी करा"}</span>
                  </>
                )}
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Right: Guestbook Ledger / Saved Reader Notes */}
      <div className="lg:col-span-5">
        <div className="flex h-full flex-col rounded-sm border border-[#2A2118]/20 bg-[#F2E7D4]/70 p-6">
          <div className="flex items-center justify-between border-b border-[#2A2118]/15 pb-3">
            <div className="flex items-center gap-2">
              <MessageSquareHeart
                className="h-4 w-4 text-[#A53317]"
                strokeWidth={1.6}
              />
              <h3 className="font-serif text-base font-semibold text-[#2A2118]">
                {isEn ? "Reader Ledger" : "वाचक नोंदवही"}
              </h3>
            </div>
            <span className="font-mono text-[11px] text-[#7C6D5E]">
              {isEn
                ? `${suggestions.length} NOTES`
                : `${toDevanagariDigits(suggestions.length)} नोंदी`}
            </span>
          </div>

          {suggestions.length > 0 ? (
            <ul className="mt-4 space-y-3">
              {suggestions.map((item) => (
                <li
                  key={item.id}
                  className="rounded-sm border border-[#2A2118]/15 bg-[#FFFDF8] p-4 shadow-[1px_1px_0_rgba(42,33,24,0.06)]"
                >
                  <div className="flex items-center justify-between gap-2 text-[11px] text-[#7C6D5E]">
                    <span className="font-medium text-[#A53317]">
                      {getCategoryLabel(item.category)}
                    </span>
                    <div className="flex items-center gap-2">
                      <time dateTime={item.date} className="font-mono">
                        {formatPostDate(item.date, lang)}
                      </time>
                      <button
                        type="button"
                        onClick={() => handleDeleteNote(item.id)}
                        aria-label={isEn ? "Remove note" : "नोंद काढा"}
                        className="text-[#7C6D5E] transition-colors hover:text-[#A53317]"
                      >
                        <Trash2 className="h-3.5 w-3.5" strokeWidth={1.5} />
                      </button>
                    </div>
                  </div>
                  <p className="mt-2 font-serif text-sm leading-[1.75] text-[#2A2118]">
                    “{item.message}”
                  </p>
                  <div className="mt-2.5 flex items-center justify-between border-t border-[#2A2118]/10 pt-2">
                    <span className="text-xs font-medium text-[#584A3D]">
                      — {item.name}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleWhatsAppNote(item)}
                      className="text-[11px] font-medium text-[#A53317] hover:underline"
                    >
                      {isEn ? "Share" : "पाठवा"}
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <div className="my-auto py-8 text-center">
              <p className="font-serif text-sm italic text-[#584A3D] leading-[1.8]">
                {isEn
                  ? "“Every poem grows warmer when a reader writes back.”"
                  : "“वाचकांचा एक शब्दही कवितेला नवी उभारी देतो.”"}
              </p>
              <p className="mt-2 text-xs text-[#7C6D5E] leading-[1.7]">
                {isEn
                  ? "Be the first to pen a suggestion, topic request, or note of appreciation on the left."
                  : "डावीकडील पानावर तुमचा पहिला अभिप्राय किंवा कवितेचा विषय नक्की नोंदवा."}
              </p>
              <div className="mt-5 flex flex-wrap justify-center gap-2">
                <a
                  href={SITE_CONFIG.social.youtube.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-sm border border-[#2A2118]/20 bg-[#FFFDF8] px-3 py-1.5 text-xs font-medium text-[#584A3D] transition-colors hover:border-[#A53317]/50 hover:text-[#A53317]"
                >
                  {isEn ? "Comment on YouTube" : "YouTube वर कमेंट करा"}
                </a>
                <a
                  href={SITE_CONFIG.social.instagram.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-sm border border-[#2A2118]/20 bg-[#FFFDF8] px-3 py-1.5 text-xs font-medium text-[#584A3D] transition-colors hover:border-[#A53317]/50 hover:text-[#A53317]"
                >
                  {isEn ? "DM on Instagram" : "Instagram वर संदेश"}
                </a>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
