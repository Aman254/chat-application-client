"use client";

import { useEffect, useRef, useState } from "react";
import {
  MessageCircle,
  MessageSquare,
  UsersRound,
  Settings,
  Search,
  Plus,
  ChevronDown,
  ChevronLeft,
  MoreHorizontal,
  Send,
  Smile,
  CheckCheck,
  PanelRight,
  X,
  Sparkles,
  ArrowUpRight,
  Bell,
  BellOff,
  Clock3,
  Pin,
  LogOut,
} from "lucide-react";

type Contact = {
  id: number;
  name: string;
  initials: string;
  color: string;
  online: boolean;
  lastMessage: string;
  time: string;
  unread: number;
  pinned?: boolean;
};

type Message = {
  id: string;
  text: string;
  sender: "me" | "them";
  time: string;
};

const initialContacts: Contact[] = [
  {
    id: 1,
    name: "Sarah Mitchell",
    initials: "SM",
    color: "bg-avatar-purple",
    online: true,
    lastMessage: "That sounds amazing! ✨",
    time: "Now",
    unread: 2,
    pinned: true,
  },
  {
    id: 2,
    name: "Rahul Sharma",
    initials: "RS",
    color: "bg-avatar-peach",
    online: true,
    lastMessage: "Bro, check this out 😂",
    time: "12m",
    unread: 3,
    pinned: true,
  },
  {
    id: 3,
    name: "Alex Morgan",
    initials: "AM",
    color: "bg-avatar-green",
    online: true,
    lastMessage: "See you tomorrow!",
    time: "24m",
    unread: 0,
  },
  {
    id: 4,
    name: "Nina Patel",
    initials: "NP",
    color: "bg-avatar-pink",
    online: true,
    lastMessage: "Thank you so much!",
    time: "1h",
    unread: 1,
  },
  {
    id: 5,
    name: "Daniel Kim",
    initials: "DK",
    color: "bg-avatar-blue",
    online: false,
    lastMessage: "Sounds like a plan.",
    time: "2h",
    unread: 0,
  },
  {
    id: 6,
    name: "Emily Wilson",
    initials: "EW",
    color: "bg-avatar-yellow",
    online: false,
    lastMessage: "Have a great weekend!",
    time: "3h",
    unread: 0,
  },
  {
    id: 7,
    name: "Arjun Mehta",
    initials: "AM",
    color: "bg-avatar-green",
    online: false,
    lastMessage: "Let's catch up soon.",
    time: "Yesterday",
    unread: 0,
  },
];

const initialMessages: Record<number, Message[]> = {
  1: [
    {
      id: "m1",
      text: "Hey Aman! How's it going? 👋",
      sender: "them",
      time: "10:24 AM",
    },
    {
      id: "m2",
      text: "Hey Sarah! Pretty good. Working on something really exciting today 🚀",
      sender: "me",
      time: "10:25 AM",
    },
    {
      id: "m3",
      text: "I'm building a new messaging platform called Chatlify.",
      sender: "me",
      time: "10:25 AM",
    },
    {
      id: "m4",
      text: "Ooh! Tell me more about it.",
      sender: "them",
      time: "10:26 AM",
    },
    {
      id: "m5",
      text: "Something simple, fun and a little different. Just a nice place to have conversations with people.",
      sender: "me",
      time: "10:27 AM",
    },
    {
      id: "m6",
      text: "That sounds amazing! ✨",
      sender: "them",
      time: "10:28 AM",
    },
  ],
};

const emojis = [
  "😀",
  "😂",
  "🥹",
  "😍",
  "❤️",
  "🔥",
  "✨",
  "🙌",
  "👋",
  "👍",
  "🚀",
  "💜",
  "😎",
  "🤔",
  "🎉",
  "💯",
  "🥳",
  "🫶",
  "😊",
  "😭",
  "👀",
  "🤝",
  "🌻",
  "☕",
];

