/* Gestión de ponderaciones */
const Ponderaciones = {
  bloques: [],
  
  async cargar() {
    try {
      const res = await apiGet('configuracion');
      this.bloques = res.datos;
      this.render();
    } catch (e) {
      document.getElementById('ponderaciones-container').innerHTML = `<div class="alert alert-error">Error: ${e.message}</div>`;
    }
  },

  render() {
    const cont = document.getElementById('ponderaciones-container');
    const total = this.bloques.reduce((s, b) => s + b.ponderacion, 0);
    const valido = Math.abs(total - 1) < 0.01;
    
    cont.innerHTML = `
      <div class="alert ${valido ? 'alert-success' : 'alert-error'}">
        Suma actual: <strong>${(total*100).toFixed(1)}%</strong> ${valido ? '✓ Correcto' : '✗ Debe ser 100%'}
      </div>
      <div class="ponderaciones-grid">
        ${this.bloques.map(b => `
          <div class="ponderacion-card">
            <label class="form-label">${b.nombre}</label>
            <input type="range" class="ponderacion-slider" data-id="${b.id}" min="0" max="0.5" step="0.01" value="${b.ponderacion}" oninput="Ponderaciones.actualizar('${b.id}', this.value)">
            <div class="ponderacion-value">${(b.ponderacion*100).toFixed(0)}%</div>
          </div>
        `).join('')}
      </div>
      <button class="btn btn-primary" onclick="Ponderaciones.guardar()" style="margin-top:20px">Guardar Ponderaciones</button>
    `;
  },

  actualizar(id, valor) {
    const b = this.bloques.find(x => x.id === id);
    b.ponderacion = parseFloat(valor);
    this.render();
  },

  async guardar() {
    const total = this.bloques.reduce((s, b) => s + b.ponderacion, 0);
    if (Math.abs(total - 1) >= 0.01) {
      alert('La suma debe ser exactamente 100%');
      return;
    }
    try {
      const ponderaciones = {};
      this.bloques.forEach(b => ponderaciones[b.id] = b.ponderacion);
      await apiPost({ accion: 'actualizar_ponderaciones', ponderaciones });
      alert('Ponderaciones actualizadas y KPIs recalculados');
    } catch (e) {
      alert('Error: ' + e.message);
    }
  }
};
