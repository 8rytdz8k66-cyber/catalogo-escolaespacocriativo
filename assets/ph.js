/* Estatísticas do site no PostHog (projeto "Default project", ID 684644).
   A chave phc_ abaixo é a chave pública do projeto: o PostHog a fez para ficar no navegador
   (ela só envia eventos, não lê nenhum dado). Não é segredo.
   Sem autocaptura, sem gravação de sessão e sem cookies (só sessionStorage, que some ao fechar a aba).
   Eventos: $pageview, whatsapp_click, visita_enviada, matricula_enviada.
   Nunca envie nome, telefone ou o link do WhatsApp (o link leva os dados digitados). */
(function () {
  var TOKEN = 'phc_u2HfCtF9hBnXLwqy9rbSnvSm8JihjfjSxrkiL3m75BYz';
  var fila = [];
  var pronto = false;

  window.phTrack = function (evento, props) {
    if (pronto) window.posthog.capture(evento, props || {});
    else fila.push([evento, props || {}]);
  };

  var s = document.createElement('script');
  s.async = true;
  s.src = 'https://us-assets.i.posthog.com/static/array.js';
  s.onload = function () {
    if (!window.posthog || !window.posthog.init) return;
    window.posthog.init(TOKEN, {
      api_host: 'https://us.i.posthog.com',
      defaults: '2026-08-30',
      autocapture: false,
      capture_dead_clicks: false,
      disable_session_recording: true,
      persistence: 'sessionStorage',
      person_profiles: 'identified_only',
      /* Em teste automatizado (window.__phTeste definido), guarda o evento e não envia nada. */
      before_send: function (e) { if (window.__phTeste) { window.__phTeste.push(e); return null; } return e; },
      loaded: function () {
        pronto = true;
        fila.forEach(function (f) { window.posthog.capture(f[0], f[1]); });
        fila = [];
      }
    });
  };
  document.head.appendChild(s);

  function local(el) { var c = el.closest('[id]'); return c ? c.id : ''; }
  function unidadeMatricula() {
    var me = document.getElementById('m-me'), sm = document.getElementById('m-sm');
    return me && me.checked ? 'Messejana' : (sm && sm.checked ? 'Parque Santa Maria' : '');
  }

  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('#m-enviar, a[href*="wa.me/"]');
    if (!a) return;
    if (a.id === 'm-enviar') {
      if (a.getAttribute('aria-disabled') === 'false') {
        var t = document.getElementById('m-turma');
        window.phTrack('matricula_enviada', { unidade: unidadeMatricula(), turma: t ? t.value : '' });
      }
      return;
    }
    window.phTrack('whatsapp_click', { local: local(a), texto: (a.textContent || '').trim().slice(0, 60) });
  }, true);
})();
