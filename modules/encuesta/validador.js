/* Validador */
const Validador = {
  datosCliente() {
    const campos = ['id_cliente','nombre','correo','telefono'].map(id => document.getElementById(id));
    const vacio = campos.find(c => !c.value.trim());
    if (vacio) { vacio.focus(); return { ok:false, error:'Complete los datos del cliente.' }; }
    return { ok:true };
  },
  bloques() {
    const sinResponder = [];
    document.querySelectorAll('.bloque').forEach(b => {
      const na = b.querySelector('.chk-noaplica').checked;
      if (na) return;
      const pendientes = [...b.querySelectorAll('.pregunta')].filter(p => !p.querySelector('.likert-radio:checked'));
      if (pendientes.length) sinResponder.push(b.dataset.bloque);
    });
    if (sinResponder.length) return { ok:false, error:`Responda o marque "No aplica" en: ${sinResponder.join(', ')}` };
    return { ok:true };
  },
  validarTodo() {
    const c = this.datosCliente(); if (!c.ok) return c;
    const b = this.bloques(); if (!b.ok) return b;
    return { ok:true };
  }
};
