// DESIGN.md §8: Indian grouping for exact numbers, short form in tables.
const exact = new Intl.NumberFormat("en-IN");
const compact = new Intl.NumberFormat("en", { notation: "compact", maximumFractionDigits: 1 });

export const formatExact = (n: number) => exact.format(n);
export const formatCompact = (n: number) => compact.format(n).toLowerCase().replace("m", "M").replace("b", "B");
export const formatPercent = (ratio: number) => `${(ratio * 100).toFixed(1)}%`;
