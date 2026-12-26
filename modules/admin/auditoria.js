/* Log de auditoría */
const Auditoria = {
  async cargar() {
    try {
      const res = await apiGet('auditoria');
      this.render(res.datos || []);
    } catch (e) {
      document.getElementById('auditoria-container').innerHTML = `<div class="alert alert-error">Error: ${e.message}</div>`;
    }
  },

  render(logs) {
    const cont = document.getElementById('auditoria-container');
    if (!logs.length) {
      cont.innerHTML = '<p class="text-muted">Sin registros de auditoría.</p>';
      return;
    }
    
    cont.innerHTML = `
      <div class="table-container">
        <table class="table">
          <thead>
            <tr>
              <th>Fecha</th>
              <th>Usuario</th>
              <th>Acción</th>
              <th>Detalle</th>
            </tr>
          </thead>
          <tbody>
            ${logs.map(l => `
              <tr>
                <td>${new Date(l.fecha).toLocaleString('es-MX')}</td>
                <td>${l.usuario}</td>
                <td><span class="badge badge-info">${l.accion}</span></td>
                <td>${l.detalle}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    `;
  }
};
