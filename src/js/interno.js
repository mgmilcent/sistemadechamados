// ─── LOGIN INTERNO (PROFESSOR) ───────────────────────────────────────────────

document.addEventListener('DOMContentLoaded', function () {

  const btnEntrar = document.querySelector('.btnEntrar');

  btnEntrar.addEventListener('click', function (e) {
    e.preventDefault();

    const matricula = document.getElementById('username').value.trim();
    const senha     = document.getElementById('password').value;

    if (!matricula) { alert('⚠️ Informe sua matrícula.'); return; }
    if (!senha)     { alert('⚠️ Informe sua senha.'); return; }

    // ── Busca o usuário cadastrado pelo cadastrar.html ──
    const usuarios = JSON.parse(localStorage.getItem('usuarios') || '[]');
    const professor = usuarios.find(u => String(u.matricula) === matricula && u.senha === senha);

    if (!professor) {
      alert('⚠️ Matrícula ou senha incorretos.');
      return;
    }

    // ── Salva sessão com o nome cadastrado e redireciona ──
    localStorage.setItem('professorLogado', JSON.stringify(professor));
    window.location.href = 'professor.html';
  });

});
