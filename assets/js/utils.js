/* Utilidades SIBRÜ */
const Utils = {
  fechaHora: () => new Date().toLocaleString('es-MX'),
  generarId: (p = 'ENC') => `${p}-${Date.now()}`,
  exportarCSV(rows, filename = 'respuestas.csv') {
    if (!rows.length) return;
    const keys = Object.keys(rows[0]);
    const csv = [keys.join(','), ...rows.map(r => keys.map(k => `"${String(r[k] ?? '').replace(/"/g,'""')}"`).join(','))].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob); a.download = filename; a.click();
  }
};
