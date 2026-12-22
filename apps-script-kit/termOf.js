function termOf(s) {
  const raw = (s.term || s.path[0] || "").trim();
  const m = raw.match(/^(\d{4})[_ -]?(winter|spring|summer|fall)$/i) || raw.match(/^(winter|spring|summer|fall)[_ -]?(\d{4})$/i);
  if (m) {
    const [year, season] = /^\d/.test(m[1]) ? [m[1], m[2]] : [m[2], m[1]];
    return {label: season[0].toUpperCase() + season.slice(1).toLowerCase() + " " + year, rank: +year * 10 + SEASONS[season.toLowerCase()]};
  }
  if (!s.term) return {label: "Other", rank: -2};
  const label = raw.replace(/^\d+\s+/, "").replace(/_/g, " ").replace(/\.$/, "").trim();
  // A leading number in the sheet ("1 Hybrid Hand") sets the order and is not shown.
  const order = raw.match(/^(\d+)\s+/);
  return {label: label[0].toUpperCase() + label.slice(1), rank: order ? -1 - order[1] / 1000 : -1};
}
