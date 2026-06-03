// ─── LOGIN (ALUNO) ───────────────────────────────────────────────────────────

document.addEventListener('DOMContentLoaded', function () {

  const btnEntrar = document.querySelector('.btnEntrar');

  btnEntrar.addEventListener('click', function (e) {
    e.preventDefault();

    const matricula = String(document.getElementById('username').value).trim();
    const senha     = document.getElementById('password').value;

    if (!matricula) { alert('⚠️ Informe sua matrícula.'); return; }
    if (!senha)     { alert('⚠️ Informe sua senha.'); return; }

    const usuarios = JSON.parse(localStorage.getItem('usuarios') || '[]');
    const usuario  = usuarios.find(u => String(u.matricula) === matricula && u.senha === senha);

    if (!usuario) {
      alert('⚠️ Matrícula ou senha incorretos.');
      return;
    }

    // Salva sessão e redireciona
    localStorage.setItem('usuarioLogado', JSON.stringify(usuario));
    alert('✅ Login realizado com sucesso! Bem-vindo(a), ' + usuario.nome + '.');
    window.location.href = 'aluno.html';
  });

});
