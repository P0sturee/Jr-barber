/* ============================================
JR BARBEARIA — script.js (VERSÃO PROFISSIONAL)
============================================ */

const WHATS_NUMBER = '5541999693784';

/* ================= NAVBAR ================= */
const navbar = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');
const navOverlay = document.getElementById('navOverlay');
const navLinks = document.querySelectorAll('.nav-link');

// efeito scroll navbar
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 40);
});

// abrir/fechar menu
function toggleMenu(open) {
  hamburger.classList.toggle('active', open);
  navMenu.classList.toggle('open', open);
  navOverlay.classList.toggle('active', open);
  document.body.style.overflow = open ? 'hidden' : '';
}

hamburger.addEventListener('click', () => {
  toggleMenu(!navMenu.classList.contains('open'));
});

navOverlay.addEventListener('click', () => toggleMenu(false));

// scroll suave + fechar menu
navLinks.forEach(link => {
  link.addEventListener('click', (e) => {
    const href = link.getAttribute('href');

    if (href.startsWith('#')) {
      e.preventDefault();
      toggleMenu(false);

      const target = document.querySelector(href);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    }
  });
});

/* ================= ANIMAÇÃO SCROLL ================= */
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.2 });

document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));

/* ================= DATA MÍNIMA ================= */
const dataInput = document.getElementById('data');
if (dataInput) {
  const today = new Date().toISOString().split('T')[0];
  dataInput.min = today;
}

/* ================= MÁSCARA TELEFONE ================= */
const telInput = document.getElementById('telefone');

if (telInput) {
  telInput.addEventListener('input', (e) => {
    let v = e.target.value.replace(/\D/g, '').slice(0, 11);

    if (v.length > 10) {
      v = v.replace(/^(\d{2})(\d{5})(\d{4})$/, '($1) $2-$3');
    } else if (v.length > 6) {
      v = v.replace(/^(\d{2})(\d{4})(\d{0,4})$/, '($1) $2-$3');
    } else if (v.length > 2) {
      v = v.replace(/^(\d{2})(\d+)$/, '($1) $2');
    }

    e.target.value = v;
  });
}

/* ================= AGENDAMENTO ================= */
document.getElementById('btnAgendar')?.addEventListener('click', () => {
  const nome = document.getElementById('nome').value.trim();
  const telefone = document.getElementById('telefone').value.trim();
  const servico = document.getElementById('servico').value;
  const data = document.getElementById('data').value;
  const horario = document.getElementById('horario').value;
  const obs = document.getElementById('obs').value.trim();

  if (!nome || !telefone || !servico || !data || !horario) {
    alert('Preencha todos os campos!');
    return;
  }

  const dataFormatada = formatarData(data);

  const mensagem = encodeURIComponent(
`Olá, gostaria de agendar um horário na JR Barbearia.

Nome: ${nome}
Telefone: ${telefone}
Serviço: ${servico}
Data: ${dataFormatada}
Horário: ${horario}
Observações: ${obs || 'Nenhuma'}`
  );

  // salva no localStorage
  const lista = JSON.parse(localStorage.getItem('jr_agendamentos') || '[]');
  lista.push({ nome, telefone, servico, data, horario, obs });
  localStorage.setItem('jr_agendamentos', JSON.stringify(lista));

  // feedback visual simples
  alert('Agendamento enviado! Redirecionando...');

  // abre WhatsApp
  window.open(`https://wa.me/${WHATS_NUMBER}?text=${mensagem}`, '_blank');
});

/* ================= UTIL ================= */
function formatarData(data) {
  const [ano, mes, dia] = data.split('-');
  return `${dia}/${mes}/${ano}`;
}