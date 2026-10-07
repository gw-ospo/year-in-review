// One page per .txt list in metrics_data/reports/, each showing the newest
// snapshot generated for it in metrics_data/data/ (if any yet).
const fs = require("fs");

module.exports = () => {
  const snapshots = fs.readdirSync("metrics_data/data").sort();
  return fs
    .readdirSync("metrics_data/reports")
    .filter((f) => f.endsWith(".txt"))
    .map((f) => {
      const slug = f.slice(0, -4);
      const pattern = new RegExp(`^metrics_${slug}_\\d{4}-\\d{2}-\\d{2}_to_`);
      return { slug, file: snapshots.filter((s) => pattern.test(s)).pop() || "" };
    });
};
