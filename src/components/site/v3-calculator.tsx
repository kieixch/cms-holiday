"use client";

import { useMemo, useState } from "react";

import { waButtonHref } from "@/lib/wa";

import type { PricingData } from "./pricing-gallery";

function rupiah(value: string | null | undefined) {
  const digits = (value ?? "").replace(/[^\d]/g, "");
  return digits ? Number(digits) : 0;
}

function formatRupiah(value: number) {
  if (!value) return "Tanya harga";
  return `Rp${value.toLocaleString("id-ID")}`;
}

function paxFromLabel(label: string) {
  const match = label.match(/(\d+)/);
  return match ? Math.max(1, Number(match[1])) : 1;
}

type RateRow = {
  id: string;
  label: string;
  value: number;
  pax: number;
  byColumn: Record<string, number>;
};

export function V3Calculator({
  pricing,
  packageName,
  simulationLabel = "",
  estimatorTitle = "",
  waLabel = "",
  waNumber,
  waMessage,
  waLink,
  description = "",
}: {
  pricing: PricingData;
  packageName: string;
  simulationLabel?: string;
  estimatorTitle?: string;
  waLabel?: string;
  waNumber: string;
  waMessage: string;
  waLink?: string | null;
  description?: string;
}) {
  const isTable = pricing.kind === "TABLE" && pricing.rows.length > 0;

  const rows = useMemo<RateRow[]>(() => {
    if (isTable) {
      const mapped = pricing.rows.map((row) => {
        const byColumn: Record<string, number> = {};
        for (const column of pricing.columns) {
          const raw = row.values.find((value) => value.columnId === column.id)?.value ?? "";
          byColumn[column.id] = rupiah(raw);
        }
        return {
          id: row.id,
          label: row.label,
          value: 0,
          pax: paxFromLabel(row.label),
          byColumn,
        };
      });
      return mapped.sort((a, b) => a.pax - b.pax);
    }
    return pricing.items.map((item, index) => ({
      id: `item-${index}`,
      label: item.label,
      value: rupiah(item.value),
      pax: paxFromLabel(item.label),
      byColumn: {},
    }));
  }, [isTable, pricing.columns, pricing.items, pricing.rows]);

  const columns = isTable ? pricing.columns : [];
  const [columnId, setColumnId] = useState(columns[0]?.id ?? "");
  const activeColumn = columns.find((column) => column.id === columnId) ?? columns[0];

  const defaultRow =
    rows.find((row) => row.pax === 4) ??
    rows.find((row) => row.pax === 2) ??
    rows[0];
  const [rowId, setRowId] = useState(defaultRow?.id ?? "");
  const activeRow = rows.find((row) => row.id === rowId) ?? defaultRow;
  const activeIndex = rows.findIndex((row) => row.id === activeRow?.id);

  if (!activeRow) return null;

  const rate = isTable
    ? activeRow.byColumn[activeColumn?.id ?? ""] ?? 0
    : activeRow.value;
  const total = rate * activeRow.pax;
  const totalLabel = isTable
    ? `TOTAL ${activeRow.pax} PAX / ${(activeColumn?.label ?? "PAKET").toUpperCase()}`
    : `TOTAL / ${activeRow.label.toUpperCase()}`;
  const bookingMessage = [
    waMessage,
    `Saya mau booking ${packageName} untuk ${activeRow.label}${
      activeColumn ? ` (${activeColumn.label})` : ""
    }. Estimasi ${formatRupiah(total)}.`,
  ]
    .filter(Boolean)
    .join(" ");
  const bookingHref = waButtonHref(waLink, waNumber, bookingMessage);
  const simulation =
    simulationLabel.trim() || `SIMULASI / ${packageName.slice(0, 28).toUpperCase()}`;
  const estimator = estimatorTitle.trim() || "ESTIMASI.";

  function moveRow(step: number) {
    const next = rows[Math.min(rows.length - 1, Math.max(0, activeIndex + step))];
    if (next) setRowId(next.id);
  }

  return (
    <div className="v3-calc">
      <div className="v3-calc__panel">
        <p>{simulation}</p>
        <h2>{estimator}</h2>
        <span>
          {description ||
            "Pilih jumlah peserta, lalu bandingkan paket driver guide atau tambah fotografer pro."}
        </span>

        <label>JUMLAH PESERTA</label>
        <div className="v3-calc__stepper">
          <button type="button" onClick={() => moveRow(-1)} disabled={activeIndex <= 0}>
            −
          </button>
          <strong>{activeRow.label}</strong>
          <button
            type="button"
            onClick={() => moveRow(1)}
            disabled={activeIndex >= rows.length - 1}
          >
            +
          </button>
        </div>

        {columns.length > 0 ? (
          <>
            <label>OPSI PAKET</label>
            <div className="v3-calc__columns">
              {columns.map((column) => (
                <button
                  type="button"
                  key={column.id}
                  className={activeColumn?.id === column.id ? "is-active" : ""}
                  onClick={() => setColumnId(column.id)}
                >
                  {column.label}
                </button>
              ))}
            </div>
          </>
        ) : null}

        <div className="v3-calc__total">
          <small>{totalLabel}</small>
          <strong>{formatRupiah(total)}</strong>
          <span>{rate ? `${formatRupiah(rate)} / pax. Harga per orang, bukan per mobil.` : pricing.note || "Harga menyesuaikan jumlah peserta."}</span>
        </div>

        <a className="v3-btn v3-btn--orange v3-calc__cta" href={bookingHref} target="_blank" rel="noopener">
          {waLabel.trim() || "BOOKING VIA WA"}
          <svg viewBox="0 0 18 12" aria-hidden="true" focusable="false">
            <path d="M0 6h15M10 1l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.8" />
          </svg>
        </a>
        <em className="v3-calc__wa">WA {waNumber}</em>
      </div>

      <div className="v3-calc__rates">
        <header>
          <span>RATE / PER PAX</span>
          <b>{pricing.rowHeaderLabel || `${rows.length} TIERS`}</b>
        </header>
        <div className="v3-calc__rate-head">
          <span>PAX</span>
          {columns.length > 0 ? (
            columns.map((column) => <span key={column.id}>{column.label}</span>)
          ) : (
            <span>HARGA</span>
          )}
        </div>
        <div className="v3-calc__rate-list">
          {[...rows].reverse().map((row) => {
            const selected = row.id === activeRow.id;
            return (
              <button
                type="button"
                key={row.id}
                className={selected ? "is-active" : ""}
                onClick={() => setRowId(row.id)}
              >
                <span>{row.label}</span>
                {columns.length > 0 ? (
                  columns.map((column) => (
                    <strong key={column.id}>
                      {formatRupiah(row.byColumn[column.id] ?? 0)}
                    </strong>
                  ))
                ) : (
                  <strong>{formatRupiah(row.value)}</strong>
                )}
              </button>
            );
          })}
        </div>
        {pricing.note ? <p className="v3-calc__note">{pricing.note}</p> : null}
        <small>HARGA PER ORANG / TANYA KETERSEDIAAN</small>
      </div>
    </div>
  );
}
