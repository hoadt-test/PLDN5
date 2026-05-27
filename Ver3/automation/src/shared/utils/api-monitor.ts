import { Page, Response } from '@playwright/test';

export interface ApiError {
  url: string;
  method: string;
  status: number;
  body: string;
}

export class ApiMonitor {
  public errors: ApiError[] = [];
  private handler?: (res: Response) => Promise<void>;

  constructor(private page: Page, private matcher: RegExp = /\/api\//) {}

  start(): void {
    this.errors = [];
    this.handler = async (res: Response) => {
      if (!this.matcher.test(res.url())) return;
      const st = res.status();
      if (st < 400) return;
      let body = '';
      try {
        body = (await res.text()).slice(0, 1000);
      } catch {}
      this.errors.push({ url: res.url(), method: res.request().method(), status: st, body });
    };
    this.page.on('response', this.handler);
  }

  stop(): void {
    if (this.handler) this.page.off('response', this.handler);
  }

  get5xx(): ApiError[] {
    return this.errors.filter((e) => e.status >= 500);
  }

  get4xx(): ApiError[] {
    return this.errors.filter((e) => e.status >= 400 && e.status < 500);
  }

  summary(): string {
    return this.errors
      .map((e) => `[${e.status}] ${e.method} ${e.url}\n  ${e.body.slice(0, 200)}`)
      .join('\n');
  }
}
