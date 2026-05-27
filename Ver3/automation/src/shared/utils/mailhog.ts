const MAILHOG_API = process.env.MAILHOG_URL || 'http://103.172.236.130:8025';

export interface MailHogMessage {
  ID: string;
  To: Array<{ Mailbox: string; Domain: string }>;
  Content: { Body: string; Headers: Record<string, string[]> };
}

export async function clearMailbox(): Promise<void> {
  try {
    await fetch(`${MAILHOG_API}/api/v1/messages`, { method: 'DELETE' });
  } catch {
    // ignore — MailHog may be down temporarily
  }
}

export async function fetchMessages(): Promise<MailHogMessage[]> {
  const res = await fetch(`${MAILHOG_API}/api/v2/messages?limit=50`);
  if (!res.ok) return [];
  const data: any = await res.json();
  return data.items || [];
}

export async function findLatestOtpForEmail(email: string, timeoutMs = 30_000, pollMs = 1000): Promise<string> {
  const deadline = Date.now() + timeoutMs;
  while (Date.now() < deadline) {
    const items = await fetchMessages();
    for (const item of items) {
      const to = (item.To || []).map((t) => `${t.Mailbox}@${t.Domain}`).join(',').toLowerCase();
      if (!to.includes(email.toLowerCase())) continue;
      const body = item.Content?.Body || '';
      const match = body.match(/\b(\d{6})\b/) || body.match(/\b(\d{4,8})\b/);
      if (match) return match[1];
    }
    await new Promise((r) => setTimeout(r, pollMs));
  }
  throw new Error(`Không tìm thấy OTP cho email ${email} sau ${timeoutMs}ms`);
}

export async function countMessagesTo(email: string): Promise<number> {
  const items = await fetchMessages();
  return items.filter((item) => {
    const to = (item.To || []).map((t) => `${t.Mailbox}@${t.Domain}`).join(',').toLowerCase();
    return to.includes(email.toLowerCase());
  }).length;
}
