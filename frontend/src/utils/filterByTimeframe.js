/**
 * filterByTimeframe
 * Filters an array of data objects by a selected timeframe.
 * Each item must have a `tanggal` property parseable by `new Date()` (e.g. 'YYYY-MM-DD').
 * Reference "today" is derived from the real current date at runtime.
 *
 * @param {Array} dataArray  - Array of objects with a `tanggal` field
 * @param {string} selected  - One of: '1 Hari', '7 Hari', '1 Bulan', '6 Bulan', 'Semua', 'All'
 * @returns {Array}
 */
export const filterByTimeframe = (dataArray, selected) => {
  if (!dataArray || !selected) return dataArray;

  const today = new Date();
  // Zero-out time so date comparisons are day-accurate
  today.setHours(23, 59, 59, 999);

  return dataArray.filter((item) => {
    const itemDate = new Date(item.tanggal);
    const diffTime = today - itemDate; // ms diff (positive = past)
    const diffDays = diffTime / (1000 * 60 * 60 * 24);

    switch (selected) {
      case '1 Hari':
        return diffDays >= 0 && diffDays < 1; // Only today
      case '7 Hari':
        return diffDays >= 0 && diffDays <= 7;
      case '1 Bulan':
        return diffDays >= 0 && diffDays <= 30;
      case '6 Bulan':
        return diffDays >= 0 && diffDays <= 180;
      case 'All':
      case 'Semua':
      default:
        return true;
    }
  });
};
