// src/AISearchInput.tsx
import React, { useState } from "react";
import { FileText, ArrowUp } from "lucide-react";
import { OramaCloud } from "@orama/core";
import {
  ChatRoot,
  SearchRoot,
  SearchInput,
  SearchResults,
  FacetTabs,
  ChatInteractions,
  PromptTextArea,
  SlidingPanel,
} from "@orama/ui/components";
import { useSearchContext } from "@orama/ui/contexts";

type Position = "default" | "top-right";

export interface AISearchInputProps {
  placeholder?: string;
  className?: string;
  position?: Position;
  projectId: string;
  apiKey: string;
  readUrl?: string;
}

export function AISearchInput({
  placeholder = "Ask your question here in plain language",
  className = "",
  position = "default",
  projectId = "8cd95abc-5a6a-4733-bf39-b688b3ab762a",
  apiKey = "c1__IAtTSk9gzkAMnQVLfmW1e-_mNTdiU8J5V2UGeu6Z9AJSlVrVEpyTHC1Fe0",
  readUrl = "https://collections.orama.com",
}: AISearchInputProps) {
  const positionClass =
    position === "top-right" ? "ai-search-input-top-right" : "";
  const { selectedFacet } = useSearchContext(); // if not used, remove
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [isAnimatingOut, setIsAnimatingOut] = useState(false);
  const [isInputFocused, setIsInputFocused] = useState(false);
  const [isInputHover, setIsInputHover] = useState(false);
  const [showChat, setShowChat] = useState(false);
  const [inputValue, setInputValue] = useState("");

  const showToast = (message: string) => {
    const toast = document.createElement("div");
    toast.textContent = message;
    toast.style.cssText = `
      position: fixed; bottom: 20px; left: 50%; transform: translateX(-50%);
      background: #333; color: white; padding: 12px 16px; border-radius: 8px; z-index: 9999;
      box-shadow: 0 4px 12px rgba(0,0,0,.3); transition: all .3s ease;
    `;
    document.body.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = "0";
      setTimeout(() => toast.remove(), 300);
    }, 3000);
  };

  const orama = new OramaCloud({
    projectId,
    apiKey,
    cluster: { readUrl },
  });

  return (
    <div
      className={`ai-search-input ${positionClass} ${className}`}
      onMouseEnter={() => {
        if (!showChat && !inputValue) {
          setShowSuggestions(true);
          setIsAnimatingOut(false);
        }
      }}
      onMouseLeave={() => {
        if (!showChat && !inputValue) {
          setIsAnimatingOut(true);
          setTimeout(() => {
            setShowSuggestions(false);
            setIsAnimatingOut(false);
          }, 300);
        }
      }}
    >
      <div className="ai-search-input-container">
        <SearchRoot client={orama}>
          <ChatRoot client={orama}>
            <div className={`ai-search-input ${positionClass} ${className}`}>
              <div className="flex w-full relative">
                <SearchInput.Wrapper
                  className="relative ai-search-field"
                  style={{
                    borderRadius: 8,
                    border: isInputFocused
                      ? "2px solid #6b7280"
                      : "1px solid rgba(255,255,255,0.10)",
                    backgroundColor: "#000",
                    boxShadow:
                      "0px 291px 81px rgba(0,0,0,0.01), 0px 186px 74px rgba(0,0,0,0.01)",
                    padding: "1px 6px",
                    transition: "all 0.2s ease",
                    overflow: "visible",
                  }}
                >
                  <span
                    className="absolute left-4 top-1/2 z-10"
                    style={{ transform: "translateY(-50%)" }}
                  >
                    <img
                      src={
                        isInputFocused
                          ? "/images/orama-logo-variant-2.svg"
                          : "/images/orama-logo-white.svg"
                      }
                      alt="Orama"
                    />
                  </span>
                  <SearchInput.Input
                    inputId="ai-search"
                    ariaLabel="Search with AI"
                    placeholder={isInputFocused ? "" : placeholder}
                    className="h-full w-full border-none bg-transparent pl-8 pr-12 text-white focus:outline-none focus:ring-0"
                    style={{
                      borderRadius: 8,
                      fontSize: 14,
                      marginLeft: 10,
                      width: 484,
                      backgroundColor: "#000",
                      transition: "background-color .2s ease",
                      color: "#d1d5db",
                    }}
                    autoComplete="off"
                    autoCorrect="off"
                    autoCapitalize="off"
                    spellCheck={false}
                    value={inputValue}
                    onChange={(e) => {
                      setInputValue(e.target.value);
                      if (showChat) setShowChat(false);
                    }}
                    onMouseEnter={() => setIsInputHover(true)}
                    onMouseLeave={() => setIsInputHover(false)}
                    onFocus={() => {
                      setIsInputFocused(true);
                      setShowSuggestions(false);
                    }}
                    onBlur={() => setIsInputFocused(false)}
                  />
                </SearchInput.Wrapper>

                {inputValue && (
                  <div
                    className="absolute right-3 top-1/2 cursor-pointer z-20"
                    style={{
                      transform: "translateY(-50%)",
                      display: "flex",
                      width: 24,
                      height: 24,
                      justifyContent: "center",
                      alignItems: "center",
                      borderRadius: 5,
                      background: "#E5E5E5",
                      boxShadow: "0 1px 2px rgba(0,0,0,0.05)",
                    }}
                    onClick={() => {
                      console.log("Submit:", inputValue);
                      showToast("Query submitted");
                    }}
                  >
                    <ArrowUp size={12} color="#000" />
                  </div>
                )}
              </div>

              {showSuggestions && !showChat && !inputValue && (
                <SearchResults.NoResults>
                  {() => (
                    <div>
                      <div
                        className={`flex flex-col gap-2 items-start ${
                          isAnimatingOut
                            ? "suggestions-animate-out"
                            : "suggestions-animate-in"
                        }`}
                      >
                        <SlidingPanel.Trigger
                          className="cursor-pointer inline-flex py-0.5 items-center gap-2.5 rounded border border-[#754196] text-[#E9D7FF] h-5 text-sm"
                          onClick={() => {
                            setShowChat(true);
                            setInputValue("How does Orama use AI?");
                            showToast("AI suggestion clicked");
                          }}
                          initialPrompt="How does Orama use AI?"
                        >
                          <img src="/images/orama-sparkle.svg" alt="" />
                          How does Orama use AI?
                        </SlidingPanel.Trigger>

                        <SlidingPanel.Trigger
                          className="cursor-pointer inline-flex px-2.5 py-0.5 items-center gap-2.5 rounded border border-[#754196] text-[#E9D7FF] h-5 text-sm"
                          onClick={() => {
                            setShowChat(true);
                            setInputValue(
                              "How the AI-CTA can improve engagement?"
                            );
                            showToast("AI suggestion clicked");
                          }}
                          initialPrompt="How the AI-CTA can improve engagement?"
                        >
                          <img src="/images/orama-sparkle.svg" alt="" />
                          How the AI-CTA can improve engagement?
                        </SlidingPanel.Trigger>

                        <SlidingPanel.Trigger
                          className="cursor-pointer inline-flex px-2.5 py-0.5 items-center gap-2.5 rounded border border-[#754196] text-[#E9D7FF] h-5 text-sm"
                          onClick={() => {
                            setShowChat(true);
                            setInputValue("What is the AI-CTA?");
                            showToast("AI suggestion clicked");
                          }}
                          initialPrompt="What is the AI-CTA?"
                        >
                          <img src="/images/orama-sparkle.svg" alt="" />
                          What is the AI-CTA?
                        </SlidingPanel.Trigger>
                      </div>
                    </div>
                  )}
                </SearchResults.NoResults>
              )}

              {!showChat && inputValue && (
                <div className="flex justify-end">
                  <SearchResults.List className="mt-4 bg-black rounded-lg border border-gray-700 p-4 space-y-3 max-w-md h-[490px] overflow-y-auto">
                    {(hit: any, index: number) => {
                      const document = hit.document as any;
                      return (
                        <>
                          {index === 0 && (
                            <div className="mb-3">
                              <h3
                                className="text-sm font-medium"
                                style={{ color: "#d1d5db" }}
                              >
                                Results
                              </h3>
                            </div>
                          )}
                          <SearchResults.Item
                            key={hit.id}
                            className="p-3 rounded-lg border border-gray-700 hover:bg-[#404040] transition-colors cursor-pointer"
                          >
                            <div
                              className="flex items-start"
                              style={{ gap: 12 }}
                            >
                              <div className="flex-shrink-0 w-8 h-8 flex items-center justify-center">
                                <FileText className="w-4 h-4" color="#9ca3af" />
                              </div>
                              <div className="flex-1 min-w-0">
                                <h3
                                  className="text-sm font-medium"
                                  style={{ color: "#fff", marginBottom: 4 }}
                                >
                                  {document.title || document.plot}
                                </h3>
                                <p
                                  className="text-sm"
                                  style={{ color: "#d1d5db" }}
                                >
                                  {document.plot || document.title}
                                </p>
                                {document.rating && (
                                  <div
                                    className="mt-2 text-xs"
                                    style={{ color: "#9ca3af" }}
                                  >
                                    Rating: {document.rating}/10
                                  </div>
                                )}
                              </div>
                              <div className="flex-shrink-0" aria-hidden>
                                <svg
                                  width="16"
                                  height="16"
                                  viewBox="0 0 24 24"
                                  stroke="#9ca3af"
                                  fill="none"
                                >
                                  <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M9 5l7 7-7 7"
                                  />
                                </svg>
                              </div>
                            </div>
                          </SearchResults.Item>
                        </>
                      );
                    }}
                  </SearchResults.List>
                </div>
              )}

              {showChat && (
                <div
                  className="mt-4 bg-black p-6 w-full max-w-2xl"
                  style={{
                    animation: "chatSlideIn .3s ease-out",
                    transformOrigin: "top",
                    opacity: 0,
                    animationFillMode: "forwards",
                  }}
                >
                  <style>{`
                    @keyframes chatSlideIn {
                      from { opacity: 0; transform: translateY(-10px) scale(.98); }
                      to   { opacity: 1; transform: translateY(0) scale(1); }
                    }
                  `}</style>

                  <div className="flex-1 overflow-y-auto mb-4 max-h-96">
                    <ChatInteractions.Wrapper>
                      {(interaction) => (
                        <div className="flex flex-col gap-3 py-4">
                          <ChatInteractions.UserPrompt className="flex gap-3 flex-row-reverse">
                            <div className="flex-1 max-w-xs text-right">
                              <div
                                className="inline-block text-white"
                                style={{
                                  padding: "12px 8px",
                                  borderRadius: 4,
                                  background: "#262626",
                                }}
                              >
                                <p className="text-sm">{interaction.query}</p>
                              </div>
                            </div>
                          </ChatInteractions.UserPrompt>

                          <div className="flex gap-3">
                            <div className="inline-block p-3 rounded-2xl text-gray-200 text-sm max-w-full">
                              <ChatInteractions.Loading
                                interaction={interaction}
                              >
                                <div
                                  style={{
                                    display: "flex",
                                    flexDirection: "column",
                                    alignItems: "flex-start",
                                    gap: 10,
                                    width: "100%",
                                  }}
                                >
                                  <div
                                    className="h-2 rounded"
                                    style={{
                                      width: "80%",
                                      background:
                                        "linear-gradient(90deg,#737373 0%,#525252 100%)",
                                    }}
                                  />
                                  <div
                                    className="h-2 rounded"
                                    style={{
                                      width: "60%",
                                      background:
                                        "linear-gradient(90deg,#737373 0%,#525252 100%)",
                                    }}
                                  />
                                  <div
                                    className="h-2 rounded"
                                    style={{
                                      width: "40%",
                                      background:
                                        "linear-gradient(90deg,#737373 0%,#525252 100%)",
                                    }}
                                  />
                                </div>
                              </ChatInteractions.Loading>

                              <ChatInteractions.Error interaction={interaction}>
                                <p style={{ color: "#f87171" }}>
                                  Error occurred while fetching the response.
                                </p>
                              </ChatInteractions.Error>

                              <ChatInteractions.AssistantMessage
                                markdownClassnames={{
                                  p: "my-2",
                                  pre: "rounded-md",
                                  code: "bg-gray-700 p-1 rounded",
                                  a: "text-blue-400 underline",
                                }}
                              >
                                {interaction.response}
                              </ChatInteractions.AssistantMessage>
                            </div>
                          </div>
                        </div>
                      )}
                    </ChatInteractions.Wrapper>
                  </div>

                  <div
                    className="flex items-center justify-end gap-2 text-sm mt-4"
                    style={{ borderTop: "1px solid rgba(255,255,255,0.10)" }}
                  >
                    <span style={{ color: "#9ca3af" }}>Powered by</span>
                    <img
                      src="/images/orama-logo-variant-2.svg"
                      alt="Orama"
                      width={16}
                      height={16}
                    />
                    <span style={{ color: "#fff" }}>orama</span>
                  </div>
                </div>
              )}
            </div>
          </ChatRoot>
        </SearchRoot>
      </div>
    </div>
  );
}
