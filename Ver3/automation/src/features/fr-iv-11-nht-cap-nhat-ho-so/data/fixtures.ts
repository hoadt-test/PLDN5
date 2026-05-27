/**
 * Static data + test data helpers for FR-IV-11.
 *
 * Environment baseline (per memory `automation_project.md`):
 * - canbo_bn sở hữu TVV-BKH-0001 "Smoke V2 TVV" (UUID `268fa2bc-a8b2-4e91-9d41-01002c3924c6`).
 * - Tất cả edit goes qua SCR-IV-02 form (app chưa có chuyên trang NHT self-service).
 */

import { ts } from '../../../shared/utils/data-generator';

export const OWNED_TVV_UUID = '268fa2bc-a8b2-4e91-9d41-01002c3924c6';

export function uniqEmail(tag: string): string {
  return `auto_${tag}_${ts()}@test.vn`;
}

export function uniqAddress(tag: string): string {
  return `Số ${(ts() % 999) + 1}, ${tag}, Hà Nội (${ts()})`;
}

export function randomVnMobile(len: 10 | 11 = 10): string {
  const prefix = '09';
  const body = Array.from({ length: len - 2 }, () => Math.floor(Math.random() * 10)).join('');
  return prefix + body;
}

export function repeatChar(c: string, n: number): string {
  return new Array(n).fill(c).join('');
}
