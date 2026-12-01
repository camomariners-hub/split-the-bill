"use client";

import { useState } from "react";
import ThemeToggle from "./ThemeToggle";

const TIP_PRESETS = [0, 15, 18, 20, 25];

const money = (n) =>
  n.toLocaleString("en-US", { style: "currency", currency: "USD" });

const toNumber = (value) => {
  const n = parseFloat(value);
  return Number.isFinite(n) && n > 0 ? n : 0;
};

export default function Home() {
  const [subtotal, setSubtotal] = useState("");
  const [tax, setTax] = useState("");
  const [tipPercent, setTipPercent] = useState(18);
  const [people, setPeople] = useState(["Person 1", "Person 2"]);
  const [roundUp, setRoundUp] = useState(false);

  const bill = toNumber(subtotal);
  const taxAmount = toNumber(tax);
  const tipAmount = bill * (toNumber(tipPercent) / 100);
  const total = bill + taxAmount + tipAmount;
  const count = Math.max(people.length, 1);

  const exactShare = total / count;
  const share = roundUp ? Math.ceil(exactShare) : exactShare;
  const collected = share * count;

  const addPerson = () =>
    setPeople((list) => [...list, `Person ${list.length + 1}`]);

  const removePerson = (index) =>
    setPeople((list) => list.filter((_, i) => i !== index));

  const renamePerson = (index, name) =>
    setPeople((list) => list.map((p, i) => (i === index ? name : p)));

  const reset = () => {
    setSubtotal("");
    setTax("");
    setTipPercent(18);
    setPeople(["Person 1", "Person 2"]);
    setRoundUp(false);
  };

  return (
    <main className="page">
      <header className="header">
        <div>
          <h1>Split the Bill</h1>
          <p>Enter the bill, pick a tip, and see what everyone owes.</p>
        </div>
        <ThemeToggle />
      </header>

      <div className="layout">
        <section className="card">
          <h2>The bill</h2>

          <label className="field">
            <span>Subtotal</span>
            <div className="money-input">
              <span>$</span>
              <input
                type="number"
                inputMode="decimal"
                min="0"
                step="0.01"
                placeholder="0.00"
                value={subtotal}
                onChange={(e) => setSubtotal(e.target.value)}
              />
            </div>
          </label>

          <label className="field">
            <span>Tax</span>
            <div className="money-input">
              <span>$</span>
              <input
                type="number"
                inputMode="decimal"
                min="0"
                step="0.01"
                placeholder="0.00"
                value={tax}
                onChange={(e) => setTax(e.target.value)}
              />
            </div>
          </label>

          <div className="field">
            <span>Tip</span>
            <div className="tips">
              {TIP_PRESETS.map((p) => (
                <button
                  key={p}
                  type="button"
                  className={Number(tipPercent) === p ? "chip active" : "chip"}
                  onClick={() => setTipPercent(p)}
                >
                  {p}%
                </button>
              ))}
              <div className="custom-tip">
                <input
                  type="number"
                  min="0"
                  step="1"
                  aria-label="Custom tip percent"
                  value={tipPercent}
                  onChange={(e) => setTipPercent(e.target.value)}
                />
                <span>%</span>
              </div>
            </div>
          </div>

          <h2>
            People <span className="muted">({people.length})</span>
          </h2>
          <ul className="people">
            {people.map((name, i) => (
              <li key={i}>
                <input
                  value={name}
                  aria-label={`Name of person ${i + 1}`}
                  onChange={(e) => renamePerson(i, e.target.value)}
                />
                <button
                  type="button"
                  className="remove"
                  onClick={() => removePerson(i)}
                  disabled={people.length <= 1}
                  aria-label={`Remove ${name || "person"}`}
                >
                  ×
                </button>
              </li>
            ))}
          </ul>
          <button type="button" className="add" onClick={addPerson}>
            + Add person
          </button>

          <label className="toggle">
            <input
              type="checkbox"
              checked={roundUp}
              onChange={(e) => setRoundUp(e.target.checked)}
            />
            Round each share up to the nearest dollar
          </label>
        </section>

        <section className="card summary">
          <h2>Summary</h2>
          <dl>
            <div>
              <dt>Subtotal</dt>
              <dd>{money(bill)}</dd>
            </div>
            <div>
              <dt>Tax</dt>
              <dd>{money(taxAmount)}</dd>
            </div>
            <div>
              <dt>Tip ({toNumber(tipPercent)}%)</dt>
              <dd>{money(tipAmount)}</dd>
            </div>
            <div className="total">
              <dt>Total</dt>
              <dd>{money(total)}</dd>
            </div>
          </dl>

          <div className="share">
            <span>Each person pays</span>
            <strong>{money(share)}</strong>
          </div>

          <ul className="owes">
            {people.map((name, i) => (
              <li key={i}>
                <span>{name.trim() || `Person ${i + 1}`}</span>
                <span>{money(share)}</span>
              </li>
            ))}
          </ul>

          {roundUp && total > 0 && (
            <p className="note">
              Rounding up collects {money(collected)}, which is{" "}
              {money(collected - total)} extra toward the tip.
            </p>
          )}

          <button type="button" className="reset" onClick={reset}>
            Start over
          </button>
        </section>
      </div>
    </main>
  );
}
