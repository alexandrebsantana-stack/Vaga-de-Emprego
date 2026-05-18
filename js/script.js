/* ──────────────────────────────────────────────
   VAGAS.JS — Lógica principal do sistema
──────────────────────────────────────────────── */

// ── Utilitários ──────────────────────────────

function getUsuarios() {
  return JSON.parse(localStorage.getItem('vg_usuarios') || '[]');
}

function salvarUsuarios(lista) {
  localStorage.setItem('vg_usuarios', JSON.stringify(lista));
}

function getUsuarioLogado() {
  const id = localStorage.getItem('vg_logado');
  if (!id) return null;
  return getUsuarios().find(u => u.id === id) || null;
}

function logarUsuario(id) {
  localStorage.setItem('vg_logado', id);
}

function deslogarUsuario() {
  localStorage.removeItem('vg_logado');
  window.location.href = 'index.html';
}

function gerarId() {
  return Date.now().toString(36) + Math.random().toString(36).substr(2, 5);
}

function mostrarAlerta(id, mensagem, tipo = 'error') {
  const el = document.getElementById(id);
  if (!el) return;
  el.textContent = mensagem;
  el.className = `alert alert-${tipo} show`;
  setTimeout(() => el.classList.remove('show'), 5000);
}

function validarEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

// ── Cadastro ─────────────────────────────────

function initCadastro() {
  const form = document.getElementById('form-cadastro');
  if (!form) return;

  form.addEventListener('submit', function (e) {
    e.preventDefault();

    const nome     = document.getElementById('nome').value.trim();
    const email    = document.getElementById('email').value.trim();
    const senha    = document.getElementById('senha').value;
    const confirma = document.getElementById('confirma-senha').value;
    const area     = document.getElementById('area').value;
    const cargo    = document.getElementById('cargo').value.trim();
    const exp      = document.getElementById('experiencia').value;
    const linkedin = document.getElementById('linkedin').value.trim();

    if (!nome || !email || !senha || !confirma || !area || !cargo || !exp) {
      mostrarAlerta('alerta-cadastro', 'Preencha todos os campos obrigatórios.');
      return;
    }
    if (!validarEmail(email)) {
      mostrarAlerta('alerta-cadastro', 'E-mail inválido.');
      return;
    }
    if (senha.length < 6) {
      mostrarAlerta('alerta-cadastro', 'A senha deve ter no mínimo 6 caracteres.');
      return;
    }
    if (senha !== confirma) {
      mostrarAlerta('alerta-cadastro', 'As senhas não coincidem.');
      return;
    }

    const usuarios = getUsuarios();
    if (usuarios.find(u => u.email === email)) {
      mostrarAlerta('alerta-cadastro', 'E-mail já cadastrado.');
      return;
    }

    const novo = {
      id: gerarId(),
      nome,
      email,
      senha,
      area,
      cargo,
      experiencia: exp,
      linkedin: linkedin || '—',
      dataCadastro: new Date().toLocaleDateString('pt-BR')
    };

    usuarios.push(novo);
    salvarUsuarios(usuarios);
    logarUsuario(novo.id);

    mostrarAlerta('alerta-cadastro', 'Conta criada com sucesso! Redirecionando…', 'success');
    setTimeout(() => window.location.href = 'dashboard.html', 1200);
  });
}

// ── Login ─────────────────────────────────────

function initLogin() {
  const form = document.getElementById('form-login');
  if (!form) return;

  // Se já está logado, redireciona
  if (getUsuarioLogado()) {
    window.location.href = 'dashboard.html';
    return;
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();

    const email = document.getElementById('email').value.trim();
    const senha = document.getElementById('senha').value;

    if (!email || !senha) {
      mostrarAlerta('alerta-login', 'Preencha e-mail e senha.');
      return;
    }

    const usuarios = getUsuarios();
    const usuario  = usuarios.find(u => u.email === email && u.senha === senha);

    if (!usuario) {
      mostrarAlerta('alerta-login', 'E-mail ou senha incorretos.');
      return;
    }

    logarUsuario(usuario.id);
    mostrarAlerta('alerta-login', 'Login realizado! Redirecionando…', 'success');
    setTimeout(() => window.location.href = 'dashboard.html', 1000);
  });
}

// ── Dashboard ────────────────────────────────

function initDashboard() {
  const usuario = getUsuarioLogado();

  if (!usuario) {
    window.location.href = 'login.html';
    return;
  }

  // Preenche dados dinâmicos
  const set = (id, val) => {
    const el = document.getElementById(id);
    if (el) el.textContent = val;
  };

  // Greeting com primeiro nome
  const primeiroNome = usuario.nome.split(' ')[0];
  set('dash-nome', primeiroNome);
  set('dash-nome-completo', usuario.nome);
  set('dash-email', usuario.email);
  set('dash-area', usuario.area);
  set('dash-cargo', usuario.cargo);
  set('dash-exp', formatarExp(usuario.experiencia));
  set('dash-linkedin', usuario.linkedin);
  set('dash-data', usuario.dataCadastro);

  // Iniciais no avatar
  const iniciais = usuario.nome.split(' ').slice(0, 2).map(p => p[0]).join('').toUpperCase();
  const avatarEls = document.querySelectorAll('.sidebar-avatar, .dash-avatar');
  avatarEls.forEach(el => el.textContent = iniciais);

  // Nome na sidebar
  set('sidebar-nome', primeiroNome);
  set('sidebar-cargo', usuario.cargo);

  // Logout
  const logoutBtn = document.getElementById('btn-logout');
  if (logoutBtn) logoutBtn.addEventListener('click', deslogarUsuario);
}

function formatarExp(valor) {
  const map = {
    '0': 'Sem experiência',
    '1': 'Menos de 1 ano',
    '2': '1 – 2 anos',
    '5': '3 – 5 anos',
    '10': '5 – 10 anos',
    '99': 'Mais de 10 anos'
  };
  return map[valor] || valor;
}

// ── Proteção de rotas ─────────────────────────

function protegerRota(redirecionarSe, destino) {
  const logado = !!getUsuarioLogado();
  if (logado === redirecionarSe) {
    window.location.href = destino;
  }
}

// ── Init ──────────────────────────────────────

document.addEventListener('DOMContentLoaded', () => {
  const pagina = document.body.dataset.pagina;

  if (pagina === 'cadastro') initCadastro();
  if (pagina === 'login')    initLogin();
  if (pagina === 'dashboard') initDashboard();
});
