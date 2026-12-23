import assert from "node:assert/strict";
import { test } from "node:test";
import { getUpcomingJlpt } from "../src/lib/jlpt.ts";

const next = (iso: string) => getUpcomingJlpt(new Date(iso))[0];

test("cocok dengan tanggal JLPT yang sudah berlangsung", () => {
  assert.equal(next("2024-11-01T00:00:00+07:00").iso, "2024-12-01");
  assert.equal(next("2025-03-13T00:00:00+07:00").iso, "2025-07-06");
  assert.equal(next("2026-01-10T00:00:00+07:00").iso, "2026-07-05");
  assert.equal(next("2026-08-01T00:00:00+07:00").iso, "2026-12-06");
});

test("lewat tes Desember langsung lanjut ke Juli tahun depan", () => {
  assert.deepEqual(next("2026-12-23T12:00:00+07:00"), { iso: "2027-07-04", daysLeft: 193 });
});

test("hari tes bernilai 0 dan berganti pukul 00.00 WIB", () => {
  assert.equal(next("2027-07-03T23:59:59+07:00").daysLeft, 1);
  assert.deepEqual(next("2027-07-04T00:00:00+07:00"), { iso: "2027-07-04", daysLeft: 0 });
  assert.deepEqual(next("2027-07-04T23:59:59+07:00"), { iso: "2027-07-04", daysLeft: 0 });
  assert.equal(next("2027-07-05T00:00:00+07:00").iso, "2027-12-05");
});

test("aturan berlaku untuk 100 tahun: selalu Minggu, tanggal 1-7, Juli/Desember", () => {
  const sessions = getUpcomingJlpt(new Date("2026-12-23T00:00:00+07:00"), 200);
  assert.equal(sessions.length, 200);
  sessions.forEach(({ iso }, i) => {
    const date = new Date(`${iso}T00:00:00Z`);
    assert.equal(date.getUTCDay(), 0, iso);
    assert.ok(date.getUTCDate() <= 7, iso);
    assert.equal(date.getUTCMonth() + 1, i % 2 === 0 ? 7 : 12, iso);
  });
});