export default function Home() {
  const [contacts, setContacts] = useState(initialContacts);
  const [activeId, setActiveId] = useState(1);
  const [messages, setMessages] = useState(initialMessages);
  const [search, setSearch] = useState("");
  const [draft, setDraft] = useState("");
  const [filter, setFilter] = useState<"all" | "unread">("all");
  const [showEmoji, setShowEmoji] = useState(false);
  const [showInfo, setShowInfo] = useState(false);
  const [showMobileChat, setShowMobileChat] = useState(false);
  const [showNewChat, setShowNewChat] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [mutedIds, setMutedIds] = useState<number[]>([]);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  const activeContact =
    contacts.find((contact) => contact.id === activeId) ?? contacts[0];

  const activeMessages = messages[activeId] ?? [];

  const totalUnread = contacts.reduce(
    (total, contact) => total + contact.unread,
    0,
  );

  const filteredContacts = contacts
    .filter((contact) => {
      const matchesSearch = contact.name
        .toLowerCase()
        .includes(search.toLowerCase());

      return matchesSearch && (filter === "all" || contact.unread > 0);
    })
    .sort((a, b) => Number(!!b.pinned) - Number(!!a.pinned));

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "end",
    });
  }, [activeId, activeMessages.length]);

  function selectContact(id: number) {
    setActiveId(id);
    setDraft("");
    setShowEmoji(false);
    setShowMobileChat(true);
    setShowNewChat(false);

    setContacts((previous) =>
      previous.map((contact) =>
        contact.id === id ? { ...contact, unread: 0 } : contact,
      ),
    );
  }

  function sendMessage() {
    const text = draft.trim();

    if (!text) return;

    const message: Message = {
      id: crypto.randomUUID(),
      text,
      sender: "me",
      time: new Date().toLocaleTimeString("en-IN", {
        hour: "2-digit",
        minute: "2-digit",
      }),
    };

    setMessages((previous) => ({
      ...previous,
      [activeId]: [...(previous[activeId] ?? []), message],
    }));

    setContacts((previous) => {
      const updated = previous.map((contact) =>
        contact.id === activeId
          ? {
              ...contact,
              lastMessage: text,
              time: "Now",
              unread: 0,
            }
          : contact,
      );

      const selected = updated.find((contact) => contact.id === activeId)!;

      return [
        selected,
        ...updated.filter((contact) => contact.id !== activeId),
      ];
    });

    setDraft("");
    setShowEmoji(false);
    inputRef.current?.focus();
  }

  function toggleMute() {
    setMutedIds((previous) =>
      previous.includes(activeId)
        ? previous.filter((id) => id !== activeId)
        : [...previous, activeId],
    );
  }

  function togglePin() {
    setContacts((previous) =>
      previous.map((contact) =>
        contact.id === activeId
          ? { ...contact, pinned: !contact.pinned }
          : contact,
      ),
    );
  }

  return (
    <main className="flex h-dvh min-h-0 gap-3 overflow-hidden bg-background p-0 md:p-3">
      {/* Desktop navigation rail */}
      <aside className="hidden w-[76px] shrink-0 flex-col items-center rounded-[24px] bg-sidebar px-3 py-5 text-sidebar-foreground md:flex">
        <div className="relative flex size-12 items-center justify-center rounded-2xl bg-primary">
          <MessageCircle size={27} strokeWidth={2.5} />
          <Sparkles size={12} className="absolute right-1.5 top-1.5" />
        </div>

        <div className="mt-10 flex w-full flex-col items-center gap-3">
          <button
            aria-label="Messages"
            onClick={() => {
              setShowSettings(false);
              setShowNewChat(false);
            }}
            className="relative flex size-12 items-center justify-center rounded-2xl bg-primary text-primary-foreground transition-transform hover:scale-105"
          >
            <MessageSquare size={21} />
            {totalUnread > 0 && (
              <span className="absolute -right-1 -top-1 flex min-w-5 items-center justify-center rounded-full border-2 border-sidebar bg-success px-1 text-[10px] font-bold text-primary-foreground">
                {totalUnread}
              </span>
            )}
          </button>

          <button
            aria-label="Contacts"
            onClick={() => setShowNewChat(true)}
            className="flex size-12 items-center justify-center rounded-2xl text-sidebar-icon transition-colors hover:bg-sidebar-muted hover:text-sidebar-foreground"
          >
            <UsersRound size={22} />
          </button>

          <button
            aria-label="Settings"
            onClick={() => setShowSettings(true)}
            className="flex size-12 items-center justify-center rounded-2xl text-sidebar-icon transition-colors hover:bg-sidebar-muted hover:text-sidebar-foreground"
          >
            <Settings size={22} />
          </button>
        </div>

        <div className="mt-auto flex flex-col items-center gap-4">
          <button
            aria-label="Account settings"
            onClick={() => setShowSettings(true)}
            className="flex size-10 items-center justify-center rounded-xl text-sidebar-icon hover:bg-sidebar-muted"
          >
            <LogOut size={20} />
          </button>

          <button
            aria-label="My profile"
            onClick={() => setShowSettings(true)}
            className="relative flex size-11 items-center justify-center rounded-2xl bg-avatar-peach text-sm font-bold text-foreground"
          >
            AM
            <span className="absolute -bottom-0.5 -right-0.5 size-3.5 rounded-full border-[3px] border-sidebar bg-success" />
          </button>
        </div>
      </aside>

      {/* Conversation sidebar */}
      <aside
        className={`${
          showMobileChat ? "hidden md:flex" : "flex"
        } w-full shrink-0 flex-col overflow-hidden bg-card shadow-panel md:w-[310px] md:rounded-[24px] xl:w-[350px]`}
      >
        {/* Branding */}
        <div className="px-6 pb-5 pt-7">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-[32px] font-black leading-none tracking-[-1.8px]">
                chatlify
                <span className="text-primary">.</span>
              </h1>

              <p className="mt-2 text-xs text-muted-foreground">
                A little more connected.
              </p>
            </div>

            <button
              aria-label="New conversation"
              onClick={() => setShowNewChat(true)}
              className="flex size-11 items-center justify-center rounded-2xl bg-primary text-primary-foreground transition-all hover:-translate-y-0.5 hover:bg-primary-hover"
            >
              <Plus size={23} />
            </button>
          </div>

          {/* Search */}
          <div className="mt-7 flex items-center gap-3 rounded-xl border border-transparent bg-secondary px-3.5 py-3 transition-colors focus-within:border-primary/40">
            <Search size={18} className="shrink-0 text-muted-foreground" />

            <input
              aria-label="Search conversations"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Find a conversation..."
              className="w-full min-w-0 bg-transparent text-sm outline-none! placeholder:text-muted-foreground"
            />

            {search && (
              <button aria-label="Clear search" onClick={() => setSearch("")}>
                <X size={15} className="text-muted-foreground" />
              </button>
            )}
          </div>
        </div>

        {/* Online contacts */}
        <div className="px-6 pb-6">
          <div className="mb-4 flex items-center justify-between">
            <span className="text-[10px] font-bold uppercase tracking-[1.6px] text-muted-foreground">
              Active now
            </span>

            <span className="flex items-center gap-1.5 text-xs font-medium text-success">
              <span className="size-1.5 rounded-full bg-success" />
              {contacts.filter((c) => c.online).length} online
            </span>
          </div>

          <div className="flex gap-4 overflow-x-auto pb-1">
            {contacts
              .filter((contact) => contact.online)
              .map((contact) => (
                <button
                  key={contact.id}
                  onClick={() => selectContact(contact.id)}
                  className="group flex shrink-0 flex-col items-center gap-2"
                >
                  <div
                    className={`relative flex size-12 items-center justify-center rounded-[18px] text-sm font-bold text-secondary-foreground transition-transform group-hover:-translate-y-1 ${contact.color}`}
                  >
                    {contact.initials}
                    <span className="absolute -bottom-0.5 -right-0.5 size-3.5 rounded-full border-[3px] border-card bg-success" />
                  </div>

                  <span className="text-[11px] font-medium text-muted-foreground">
                    {contact.name.split(" ")[0]}
                  </span>
                </button>
              ))}
          </div>
        </div>

        {/* Conversation filters */}
        <div className="border-t border-border px-6 pb-3 pt-5">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold tracking-tight">Messages</h2>

            <span className="rounded-lg bg-secondary px-2 py-1 text-[11px] font-semibold text-muted-foreground">
              {contacts.length}
            </span>
          </div>

          <div className="mt-4 flex gap-2">
            <button
              onClick={() => setFilter("all")}
              className={`rounded-lg px-4 py-2 text-xs font-semibold transition-colors ${
                filter === "all"
                  ? "bg-primary-soft text-primary"
                  : "text-muted-foreground hover:bg-secondary"
              }`}
            >
              All messages
            </button>

            <button
              onClick={() => setFilter("unread")}
              className={`flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold transition-colors ${
                filter === "unread"
                  ? "bg-primary-soft text-primary"
                  : "text-muted-foreground hover:bg-secondary"
              }`}
            >
              Unread
              {totalUnread > 0 && (
                <span className="size-1.5 rounded-full bg-primary" />
              )}
            </button>
          </div>
        </div>

        {/* Conversation list */}
        <div className="min-h-0 flex-1 overflow-y-auto px-3 pb-4">
          {filteredContacts.length === 0 && (
            <div className="px-5 py-12 text-center text-sm text-muted-foreground">
              No conversations found.
            </div>
          )}

          {filteredContacts.map((contact) => (
            <button
              key={contact.id}
              onClick={() => selectContact(contact.id)}
              className={`relative mb-1 flex w-full items-center gap-3 rounded-2xl px-3 py-3.5 text-left transition-colors ${
                activeId === contact.id
                  ? "bg-primary-soft"
                  : "hover:bg-secondary"
              }`}
            >
              {activeId === contact.id && (
                <span className="absolute bottom-4 left-0 top-4 w-[3px] rounded-full bg-primary" />
              )}

              <div
                className={`relative flex size-12 shrink-0 items-center justify-center rounded-[17px] text-sm font-bold text-secondary-foreground ${contact.color}`}
              >
                {contact.initials}

                {contact.online && (
                  <span className="absolute -bottom-0.5 -right-0.5 size-3.5 rounded-full border-[3px] border-card bg-success" />
                )}
              </div>

              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-1.5">
                  <span className="truncate text-[13px] font-bold">
                    {contact.name}
                  </span>

                  {contact.pinned && (
                    <Pin size={11} className="shrink-0 text-muted-foreground" />
                  )}
                </div>

                <p className="mt-1 truncate text-xs text-muted-foreground">
                  {contact.lastMessage}
                </p>
              </div>

              <div className="flex shrink-0 flex-col items-end gap-2">
                <span className="text-[10px] text-muted-foreground">
                  {contact.time}
                </span>

                {contact.unread > 0 ? (
                  <span className="flex size-[19px] items-center justify-center rounded-full bg-primary text-[10px] font-bold text-primary-foreground">
                    {contact.unread}
                  </span>
                ) : (
                  <span className="h-[19px]" />
                )}
              </div>
            </button>
          ))}
        </div>

        {/* Account footer */}
        <div className="border-t border-border p-4">
          <button
            onClick={() => setShowSettings(true)}
            className="flex w-full items-center gap-3 rounded-xl p-2 text-left transition-colors hover:bg-secondary"
          >
            <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-avatar-peach text-xs font-bold">
              AM
            </div>

            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-bold">Aman Mishra</p>
              <p className="mt-0.5 text-[11px] text-muted-foreground">
                Available for a chat
              </p>
            </div>

            <ChevronDown size={16} className="text-muted-foreground" />
          </button>
        </div>
      </aside>

      {/* Main conversation */}
      <section
        className={`${
          showMobileChat ? "flex" : "hidden md:flex"
        } min-w-0 flex-1 flex-col overflow-hidden bg-card shadow-panel md:rounded-[24px]`}
      >
        {/* Chat header */}
        <header className="flex shrink-0 items-center justify-between gap-3 border-b border-border px-4 py-4 sm:px-6 md:py-5">
          <div className="flex min-w-0 items-center gap-3">
            <button
              aria-label="Back to conversations"
              onClick={() => setShowMobileChat(false)}
              className="flex size-8 shrink-0 items-center justify-center rounded-lg hover:bg-secondary md:hidden"
            >
              <ChevronLeft size={23} />
            </button>

            <div
              className={`relative flex size-12 shrink-0 items-center justify-center rounded-[17px] text-sm font-bold text-secondary-foreground ${activeContact.color}`}
            >
              {activeContact.initials}

              {activeContact.online && (
                <span className="absolute -bottom-0.5 -right-0.5 size-3.5 rounded-full border-[3px] border-card bg-success" />
              )}
            </div>

            <div className="min-w-0">
              <h2 className="truncate text-base font-bold">
                {activeContact.name}
              </h2>

              <div className="mt-1 flex items-center gap-1.5 text-xs text-muted-foreground">
                <span
                  className={`size-1.5 rounded-full ${
                    activeContact.online ? "bg-success" : "bg-muted-foreground"
                  }`}
                />

                {activeContact.online ? "Online now" : "Currently offline"}
              </div>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <button
              aria-label="Conversation information"
              onClick={() => setShowInfo(!showInfo)}
              className={`hidden size-10 items-center justify-center rounded-xl transition-colors sm:flex ${
                showInfo
                  ? "bg-primary-soft text-primary"
                  : "bg-secondary text-muted-foreground hover:text-primary"
              }`}
            >
              <PanelRight size={19} />
            </button>

            <button
              aria-label="More conversation options"
              onClick={() => setShowInfo(!showInfo)}
              className="flex size-10 items-center justify-center rounded-xl bg-secondary text-muted-foreground transition-colors hover:text-primary"
            >
              <MoreHorizontal size={22} />
            </button>
          </div>
        </header>

        {/* Chat area */}
        <div className="flex min-h-0 flex-1">
          <div className="flex min-w-0 flex-1 flex-col">
            <div className="chat-pattern min-h-0 flex-1 overflow-y-auto px-4 py-6 sm:px-7 lg:px-10">
              {/* Conversation introduction */}
              <div className="mx-auto mb-8 flex max-w-sm flex-col items-center text-center">
                <div
                  className={`flex size-[72px] items-center justify-center rounded-[26px] text-xl font-bold text-secondary-foreground ${activeContact.color}`}
                >
                  {activeContact.initials}
                </div>

                <h3 className="mt-4 text-lg font-bold">{activeContact.name}</h3>

                <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                  Every great conversation starts with a hello.
                  <br />
                  Make this one count! 👋
                </p>
              </div>

              <div className="mb-8 flex items-center gap-4">
                <div className="h-px flex-1 bg-border" />

                <span className="rounded-full border border-border bg-card px-4 py-1.5 text-[11px] font-medium text-muted-foreground">
                  Today
                </span>

                <div className="h-px flex-1 bg-border" />
              </div>

              {/* Messages */}
              <div className="mx-auto flex max-w-4xl flex-col gap-5">
                {activeMessages.length === 0 && (
                  <div className="flex flex-col items-center py-12 text-center">
                    <div className="flex size-16 items-center justify-center rounded-3xl bg-primary-soft text-primary">
                      <MessageCircle size={30} />
                    </div>

                    <p className="mt-4 font-semibold">
                      It&apos;s a little quiet here.
                    </p>

                    <p className="mt-2 text-sm text-muted-foreground">
                      Send a message to get things started.
                    </p>

                    <button
                      onClick={() => {
                        setDraft("Hey! 👋");
                        inputRef.current?.focus();
                      }}
                      className="mt-5 rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground hover:bg-primary-hover"
                    >
                      Say hello 👋
                    </button>
                  </div>
                )}

                {activeMessages.map((message, index) => {
                  const isMe = message.sender === "me";

                  const isGrouped =
                    index > 0 &&
                    activeMessages[index - 1].sender === message.sender;

                  return (
                    <div
                      key={message.id}
                      className={`message-enter flex items-end gap-2.5 ${
                        isMe ? "justify-end" : "justify-start"
                      } ${isGrouped ? "-mt-3" : ""}`}
                    >
                      {!isMe && (
                        <div
                          className={`flex size-8 shrink-0 items-center justify-center rounded-xl text-[10px] font-bold text-secondary-foreground ${activeContact.color} ${
                            isGrouped ? "invisible" : ""
                          }`}
                        >
                          {activeContact.initials}
                        </div>
                      )}

                      <div
                        className={`flex max-w-[83%] flex-col sm:max-w-[72%] ${
                          isMe ? "items-end" : "items-start"
                        }`}
                      >
                        <div
                          className={`whitespace-pre-wrap break-words px-4 py-3 text-[14px] leading-relaxed ${
                            isMe
                              ? "rounded-[20px] rounded-br-md bg-primary text-primary-foreground"
                              : "rounded-[20px] rounded-bl-md border border-border bg-card text-card-foreground"
                          }`}
                        >
                          {message.text}
                        </div>

                        <div className="mt-1.5 flex items-center gap-1.5 px-1 text-[10px] text-muted-foreground">
                          {message.time}

                          {isMe && (
                            <CheckCheck size={14} className="text-primary" />
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}

                <div ref={messagesEndRef} />
              </div>
            </div>

            {/* Message composer */}
            <div className="shrink-0 border-t border-border bg-card px-4 pb-4 pt-4 sm:px-6">
              <div className="relative mx-auto max-w-4xl">
                {showEmoji && (
                  <div className="absolute bottom-full left-0 z-20 mb-3 w-[270px] rounded-2xl border border-border bg-card p-4 shadow-xl">
                    <div className="mb-3 flex items-center justify-between">
                      <span className="text-sm font-bold">
                        Add a little emotion
                      </span>

                      <button
                        aria-label="Close emoji picker"
                        onClick={() => setShowEmoji(false)}
                      >
                        <X size={16} className="text-muted-foreground" />
                      </button>
                    </div>

                    <div className="grid grid-cols-6 gap-1">
                      {emojis.map((emoji) => (
                        <button
                          key={emoji}
                          onClick={() => {
                            setDraft((previous) => previous + emoji);
                            inputRef.current?.focus();
                          }}
                          className="flex size-9 items-center justify-center rounded-lg text-xl transition-colors hover:bg-primary-soft"
                        >
                          {emoji}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                <form
                  onSubmit={(event) => {
                    event.preventDefault();
                    sendMessage();
                  }}
                  className="flex items-end gap-2 rounded-[20px] border border-border bg-secondary p-2 transition-colors focus-within:border-primary/40"
                >
                  <button
                    type="button"
                    aria-label="Choose emoji"
                    onClick={() => setShowEmoji(!showEmoji)}
                    className={`flex size-11 shrink-0 items-center justify-center rounded-xl transition-colors ${
                      showEmoji
                        ? "bg-primary-soft text-primary"
                        : "text-muted-foreground hover:text-primary"
                    }`}
                  >
                    <Smile size={23} />
                  </button>

                  <textarea
                    ref={inputRef}
                    aria-label="Message"
                    rows={1}
                    value={draft}
                    onChange={(event) => setDraft(event.target.value)}
                    onKeyDown={(event) => {
                      if (
                        event.key === "Enter" &&
                        !event.shiftKey &&
                        !event.nativeEvent.isComposing
                      ) {
                        event.preventDefault();
                        sendMessage();
                      }
                    }}
                    placeholder="Write something nice..."
                    className="max-h-32 min-h-11 min-w-0 flex-1 resize-none bg-transparent py-3 text-sm leading-5 outline-none! placeholder:text-muted-foreground"
                  />

                  <button
                    type="submit"
                    disabled={!draft.trim()}
                    className="flex h-11 shrink-0 items-center justify-center gap-2 rounded-xl bg-primary px-4 text-sm font-semibold text-primary-foreground transition-all hover:bg-primary-hover active:scale-95 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    <span className="hidden sm:inline">Send</span>
                    <Send size={17} />
                  </button>
                </form>

                <div className="mt-3 hidden items-center justify-between px-1 text-[10px] text-muted-foreground sm:flex">
                  <span>
                    Press Enter to send · Shift + Enter for a new line
                  </span>

                  <span className="flex items-center gap-1">
                    Made for conversations
                    <span className="text-primary">♥</span>
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Contact information panel */}
          {showInfo && (
            <aside className="absolute inset-y-0 right-0 z-30 flex w-[290px] shrink-0 flex-col overflow-y-auto border-l border-border bg-card p-5 shadow-xl lg:static lg:w-[260px] lg:shadow-none xl:w-[290px]">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold">Conversation info</h3>

                <button
                  aria-label="Close information"
                  onClick={() => setShowInfo(false)}
                  className="rounded-lg p-2 text-muted-foreground hover:bg-secondary"
                >
                  <X size={18} />
                </button>
              </div>

              <div className="flex flex-col items-center py-8">
                <div
                  className={`flex size-24 items-center justify-center rounded-[32px] text-2xl font-bold text-secondary-foreground ${activeContact.color}`}
                >
                  {activeContact.initials}
                </div>

                <h3 className="mt-5 text-lg font-bold">{activeContact.name}</h3>

                <p className="mt-1 text-xs text-muted-foreground">
                  {activeContact.online
                    ? "Currently online"
                    : "Currently offline"}
                </p>
              </div>

              <div className="rounded-2xl bg-primary-soft p-4">
                <Sparkles size={20} className="text-primary" />

                <p className="mt-3 text-sm font-bold text-primary">
                  Good vibes only.
                </p>

                <p className="mt-1 text-xs leading-relaxed text-secondary-foreground">
                  A little kindness goes a long way. Keep the conversation
                  going.
                </p>
              </div>

              <div className="mt-7">
                <h4 className="mb-3 text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
                  Preferences
                </h4>

                <button
                  onClick={toggleMute}
                  className="flex w-full items-center gap-3 rounded-xl px-3 py-3.5 text-left text-sm hover:bg-secondary"
                >
                  {mutedIds.includes(activeId) ? (
                    <BellOff size={18} />
                  ) : (
                    <Bell size={18} />
                  )}

                  {mutedIds.includes(activeId)
                    ? "Unmute conversation"
                    : "Mute conversation"}
                </button>

                <button
                  onClick={togglePin}
                  className="flex w-full items-center gap-3 rounded-xl px-3 py-3.5 text-left text-sm hover:bg-secondary"
                >
                  <Pin size={18} />
                  {activeContact.pinned
                    ? "Unpin conversation"
                    : "Pin conversation"}
                </button>
              </div>

              <div className="mt-auto pt-8">
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <Clock3 size={15} />
                  Your conversation space
                </div>
              </div>
            </aside>
          )}
        </div>
      </section>

      {/* New conversation modal */}
      {showNewChat && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-sidebar/30 p-4 backdrop-blur-sm"
          onClick={() => setShowNewChat(false)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label="New conversation"
            onClick={(event) => event.stopPropagation()}
            className="w-full max-w-md rounded-[28px] bg-card p-6 shadow-2xl"
          >
            <div className="flex items-start justify-between">
              <div>
                <div className="mb-4 flex size-12 items-center justify-center rounded-2xl bg-primary-soft text-primary">
                  <MessageSquare size={23} />
                </div>

                <h2 className="text-2xl font-bold tracking-tight">
                  Start something.
                </h2>

                <p className="mt-2 text-sm text-muted-foreground">
                  Pick someone to have a conversation with.
                </p>
              </div>

              <button
                aria-label="Close new conversation"
                onClick={() => setShowNewChat(false)}
                className="rounded-xl bg-secondary p-2.5"
              >
                <X size={18} />
              </button>
            </div>

            <div className="mt-6 max-h-[45vh] overflow-y-auto">
              {contacts.map((contact) => (
                <button
                  key={contact.id}
                  onClick={() => selectContact(contact.id)}
                  className="flex w-full items-center gap-3 rounded-xl p-3 text-left hover:bg-secondary"
                >
                  <div
                    className={`flex size-11 items-center justify-center rounded-2xl text-xs font-bold ${contact.color}`}
                  >
                    {contact.initials}
                  </div>

                  <div className="flex-1">
                    <p className="text-sm font-bold">{contact.name}</p>
                    <p className="mt-1 text-xs text-muted-foreground">
                      {contact.online ? "Online" : "Offline"}
                    </p>
                  </div>

                  <ArrowUpRight size={17} className="text-muted-foreground" />
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Account settings modal */}
      {showSettings && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-sidebar/30 p-4 backdrop-blur-sm"
          onClick={() => setShowSettings(false)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label="My profile"
            onClick={(event) => event.stopPropagation()}
            className="w-full max-w-sm rounded-[28px] bg-card p-6 shadow-2xl"
          >
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold">Your profile</h2>

              <button
                aria-label="Close settings"
                onClick={() => setShowSettings(false)}
                className="rounded-xl bg-secondary p-2"
              >
                <X size={18} />
              </button>
            </div>

            <div className="flex flex-col items-center py-8">
              <div className="flex size-24 items-center justify-center rounded-[32px] bg-avatar-peach text-2xl font-bold">
                AM
              </div>

              <h3 className="mt-4 text-xl font-bold">Aman Mishra</h3>

              <span className="mt-3 flex items-center gap-2 rounded-full bg-secondary px-3 py-1.5 text-xs font-medium">
                <span className="size-2 rounded-full bg-success" />
                Available
              </span>
            </div>

            <div className="rounded-2xl bg-primary-soft p-4 text-center">
              <p className="text-sm font-bold text-primary">
                Welcome to Chatlify 💜
              </p>

              <p className="mt-2 text-xs leading-relaxed text-secondary-foreground">
                Your little corner of the internet to connect, share and have
                meaningful conversations.
              </p>
            </div>

            <button
              onClick={() => setShowSettings(false)}
              className="mt-5 w-full rounded-xl bg-primary py-3 text-sm font-semibold text-primary-foreground hover:bg-primary-hover"
            >
              Back to chatting
            </button>
          </div>
        </div>
      )}
    </main>
  );
}
