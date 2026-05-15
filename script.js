/* =========================================================
   Nexa IA — script.js
   Responsável por:
     1. Atualizar o ano no footer
     2. Máscara simples de CEP
     3. Integração com API ViaCEP (preenchimento automático)
     4. Validação do formulário de contato
     5. Feedback visual de envio (front-only, sem backend)
   ========================================================= */

(function () {
  'use strict';

  // ----- 1. Ano dinâmico no footer -----
  const yearEl = document.getElementById('year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // ----- 2. Máscara de CEP -----
  // Mantém apenas dígitos e formata como 00000-000 enquanto o usuário digita.
  const cepInput = document.getElementById('cep');
  if (cepInput) {
    cepInput.addEventListener('input', () => {
      let raw = cepInput.value.replace(/\D/g, '').slice(0, 8);
      if (raw.length > 5) {
        raw = raw.slice(0, 5) + '-' + raw.slice(5);
      }
      cepInput.value = raw;

      // Quando completar 8 dígitos, dispara consulta no ViaCEP.
      if (raw.replace('-', '').length === 8) {
        consultarCep(raw.replace('-', ''));
      }
    });
  }

  // ----- 3. ViaCEP -----
  // Faz fetch em https://viacep.com.br/ws/{cep}/json/ e preenche os campos
  // de endereço. Trata: CEP inexistente, falha de rede e resposta inválida.
  async function consultarCep(cep) {
    const ruaEl = document.getElementById('rua');
    const bairroEl = document.getElementById('bairro');
    const cidadeEl = document.getElementById('cidade');
    const ufEl = document.getElementById('uf');

    // Sinaliza visualmente que está carregando
    [ruaEl, bairroEl, cidadeEl, ufEl].forEach((el) => {
      if (el) el.placeholder = 'Carregando...';
    });

    try {
      const response = await fetch(`https://viacep.com.br/ws/${cep}/json/`);
      if (!response.ok) {
        throw new Error('Falha de rede ao consultar CEP.');
      }
      const data = await response.json();

      // ViaCEP devolve { erro: true } para CEP inexistente
      if (data.erro) {
        limparPlaceholders();
        alert('CEP não encontrado. Confira o número digitado.');
        return;
      }

      if (ruaEl) ruaEl.value = data.logradouro || '';
      if (bairroEl) bairroEl.value = data.bairro || '';
      if (cidadeEl) cidadeEl.value = data.localidade || '';
      if (ufEl) ufEl.value = data.uf || '';

      limparPlaceholders();
    } catch (err) {
      console.error('[ViaCEP] erro:', err);
      limparPlaceholders();
      alert('Não foi possível consultar o CEP agora. Preencha o endereço manualmente.');
    }
  }

  function limparPlaceholders() {
    ['rua', 'bairro', 'cidade', 'uf'].forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.placeholder = '';
    });
  }

  // ----- 4. Validação do formulário -----
  const form = document.getElementById('contactForm');
  const successAlert = document.getElementById('formSuccess');

  if (form) {
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      event.stopPropagation();

      const valido = validarFormulario(form);

      if (!valido) {
        form.classList.add('was-validated');
        return;
      }

      // ----- 5. "Envio" simulado -----
      // Como não há backend, apenas logamos o payload no console e mostramos
      // a mensagem de sucesso. Em produção, aqui entraria um fetch POST
      // para um endpoint (ex: Formspree, n8n webhook, API própria).
      const payload = Object.fromEntries(new FormData(form).entries());
      console.log('[Nexa IA] payload do formulário:', payload);

      if (successAlert) {
        successAlert.classList.remove('d-none');
        successAlert.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
      form.reset();
      form.classList.remove('was-validated');
    });
  }

  function validarFormulario(formEl) {
    let ok = true;
    const obrigatorios = ['nome', 'email', 'telefone', 'mensagem'];

    obrigatorios.forEach((id) => {
      const el = formEl.querySelector(`#${id}`);
      if (!el) return;
      const valor = el.value.trim();
      if (!valor) {
        el.classList.add('is-invalid');
        ok = false;
      } else {
        el.classList.remove('is-invalid');
      }
    });

    // Valida e-mail por regex simples
    const emailEl = formEl.querySelector('#email');
    if (emailEl && emailEl.value.trim()) {
      const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailEl.value.trim());
      if (!emailOk) {
        emailEl.classList.add('is-invalid');
        ok = false;
      }
    }

    return ok;
  }

  // ----- Smooth scroll fallback (caso o navegador não respeite scroll-behavior) -----
  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener('click', (e) => {
      const targetId = link.getAttribute('href');
      if (!targetId || targetId === '#') return;
      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });
})();
