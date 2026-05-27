import { Page, Route } from '@playwright/test';

/**
 * Mock API outbound Cổng PLQG cho FR-IV-08.
 *
 * Vì automation chạy trên UI ứng dụng (không có quyền inject backend mock vào Cổng PLQG thật),
 * chúng ta mock ở tầng frontend → backend proxy. BE thực tế gọi API nội bộ để trigger outbound.
 *
 * Các pattern endpoint đoán theo convention của hệ thống:
 *   POST   /api/v1/tu-van-vien/{id}/cong-khai              (single publish)
 *   DELETE /api/v1/tu-van-vien/{id}/cong-khai              (single unpublish)
 *   POST   /api/v1/tu-van-vien/cong-khai-batch             (batch publish)
 *   POST   /api/v1/tu-van-vien/huy-cong-khai-batch         (batch unpublish)
 *
 * Nếu app dùng endpoint khác → test sẽ tự log actual URL trong `_recon` để adjust.
 */

export interface MockCallLog {
  url: string;
  method: string;
  status: number;
  postData: string | null;
  timestamp: number;
}

export type MockScenario =
  | 'success'
  | 'server-500'
  | 'unauthorized-401'
  | 'bad-request-400'
  | 'timeout'
  | 'not-found-404'
  | { sequence: Array<200 | 201 | 400 | 401 | 500 | 'timeout'> };

const CONG_KHAI_PATTERN = /\/(api|rest)\/[^/]+\/(tu-van-vien|tvv|chuyen-gia-tvv)\/(?:[^/]+\/)?(cong-khai|publish|huy-cong-khai|unpublish)/i;

export class CongKhaiApiMock {
  private calls: MockCallLog[] = [];
  private sequenceIndex = 0;

  constructor(private readonly page: Page, private scenario: MockScenario) {}

  /** Bật mock — phải gọi trước khi user action. */
  async install(): Promise<void> {
    await this.page.route(
      (url) => CONG_KHAI_PATTERN.test(url.toString()),
      async (route: Route) => {
        const req = route.request();
        const status = this.resolveStatus();
        const log: MockCallLog = {
          url: req.url(),
          method: req.method(),
          status,
          postData: req.postData(),
          timestamp: Date.now(),
        };
        this.calls.push(log);

        if (status === 0) {
          // timeout — abort with timedout
          await route.abort('timedout');
          return;
        }
        const body =
          status >= 200 && status < 300
            ? { success: true, external_ref_id: `CKPLQG-${Date.now()}` }
            : { success: false, error_code: `HTTP_${status}`, message: `Mock error ${status}` };
        await route.fulfill({
          status,
          contentType: 'application/json',
          body: JSON.stringify(body),
        });
      }
    );
  }

  async uninstall(): Promise<void> {
    await this.page.unroute((url) => CONG_KHAI_PATTERN.test(url.toString())).catch(() => {});
  }

  getCalls(): MockCallLog[] {
    return [...this.calls];
  }

  callCount(): number {
    return this.calls.length;
  }

  lastCall(): MockCallLog | undefined {
    return this.calls[this.calls.length - 1];
  }

  /** Dùng cho test contract (M6_10 — payload không chứa PII). */
  lastPayload<T = unknown>(): T | null {
    const raw = this.lastCall()?.postData;
    if (!raw) return null;
    try {
      return JSON.parse(raw) as T;
    } catch {
      return null;
    }
  }

  private resolveStatus(): number {
    const s = this.scenario;
    if (typeof s === 'string') {
      switch (s) {
        case 'success':
          return 201;
        case 'server-500':
          return 500;
        case 'unauthorized-401':
          return 401;
        case 'bad-request-400':
          return 400;
        case 'not-found-404':
          return 404;
        case 'timeout':
          return 0;
      }
    }
    const next = s.sequence[Math.min(this.sequenceIndex, s.sequence.length - 1)];
    this.sequenceIndex++;
    if (next === 'timeout') return 0;
    return next;
  }
}
