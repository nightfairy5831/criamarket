"use client";

import { useState } from "react";
import { campaigns, directMessages, Campaign } from "@/data/mockData";
import { PlusIcon, SendIcon } from "@/components/icons/Icons";

// ─── Campaign helpers ─────────────────────────────────────────────────────────

function CampaignTypeBadge({ type }: { type: Campaign["type"] }) {
  const map: Record<Campaign["type"], string> = {
    promotion: "badge bg-purple-100 text-purple-800",
    announcement: "badge bg-blue-100 text-blue-800",
    reminder: "badge bg-yellow-100 text-yellow-800",
  };
  return (
    <span className={map[type]}>
      {type.charAt(0).toUpperCase() + type.slice(1)}
    </span>
  );
}

function CampaignStatusBadge({ status }: { status: Campaign["status"] }) {
  const map: Record<Campaign["status"], string> = {
    sent: "badge-success",
    scheduled: "badge-info",
    draft: "badge bg-gray-100 text-gray-600",
  };
  return (
    <span className={`badge ${map[status]}`}>
      {status.charAt(0).toUpperCase() + status.slice(1)}
    </span>
  );
}

// ─── Derived conversation list ────────────────────────────────────────────────

type Conversation = {
  id: string;
  otherPerson: string;
  lastMessage: string;
  lastTimestamp: string;
  hasUnread: boolean;
};

function buildConversations(): Conversation[] {
  const me = "Carlos Mendes";
  const map = new Map<string, Conversation>();

  directMessages.forEach((dm) => {
    const other = dm.from === me ? dm.to : dm.from;
    const existing = map.get(other);
    if (!existing || dm.timestamp > existing.lastTimestamp) {
      map.set(other, {
        id: other,
        otherPerson: other,
        lastMessage: dm.message,
        lastTimestamp: dm.timestamp,
        hasUnread: !dm.read && dm.to === me,
      });
    }
  });

  return Array.from(map.values()).sort((a, b) =>
    b.lastTimestamp.localeCompare(a.lastTimestamp)
  );
}

const conversations = buildConversations();

// ─── Main component ───────────────────────────────────────────────────────────

