/* Submit */
const Submit = {
  recolectar() {
    const evaluaciones = [];
    document.querySelectorAll('.bloque').forEach(b => {
      if (b.querySelector('.chk-noaplica').checked) return;
      const bid = b.dataset.bloque;
      b.querySelectorAll('.pregunta').forEach(p => {
        const sel = p.querySelector('.likert-radio:checked');
        evaluaciones.push({
          id_bloque: bid,
          id_pregunta: p.dataset.pregunta,
          puntuacion: parseInt(sel.value),
          comentario: p.querySelector(`[data-comentario="${bid}_${p.dataset.pregunta}"]`)?.value || ''
        });
      });
    });
    return {
      accion: 'guardar_respuesta',
      id_cliente: document.getElementById('id_cliente').value.trim(),
      nombre: document.getElementById('nombre').value.trim(),
      correo: document.getElementById('correo').value.trim(),
      telefono: document.getElementById('telefono').value.trim(),
      evaluaciones,
      comentarios_generales: document.getElementById('comentario-general').value.trim()
    };
  },
  async enviar() {
    const v = Validador.validarTodo();
    const err = document.getElementById('error-box');
    err.innerHTML = '';
    if (!v.ok) { err.innerHTML = `<div class="alert alert-error">${v.error}</div>`; return; }
    const btn = document.getElementById('btn-enviar');
    btn.disabled = true; btn.textContent = 'Enviando...';
    try {
      const res = await apiPost(this.recolectar());
      if (res.exito) {
        document.getElementById('modal-igs').textContent = res.igs + ' / 100';
        document.getElementById('modal-overlay').classList.add('visible');
      } else {
        err.innerHTML = `<div class="alert alert-error">${res.error || 'No se pudo enviar.'}</div>`;
      }
    } catch (e) {
      err.innerHTML = `<div class="alert alert-error">Error de conexión: ${e.message}</div>`;
    } finally {
      btn.disabled = false; btn.textContent = 'Enviar evaluación';
    }
  }
};
