'use client';

import {
  CheckCircle2,
  Mail,
  MailOpen,
  Reply,
  Trash2,
} from 'lucide-react';
import { useState } from 'react';
import { cn, formatDateTime } from '@/lib/utils';
import type { ContactMessage } from '@/types/database';

interface MessagesManagerProps {
  messages: ContactMessage[];
  onMessagesChange: (messages: ContactMessage[]) => void;
}

export function MessagesManager({
  messages,
  onMessagesChange,
}: MessagesManagerProps) {
  const [selectedId, setSelectedId] = useState<string | null>(
    messages[0]?.id ?? null
  );
  const [busyId, setBusyId] = useState<string | null>(null);
  const [filter, setFilter] = useState<'all' | 'unread'>('all');

  const filtered =
    filter === 'unread' ? messages.filter((m) => !m.is_read) : messages;
  const selectedMessage =
    messages.find((m) => m.id === selectedId) ?? filtered[0] ?? null;

  const toggleRead = async (msg: ContactMessage) => {
    setBusyId(msg.id);
    try {
      const res = await fetch(`/api/admin/messages/${msg.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ is_read: !msg.is_read }),
      });
      if (res.ok) {
        const { message } = await res.json();
        onMessagesChange(
          messages.map((m) => (m.id === msg.id ? message : m))
        );
      }
    } finally {
      setBusyId(null);
    }
  };

  const deleteMessage = async (id: string) => {
    if (!confirm('Delete this message permanently?')) return;
    setBusyId(id);
    try {
      const res = await fetch(`/api/admin/messages/${id}`, {
        method: 'DELETE',
      });
      if (res.ok) {
        const remaining = messages.filter((m) => m.id !== id);
        onMessagesChange(remaining);
        if (selectedId === id) {
          setSelectedId(remaining[0]?.id ?? null);
        }
      }
    } finally {
      setBusyId(null);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="font-display text-2xl font-bold text-white">
            Contact Messages
          </h2>
          <p className="text-sm text-zinc-400">
            Review inquiries, mark read/unread, and reply directly via email.
          </p>
        </div>

        <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.02] p-1">
          <button
            type="button"
            onClick={() => setFilter('all')}
            className={cn(
              'rounded-lg px-3.5 py-1.5 text-xs font-medium transition',
              filter === 'all'
                ? 'bg-purple-500/25 text-purple-200'
                : 'text-zinc-400 hover:text-white'
            )}
          >
            All ({messages.length})
          </button>
          <button
            type="button"
            onClick={() => setFilter('unread')}
            className={cn(
              'rounded-lg px-3.5 py-1.5 text-xs font-medium transition',
              filter === 'unread'
                ? 'bg-purple-500/25 text-purple-200'
                : 'text-zinc-400 hover:text-white'
            )}
          >
            Unread ({messages.filter((m) => !m.is_read).length})
          </button>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="glass-card rounded-2xl p-12 text-center">
          <Mail className="mx-auto h-10 w-10 text-purple-400/50" />
          <p className="mt-4 font-display text-lg font-semibold text-white">
            No messages here
          </p>
          <p className="mt-1 text-sm text-zinc-400">
            {filter === 'unread'
              ? 'All messages have been marked as read.'
              : 'New contact form submissions will appear here.'}
          </p>
        </div>
      ) : (
        <div className="grid gap-6 lg:grid-cols-12">
          {/* Message List */}
          <div className="space-y-2.5 lg:col-span-5">
            {filtered.map((msg) => {
              const active = selectedMessage?.id === msg.id;
              return (
                <button
                  key={msg.id}
                  type="button"
                  onClick={() => setSelectedId(msg.id)}
                  className={cn(
                    'w-full rounded-xl border p-4 text-left transition',
                    active
                      ? 'border-purple-400/45 bg-purple-500/10'
                      : 'border-white/[0.08] bg-white/[0.02] hover:border-white/20'
                  )}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-2">
                      {!msg.is_read && (
                        <span className="h-2 w-2 rounded-full bg-purple-400" />
                      )}
                      <span className="font-semibold text-white">
                        {msg.name}
                      </span>
                    </div>
                    <span className="font-mono text-[11px] text-zinc-500">
                      {formatDateTime(msg.created_at)}
                    </span>
                  </div>
                  <p className="mt-1 truncate text-xs text-purple-300">
                    {msg.email}
                  </p>
                  <p className="mt-2 truncate text-sm font-medium text-zinc-200">
                    {msg.subject}
                  </p>
                  <p className="mt-1 line-clamp-2 text-xs text-zinc-400">
                    {msg.message}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Message Detail */}
          <div className="lg:col-span-7">
            {selectedMessage && (
              <div className="glass-card rounded-2xl p-6 sm:p-8">
                <div className="flex flex-wrap items-start justify-between gap-4 border-b border-white/[0.08] pb-5">
                  <div>
                    <div className="flex items-center gap-2.5">
                      <h3 className="font-display text-xl font-bold text-white">
                        {selectedMessage.subject}
                      </h3>
                      <span
                        className={cn(
                          'rounded-full px-2.5 py-0.5 text-[11px] font-medium',
                          selectedMessage.is_read
                            ? 'bg-white/10 text-zinc-300'
                            : 'bg-purple-500/20 text-purple-200'
                        )}
                      >
                        {selectedMessage.is_read ? 'Read' : 'Unread'}
                      </span>
                    </div>
                    <p className="mt-2 text-sm text-zinc-300">
                      From{' '}
                      <span className="font-semibold text-white">
                        {selectedMessage.name}
                      </span>{' '}
                      &lt;
                      <a
                        href={`mailto:${selectedMessage.email}`}
                        className="text-purple-300 hover:underline"
                      >
                        {selectedMessage.email}
                      </a>
                      &gt;
                    </p>
                    <p className="mt-1 font-mono text-xs text-zinc-500">
                      Received {formatDateTime(selectedMessage.created_at)}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <a
                      href={`mailto:${selectedMessage.email}?subject=${encodeURIComponent(
                        `Re: ${selectedMessage.subject}`
                      )}`}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-purple-600 to-violet-500 px-3.5 py-2 text-xs font-semibold text-white transition hover:brightness-110"
                    >
                      <Reply className="h-3.5 w-3.5" />
                      <span>Reply via Email</span>
                    </a>

                    <button
                      type="button"
                      disabled={busyId === selectedMessage.id}
                      onClick={() => toggleRead(selectedMessage)}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/[0.04] px-3.5 py-2 text-xs font-medium text-zinc-200 transition hover:border-purple-400/40"
                    >
                      {selectedMessage.is_read ? (
                        <>
                          <Mail className="h-3.5 w-3.5" />
                          <span>Mark Unread</span>
                        </>
                      ) : (
                        <>
                          <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
                          <span>Mark Read</span>
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      disabled={busyId === selectedMessage.id}
                      onClick={() => deleteMessage(selectedMessage.id)}
                      aria-label="Delete message"
                      className="inline-flex items-center gap-1.5 rounded-lg border border-rose-500/30 bg-rose-500/10 px-3 py-2 text-xs font-medium text-rose-300 transition hover:bg-rose-500/20"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                      <span>Delete</span>
                    </button>
                  </div>
                </div>

                <div className="mt-6 whitespace-pre-wrap text-sm leading-relaxed text-zinc-200 sm:text-base">
                  {selectedMessage.message}
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