export default function CommunicationsPage() {
  const [activeTab, setActiveTab] = useState<"campaigns" | "messages">("campaigns");
  const [selectedConversation, setSelectedConversation] = useState<string | null>(null);
  const [messageInput, setMessageInput] = useState("");

  const me = "Carlos Mendes";
  const selectedMessages = selectedConversation
    ? directMessages.filter(
        (dm) =>
          (dm.from === me && dm.to === selectedConversation) ||
          (dm.to === me && dm.from === selectedConversation)
      )
    : [];

  return (
    <div className="font-poppins space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="section-title">
          <span className="gradient-text">Communications</span>
        </h1>
        <p className="text-gray-500 mt-1 text-sm">Manage campaigns and direct messages with clients.</p>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 bg-gray-100 p-1 rounded-xl w-fit">
        <button
          onClick={() => setActiveTab("campaigns")}
          className={`px-5 py-2 text-sm font-semibold rounded-lg transition-all duration-200 ${
            activeTab === "campaigns"
              ? "bg-white text-primary-700 shadow-sm"
              : "text-gray-500 hover:text-gray-700"
          }`}
        >
          Campaigns
        </button>
        <button
          onClick={() => setActiveTab("messages")}
          className={`px-5 py-2 text-sm font-semibold rounded-lg transition-all duration-200 ${
            activeTab === "messages"
              ? "bg-white text-primary-700 shadow-sm"
              : "text-gray-500 hover:text-gray-700"
          }`}
        >
          Direct Messages
        </button>
      </div>

      {/* ── Campaigns Tab ──────────────────────────────────────────────────── */}
      {activeTab === "campaigns" && (
        <div className="space-y-4">
          <div className="flex justify-end">
            <button className="btn-primary text-sm px-4 py-2.5 flex items-center gap-2">
              <PlusIcon className="w-4 h-4" />
              Create Campaign
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
            {campaigns.map((c) => (
              <div key={c.id} className="card space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="text-sm font-bold text-primary-900 leading-snug">{c.title}</h3>
                  <CampaignTypeBadge type={c.type} />
                </div>

                <p className="text-xs text-gray-500 leading-relaxed line-clamp-2">{c.message}</p>

                <div className="grid grid-cols-2 gap-x-3 gap-y-1.5 text-xs text-gray-500">
                  <div>
                    <span className="font-medium text-gray-400 uppercase tracking-wide text-[10px]">Sent</span>
                    <p className="font-medium text-gray-700">{c.sentDate === "-" ? "—" : c.sentDate}</p>
                  </div>
                  <div>
                    <span className="font-medium text-gray-400 uppercase tracking-wide text-[10px]">Recipients</span>
                    <p className="font-medium text-gray-700">{c.recipients}</p>
                  </div>
                </div>

                {/* Open rate bar */}
                {c.status === "sent" && (
                  <div>
                    <div className="flex justify-between text-xs text-gray-500 mb-1">
                      <span>Open Rate</span>
                      <span className="font-semibold text-primary-700">{c.openRate}%</span>
                    </div>
                    <div className="w-full bg-gray-100 rounded-full h-1.5">
                      <div
                        className="bg-gradient-primary h-1.5 rounded-full"
                        style={{ width: `${c.openRate}%` }}
                      />
                    </div>
                  </div>
                )}

                <div className="flex justify-between items-center pt-1">
                  <CampaignStatusBadge status={c.status} />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ── Direct Messages Tab ────────────────────────────────────────────── */}
      {activeTab === "messages" && (
        <div className="card p-0 overflow-hidden">
          <div className="flex h-[520px]">
            {/* Conversation list */}
            <div
              className={`w-full md:w-72 lg:w-80 border-r border-gray-100 flex flex-col flex-shrink-0 ${
                selectedConversation ? "hidden md:flex" : "flex"
              }`}
            >
              <div className="px-4 py-3 border-b border-gray-100">
                <h3 className="text-sm font-bold text-primary-900">Conversations</h3>
              </div>
              <div className="flex-1 overflow-y-auto">
                {conversations.map((conv) => (
                  <button
                    key={conv.id}
                    onClick={() => setSelectedConversation(conv.otherPerson)}
                    className={`w-full text-left px-4 py-3 flex items-start gap-3 hover:bg-gray-50 transition-colors border-b border-gray-50 ${
                      selectedConversation === conv.otherPerson ? "bg-primary-50" : ""
                    }`}
                  >
                    <div className="w-9 h-9 rounded-full bg-gradient-primary flex items-center justify-center flex-shrink-0 text-white text-xs font-bold">
                      {conv.otherPerson.charAt(0)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-1">
                        <p className="text-sm font-semibold text-primary-900 truncate">{conv.otherPerson}</p>
                        {conv.hasUnread && (
                          <span className="w-2 h-2 rounded-full bg-primary-500 flex-shrink-0" />
                        )}
                      </div>
                      <p className="text-xs text-gray-400 truncate mt-0.5">{conv.lastMessage}</p>
                      <p className="text-[10px] text-gray-300 mt-0.5">{conv.lastTimestamp}</p>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Message thread */}
            <div
              className={`flex-1 flex flex-col min-w-0 ${
                selectedConversation ? "flex" : "hidden md:flex"
              }`}
            >
              {selectedConversation ? (
                <>
                  {/* Thread header */}
                  <div className="px-4 py-3 border-b border-gray-100 flex items-center gap-3">
                    <button
                      className="md:hidden text-gray-500 hover:text-gray-700 mr-1"
                      onClick={() => setSelectedConversation(null)}
                    >
                      ←
                    </button>
                    <div className="w-8 h-8 rounded-full bg-gradient-primary flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
                      {selectedConversation.charAt(0)}
                    </div>
                    <h3 className="text-sm font-bold text-primary-900">{selectedConversation}</h3>
                  </div>

                  {/* Messages */}
                  <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3">
                    {selectedMessages.map((msg) => {
                      const isMe = msg.from === me;
                      return (
                        <div
                          key={msg.id}
                          className={`flex ${isMe ? "justify-end" : "justify-start"}`}
                        >
                          <div
                            className={`max-w-[75%] px-4 py-2.5 rounded-2xl text-sm leading-relaxed ${
                              isMe
                                ? "bg-gradient-primary text-white rounded-br-sm"
                                : "bg-gray-100 text-gray-800 rounded-bl-sm"
                            }`}
                          >
                            <p>{msg.message}</p>
                            <p
                              className={`text-[10px] mt-1 ${
                                isMe ? "text-white/60 text-right" : "text-gray-400"
                              }`}
                            >
                              {msg.timestamp}
                            </p>
                          </div>
                        </div>
                      );
                    })}
                    {selectedMessages.length === 0 && (
                      <p className="text-center text-xs text-gray-400 py-8">No messages yet.</p>
                    )}
                  </div>

                  {/* Input */}
                  <div className="px-4 py-3 border-t border-gray-100 flex gap-2">
                    <input
                      type="text"
                      value={messageInput}
                      onChange={(e) => setMessageInput(e.target.value)}
                      placeholder={`Message ${selectedConversation}…`}
                      className="input-field flex-1 py-2 text-sm"
                      onKeyDown={(e) => {
                        if (e.key === "Enter") setMessageInput("");
                      }}
                    />
                    <button
                      onClick={() => setMessageInput("")}
                      className="btn-primary px-3 py-2 rounded-lg flex items-center justify-center"
                    >
                      <SendIcon className="w-4 h-4" />
                    </button>
                  </div>
                </>
              ) : (
                <div className="flex-1 flex items-center justify-center text-gray-400 text-sm">
                  Select a conversation to start messaging
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
