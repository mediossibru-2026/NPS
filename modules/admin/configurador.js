/* Configurador de bloques y preguntas */
const Configurador = {
  bloques: [],
  
  async cargar() {
    try {
      const res = await apiGet('configuracion');
      this.bloques = res.datos;
      this.render();
    } catch (e) {
      document.getElementById('config-container').innerHTML = `<div class="alert alert-error">Error: ${e.message}</div>`;
    }
  },

  render() {
    const cont = document.getElementById('config-container');
    if (!this.bloques.length) {
      cont.innerHTML = '<p class="text-muted">No hay bloques configurados. Haga clic en "Nuevo Bloque".</p>';
      return;
    }
    
    cont.innerHTML = this.bloques.map(b => `
      <div class="bloque-admin" data-id="${b.id}">
        <div class="bloque-admin-header">
          <div>
            <h3>${b.nombre}</h3>
            <span class="badge ${b.activo ? 'badge-success' : 'badge-danger'}">${b.activo ? 'Activo' : 'Inactivo'}</span>
            <span class="badge badge-info">${Math.round(b.ponderacion*100)}%</span>
          </div>
          <div style="display:flex;gap:8px">
            <button class="btn btn-secondary btn-sm" onclick="Configurador.editarBloque('${b.id}')">Editar</button>
            <button class="btn btn-danger btn-sm" onclick="Configurador.eliminarBloque('${b.id}')">Eliminar</button>
          </div>
        </div>
        <div class="preguntas-list">
          ${(b.preguntas || []).map(p => `
            <div class="pregunta-admin">
              <div>
                <span class="badge ${p.activo ? 'badge-success' : 'badge-danger'}">${p.activo ? 'Activa' : 'Inactiva'}</span>
                <span style="margin-left:8px">${p.texto}</span>
              </div>
              <div style="display:flex;gap:8px">
                <button class="btn btn-secondary btn-sm" onclick="Configurador.editarPregunta('${b.id}','${p.id}')">Editar</button>
                <button class="btn btn-danger btn-sm" onclick="Configurador.eliminarPregunta('${b.id}','${p.id}')">Eliminar</button>
              </div>
            </div>
          `).join('')}
          <button class="btn btn-primary btn-sm" onclick="Configurador.nuevaPregunta('${b.id}')" style="margin-top:8px">+ Nueva Pregunta</button>
        </div>
      </div>
    `).join('');
  },

  async guardarBloque(datos) {
    try {
      await apiPost({ accion: 'guardar_bloque', ...datos });
      await this.cargar();
      alert('Bloque guardado exitosamente');
    } catch (e) {
      alert('Error: ' + e.message);
    }
  },

  async eliminarBloque(id) {
    if (!confirm('¿Eliminar este bloque y todas sus preguntas?')) return;
    try {
      await apiPost({ accion: 'eliminar_bloque', bloque_id: id });
      await this.cargar();
    } catch (e) {
      alert('Error: ' + e.message);
    }
  },

  async guardarPregunta(bloqueId, datos) {
    try {
      await apiPost({ accion: 'guardar_pregunta', bloque_id: bloqueId, ...datos });
      await this.cargar();
      alert('Pregunta guardada');
    } catch (e) {
      alert('Error: ' + e.message);
    }
  },

  async eliminarPregunta(bloqueId, preguntaId) {
    if (!confirm('¿Eliminar esta pregunta?')) return;
    try {
      await apiPost({ accion: 'eliminar_pregunta', bloque_id: bloqueId, pregunta_id: preguntaId });
      await this.cargar();
    } catch (e) {
      alert('Error: ' + e.message);
    }
  },

  // Modales de edición (simplificados con prompt para MVP)
  nuevoBloque() {
    const nombre = prompt('Nombre del bloque:');
    if (!nombre) return;
    const ponderacion = parseFloat(prompt('Ponderación (0-1):', '0.15'));
    this.guardarBloque({ nombre, ponderacion, activo: true });
  },

  editarBloque(id) {
    const b = this.bloques.find(x => x.id === id);
    const nombre = prompt('Nombre:', b.nombre);
    const ponderacion = parseFloat(prompt('Ponderación (0-1):', b.ponderacion));
    const activo = confirm('¿Activo?');
    this.guardarBloque({ id, nombre, ponderacion, activo });
  },

  nuevaPregunta(bloqueId) {
    const texto = prompt('Texto de la pregunta:');
    if (!texto) return;
    const peso = parseFloat(prompt('Peso interno (1-5):', '1'));
    this.guardarPregunta(bloqueId, { texto, peso, activo: true });
  },

  editarPregunta(bloqueId, preguntaId) {
    const b = this.bloques.find(x => x.id === bloqueId);
    const p = b.preguntas.find(x => x.id === preguntaId);
    const texto = prompt('Texto:', p.texto);
    const peso = parseFloat(prompt('Peso:', p.peso));
    const activo = confirm('¿Activa?');
    this.guardarPregunta(bloqueId, { id: preguntaId, texto, peso, activo });
  }
};
