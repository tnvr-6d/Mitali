"use client";

import React, { useEffect, useState } from "react";
import { Send, Volume2, Mic, Sparkles } from "lucide-react";
import { api, AssistantData } from "@/lib/api";
import { useApp } from "@/lib/i18n";

interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  text: string;
  source?: string;
}

export default function AssistantPage() {
  const { t, setVoiceOpen } = useApp();
  const [meta, setMeta] = useState<AssistantData | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [speakingId, setSpeakingId] = useState<string | null>(null);

  useEffect(() => {
    api.getAssistantData().then((d) => {
      setMeta(d);
      setMessages(d.initial_messages as ChatMessage[]);
    });
  }, []);

  if (!meta) return <div className="p-4 text-sm text-slate-500">{t("common.loading")}</div>;

  const sendQuestion = (qText: string) => {
    const trimmed = qText.trim();
    if (!trimmed) return;
    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: "user",
      text: trimmed,
    };

    const canned = (meta.canned_answers as Record<string, { text: string; source: string }>)[trimmed];
    const replyMsg: ChatMessage = {
      id: `a-${Date.now() + 1}`,
      role: "assistant",
      text:
        canned?.text ??
        "আপনার প্রশ্নটি পেয়েছি। আপনার বড় পুকুরের (পাঙ্গাস, দিন ৬০) তথ্য অনুযায়ী আজ ৪৪ কেজি খাবার (২ বেলা) ও রাতের অক্সিজেন সতর্কতা মেনে চলুন। নিশ্চিত হতে উপজেলা মৎস্য কর্মকর্তার সাথে যোগাযোগ করুন।",
      source: canned?.source ?? "মিতালি জ্ঞানভাণ্ডার",
    };

    setMessages((prev) => [...prev, userMsg, replyMsg]);
    setInput("");
  };

  return (
    <div className="flex flex-col h-[calc(100vh-155px)]">
      <div className="mb-3">
        <h1 className="text-xl font-extrabold text-slate-900 flex items-center gap-1.5">
          <Sparkles className="w-5 h-5 text-teal-700" />
          {t("assistant.title")}
        </h1>
        <p className="text-xs text-slate-500">{t("assistant.subtitle")}</p>
      </div>

      {/* Quick Questions */}
      <div className="flex gap-2 overflow-x-auto pb-2 mb-2 shrink-0">
        {meta.quick_questions.map((q) => (
          <button
            key={q}
            type="button"
            onClick={() => sendQuestion(q)}
            className="shrink-0 px-3 py-1.5 rounded-full bg-white border border-teal-200 text-teal-800 text-xs font-semibold hover:bg-teal-50"
          >
            {q}
          </button>
        ))}
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto space-y-3 pr-1">
        {messages.map((m) => (
          <div
            key={m.id}
            className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}
          >
            <div
              className={`max-w-[85%] rounded-2xl p-3.5 text-xs leading-relaxed shadow-xs ${
                m.role === "user"
                  ? "bg-teal-700 text-white rounded-br-xs"
                  : "bg-white text-slate-800 border border-teal-100 rounded-bl-xs"
              }`}
            >
              <p>{m.text}</p>
              {m.role === "assistant" && (
                <div className="mt-2 pt-1.5 border-t border-slate-100 flex items-center justify-between gap-2">
                  <span className="text-[10px] text-slate-400">
                    {t("assistant.sourceLabel")}: {m.source}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      setSpeakingId(speakingId === m.id ? null : m.id)
                    }
                    className="inline-flex items-center gap-1 text-[11px] font-bold text-teal-700"
                  >
                    <Volume2 className="w-3.5 h-3.5" />
                    {speakingId === m.id ? "চলছে..." : t("assistant.speakBtn")}
                  </button>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Input */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          sendQuestion(input);
        }}
        className="mt-3 flex items-center gap-2 bg-white border border-teal-200 rounded-2xl p-1.5 shadow-xs shrink-0"
      >
        <button
          type="button"
          onClick={() => setVoiceOpen(true)}
          aria-label="ভয়েস"
          className="w-11 h-11 rounded-xl bg-teal-50 text-teal-700 flex items-center justify-center shrink-0"
        >
          <Mic className="w-5 h-5" />
        </button>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder={t("assistant.placeholder")}
          className="flex-1 text-sm bg-transparent outline-none px-1"
        />
        <button
          type="submit"
          aria-label={t("assistant.send")}
          className="w-11 h-11 rounded-xl bg-teal-700 text-white flex items-center justify-center shrink-0"
        >
          <Send className="w-4 h-4" />
        </button>
      </form>
    </div>
  );
}
