/* Autenticación SIBRÜ */
const Auth = {
  SESSION_KEY: 'sibru_admin_session',
  
  async login(correo, password) {
    try {
      const res = await apiGet('validar_usuario', { correo, password });
      if (res.exito && res.usuario) {
        const session = {
          correo: res.usuario.correo,
          rol: res.usuario.rol,
          token: res.usuario.token,
          login_at: new Date().toISOString()
        };
        localStorage.setItem(this.SESSION_KEY, JSON.stringify(session));
        return { ok: true, usuario: res.usuario };
      }
      return { ok: false, error: res.error || 'Credenciales inválidas' };
    } catch (e) {
      return { ok: false, error: e.message };
    }
  },

  logout() {
    localStorage.removeItem(this.SESSION_KEY);
    window.location.href = 'login.html';
  },

  getSession() {
    const s = localStorage.getItem(this.SESSION_KEY);
    return s ? JSON.parse(s) : null;
  },

  isAuth() {
    return !!this.getSession();
  },

  requireAuth() {
    if (!this.isAuth()) {
      window.location.href = 'login.html';
      return false;
    }
    return true;
  },

  getRole() {
    const s = this.getSession();
    return s ? s.rol : null;
  }
};
