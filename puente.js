/* Puente: hace que la pantalla hable con tu Apps Script desde cualquier dirección web.
   No necesitas editar este archivo. */
(function () {
  'use strict';
  var URL_SERVIDOR = String(window.GRUAPP_URL || '').trim();
  var VALIDA = /^https:\/\/script\.google\.com\/macros\/s\/[-\w]+\/exec$/.test(URL_SERVIDOR);
  var NOMBRES = ["api_abrirNotificacion", "api_acerca", "api_agenda", "api_asignarTarea", "api_atenderCorreccion", "api_bajaPersonal", "api_bitacoraProg", "api_cambiarPassword", "api_cancelarFranquicia", "api_cancelarIncapacidad", "api_cancelarTarea", "api_cancelarVacaciones", "api_catalogos", "api_companeros", "api_completarTarea", "api_conexiones", "api_dotarInventarios", "api_emitirNotificacion", "api_estadisticas", "api_expBuscar", "api_expDetalle", "api_expEditar", "api_expEliminarNota", "api_expFoto", "api_expMarca", "api_expNota", "api_ficha", "api_fichaBuscar", "api_flujo", "api_fotoIncapacidad", "api_fotoKm", "api_fotoLicencia", "api_generarFranquicia", "api_guardarIncapacidad", "api_guardarKilometraje", "api_guardarLicencia", "api_guardarPermiso", "api_guardarPersonal", "api_guardarReporte", "api_guardarReporteCompanero", "api_guardarServicio", "api_guardarUsuario", "api_guardarVacaciones", "api_historialLicencias", "api_historialUnidad", "api_impEjecutar", "api_impHojas", "api_impLeer", "api_impValidar", "api_inicio", "api_invInfo", "api_inventariosMios", "api_inventariosPanel", "api_latido", "api_login", "api_logout", "api_mapaCalor", "api_marcarLeidas", "api_menu", "api_miLicencia", "api_misCorrecciones", "api_misFranquicias", "api_misTareas", "api_movimientoInventarios", "api_notaFranquicia", "api_notifConteo", "api_notificaciones", "api_panelFranquicia", "api_panelIncapacidades", "api_panelLicencias", "api_panelPersonal", "api_panelTareas", "api_panelVacaciones", "api_parqueAsignar", "api_parqueComision", "api_parqueDatos", "api_parqueDetalle", "api_parqueEficiencia", "api_parqueEstatus", "api_parqueHistorial", "api_parqueNarrativa", "api_parquePanel", "api_parqueVerificacion", "api_perfil", "api_permisosUsuario", "api_reportarError", "api_reportarProblema", "api_resolverFranquicia", "api_resolverRevisionKm", "api_revisionesKm", "api_solicitarFranquicia", "api_solicitarLicencia", "api_subirFotoServicio", "api_subirInventarios", "api_supervision", "api_ultimoKm", "api_unidad", "api_usuarios", "api_validarLicencia"];
  function enviar(fn, args, ok, fallo) {
    if (!VALIDA) { if (fallo) fallo(new Error('CONFIG')); return; }
    var ctl = (typeof AbortController !== 'undefined') ? new AbortController() : null;
    var t = ctl ? setTimeout(function () { ctl.abort(); }, 120000) : null;
    fetch(URL_SERVIDOR, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({ fn: fn, args: args }),
      redirect: 'follow',
      signal: ctl ? ctl.signal : undefined
    }).then(function (r) { return r.json(); }).then(function (d) {
      if (t) clearTimeout(t);
      if (d && d.ok) { if (ok) ok(d.r); } else if (fallo) fallo(new Error((d && d.msg) || 'Error'));
    }).catch(function (e) { if (t) clearTimeout(t); if (fallo) fallo(e); });
  }
  function crear(ok, fallo) {
    var o = {
      withSuccessHandler: function (f) { return crear(f, fallo); },
      withFailureHandler: function (f) { return crear(ok, f); }
    };
    NOMBRES.forEach(function (n) { o[n] = function () { enviar(n, Array.prototype.slice.call(arguments), ok, fallo); }; });
    return o;
  }
  window.google = { script: { run: crear(null, null) } };
  if (!VALIDA) {
    document.addEventListener('DOMContentLoaded', function () {
      document.body.innerHTML = '<div style="font-family:sans-serif;max-width:520px;margin:40px auto;padding:20px"><h2>Falta un paso</h2><p>Abre el archivo <b>config.js</b> y pega la dirección de tu implementación de Apps Script (termina en /exec).</p></div>';
    });
  }
})();
