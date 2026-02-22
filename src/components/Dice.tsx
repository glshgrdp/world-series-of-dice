import React from "react";

type DiceProps = {
  value: number; // 1..6
  rolling?: boolean;
};

const pipClass = (on: boolean) => `pip ${on ? "on" : ""}`;

export default function Dice({ value, rolling = false }: DiceProps) {
  const map = (v: number) => {
    const g = Array(9).fill(false);

    const TL = 0, TR = 2;
    const ML = 3, MC = 4, MR = 5;
    const BL = 6, BR = 8;

    if (v === 1) g[MC] = true;
    if (v === 2) { g[TL] = true; g[BR] = true; }
    if (v === 3) { g[TL] = true; g[MC] = true; g[BR] = true; }
    if (v === 4) { g[TL] = true; g[TR] = true; g[BL] = true; g[BR] = true; }
    if (v === 5) { g[TL] = true; g[TR] = true; g[MC] = true; g[BL] = true; g[BR] = true; }
    if (v === 6) { g[TL] = true; g[TR] = true; g[ML] = true; g[MR] = true; g[BL] = true; g[BR] = true; }

    return g;
  };

  const grid = map(value);

  return (
    <div className={`dice ${rolling ? "rolling" : ""}`} aria-label={`Dice ${value}`}>
      <div className="diceGrid">
        {grid.map((on, i) => (
          <span key={i} className={pipClass(on)} />
        ))}
      </div>
    </div>
  );
}