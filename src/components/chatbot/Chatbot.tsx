"use client";

import React, { useState, useCallback } from "react";
import { AnimatePresence } from "framer-motion";
import ChatbotLauncher from "./ChatbotLauncher";
import ChatWindow from "./ChatWindow";
import { ChatMessage, FAQItem } from "./types";
import {
  WELCOME_MESSAGE,
  FALLBACK_MESSAGE,
  findMatchingFAQ,
} from "./faq.data";

function formatCurrentTime(): string {
  const now = new Date();
  return now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [hasUnread, setHasUnread] = useState(true);
  const [isTyping, setIsTyping] = useState(false);

  const [messages, setMessages] = useState<ChatMessage[]>(() => [
    {
      id: "msg-welcome",
      sender: "assistant",
      text: WELCOME_MESSAGE,
      timestamp: formatCurrentTime(),
    },
  ]);

  const handleToggle = useCallback(() => {
    setIsOpen((prev) => {
      const next = !prev;
      if (next) {
        setHasUnread(false);
      }
      return next;
    });
  }, []);

  const handleClose = useCallback(() => {
    setIsOpen(false);
  }, []);

  const handleSelectFaq = useCallback((faq: FAQItem) => {
    const userTimestamp = formatCurrentTime();
    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      sender: "user",
      text: faq.question,
      timestamp: userTimestamp,
    };

    setMessages((prev) => [...prev, userMsg]);
    setIsTyping(true);

    setTimeout(() => {
      const assistantMsg: ChatMessage = {
        id: `assistant-${Date.now()}`,
        sender: "assistant",
        text: faq.answer,
        timestamp: formatCurrentTime(),
        action: faq.action,
        relatedFaqIds: faq.suggestedFollowUps,
      };

      setMessages((prev) => [...prev, assistantMsg]);
      setIsTyping(false);
    }, 550);
  }, []);

  const handleSendMessage = useCallback((text: string) => {
    const userTimestamp = formatCurrentTime();
    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      sender: "user",
      text,
      timestamp: userTimestamp,
    };

    setMessages((prev) => [...prev, userMsg]);
    setIsTyping(true);

    setTimeout(() => {
      const matchedFaq = findMatchingFAQ(text);

      let assistantMsg: ChatMessage;

      if (matchedFaq) {
        assistantMsg = {
          id: `assistant-${Date.now()}`,
          sender: "assistant",
          text: matchedFaq.answer,
          timestamp: formatCurrentTime(),
          action: matchedFaq.action,
          relatedFaqIds: matchedFaq.suggestedFollowUps,
        };
      } else {
        assistantMsg = {
          id: `assistant-${Date.now()}`,
          sender: "assistant",
          text: FALLBACK_MESSAGE,
          timestamp: formatCurrentTime(),
          isFallback: true,
        };
      }

      setMessages((prev) => [...prev, assistantMsg]);
      setIsTyping(false);
    }, 650);
  }, []);

  const handleResetChat = useCallback(() => {
    setIsTyping(false);
    setMessages([
      {
        id: `welcome-${Date.now()}`,
        sender: "assistant",
        text: WELCOME_MESSAGE,
        timestamp: formatCurrentTime(),
      },
    ]);
  }, []);

  return (
    <>
      <AnimatePresence>
        {!isOpen && (
          <ChatbotLauncher
            isOpen={isOpen}
            onToggle={handleToggle}
            hasUnread={hasUnread}
          />
        )}
      </AnimatePresence>

      <ChatWindow
        isOpen={isOpen}
        onClose={handleClose}
        messages={messages}
        onSendMessage={handleSendMessage}
        onSelectFaq={handleSelectFaq}
        onResetChat={handleResetChat}
        isTyping={isTyping}
      />
    </>
  );
}
