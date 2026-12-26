/* Renderer del formulario */
const Renderer = {
  async cargar() {
    const cont = document.getElementById('bloques-container');
    cont.innerHTML = '<div class="spinner"></div>';
    try {
      const { datos } = await apiGet('configuracion');
      const activos = datos.filter(b => b.activo);
      cont.innerHTML = activos.map((b, i) => this.bloqueHTML(b, i)).join('');
      this.bind();
      return activos;
    } catch (e) {
      cont.innerHTML = `<div class="alert alert-error">Error al cargar la encuesta: ${e.message}</div>`;
      return [];
    }
  },

  bloqueHTML(b, i) {
    const preguntas = (b.preguntas || []).filter(p => p.activo);
    return `
    <section class="bloque ${i === 0 ? 'abierto' : ''}" data-bloque="${b.id}">
      <header class="bloque-header">
        <div class="bloque-title">${b.nombre} <span class="bloque-peso">${Math.round(b.ponderacion*100)}%</span></div>
        <div style="display:flex;align-items:center;gap:12px">
          <span class="bloque-status">0/${preguntas.length}</span>
          <span class="bloque-chevron">▾</span>
        </div>
      </header>
      <div class="bloque-body">
        <label class="no-aplica">
          <input type="checkbox" class="chk-noaplica" data-bloque="${b.id}"> Este bloque no aplica a mi experiencia
        </label>
        ${preguntas.map(p => `
          <div class="pregunta" data-pregunta="${p.id}">
            <div class="pregunta-texto">${p.texto}</div>
            <div class="likert-scale">
              ${[5,4,3,2,1].map(v => `
                <div class="likert-option">
                  <input class="likert-radio" type="radio" name="${b.id}_${p.id}" value="${v}" id="${b.id}_${p.id}_${v}">
                  <label class="likert-label" for="${b.id}_${p.id}_${v}">${v}</label>
                </div>`).join('')}
            </div>
            <div class="comentario-bloque">
              <label>Comentario (opcional)</label>
              <textarea class="form-textarea" data-comentario="${b.id}_${p.id}" rows="2" placeholder="¿Qué mejoraríamos en este punto?"></textarea>
            </div>
          </div>`).join('')}
      </div>
    </section>`;
  },

  bind() {
    document.querySelectorAll('.bloque-header').forEach(h =>
      h.addEventListener('click', () => h.closest('.bloque').classList.toggle('abierto')));
    document.querySelectorAll('.chk-noaplica').forEach(c =>
      c.addEventListener('change', e => {
        const b = e.target.closest('.bloque');
        b.classList.toggle('no-aplica-activo', e.target.checked);
        if (e.target.checked) b.querySelectorAll('.likert-radio').forEach(r => r.checked = false);
        this.actualizarProgreso();
      }));
    document.querySelectorAll('.likert-radio').forEach(r =>
      r.addEventListener('change', () => this.actualizarProgreso()));
  },

  actualizarProgreso() {
    let total = 0, hechos = 0;
    document.querySelectorAll('.bloque').forEach(b => {
      const na = b.querySelector('.chk-noaplica').checked;
      const preguntas = b.querySelectorAll('.pregunta');
      total += na ? 0 : preguntas.length;
      const res = na ? 0 : [...preguntas].filter(p => p.querySelector('.likert-radio:checked')).length;
      hechos += res;
      b.querySelector('.bloque-status').textContent = na ? 'N/A' : `${res}/${preguntas.length}`;
    });
    const pct = total ? Math.round(hechos / total * 100) : 0;
    document.getElementById('progress-fill').style.width = pct + '%';
    document.getElementById('progress-text').textContent = `${pct}% completado`;
  }
};
