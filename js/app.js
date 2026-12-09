/* Generado con ayuda de Gemini, revisado por Joseph Balbin [código] */
(function () {
  "use strict";

  /* --- PANTALLA 1: Estudiantes --- */
  var formBusqueda = document.getElementById("form-busqueda");
  if (formBusqueda) {
    var msgBusqueda = document.getElementById("msg-busqueda");
    formBusqueda.addEventListener("submit", function (e) {
      e.preventDefault();
      var q = document.getElementById("input-busqueda").value.trim();
      msgBusqueda.hidden = false;
      msgBusqueda.textContent = q
        ? 'Mostrando resultados para "' + q + '" (simulado).'
        : "Escribe una palabra clave para buscar ofertas o cursos.";
    });

    var infoRuta = document.getElementById("info-por-que-ruta");
    var panelMetas = document.getElementById("panel-metas");

    document.getElementById("btn-por-que-ruta").addEventListener("click", function () {
      infoRuta.hidden = false;
      infoRuta.textContent = "Tus cursos de Excel y SQL coinciden con el 70 % de las ofertas de analista junior.";
    });

    document.getElementById("btn-no-interesa").addEventListener("click", function () {
      document.getElementById("card-ruta").hidden = true;
      document.getElementById("msg-ruta-ocultada").hidden = false;
    });

    document.getElementById("btn-editar-metas").addEventListener("click", function () {
      panelMetas.hidden = !panelMetas.hidden;
    });

    document.getElementById("btn-guardar-meta").addEventListener("click", function () {
      var nuevaMeta = document.getElementById("select-meta").value;
      document.getElementById("titulo-ruta").textContent = nuevaMeta;
      panelMetas.hidden = true;
      infoRuta.hidden = false;
      infoRuta.textContent = "Meta actualizada a " + nuevaMeta + ".";
    });

    document.getElementById("btn-completar-perfil").addEventListener("click", function () {
      var msgPerfil = document.getElementById("msg-perfil");
      msgPerfil.hidden = false;
      msgPerfil.textContent = "Datos básicos autocompletados. Solo falta subir tu certificado de Excel para llegar al 100 %.";
    });

    var msgGuardados = document.getElementById("msg-guardados");
    var chkRec = document.getElementById("chk-recordatorio");
    chkRec.addEventListener("change", function () {
      msgGuardados.hidden = false;
      msgGuardados.textContent = chkRec.checked
        ? "Recordatorios activados: te avisaremos 2 días antes de cada cierre."
        : "Recordatorios desactivados.";
    });

    document.querySelectorAll(".btn-guardar").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var guardado = btn.getAttribute("data-guardado") === "si";
        msgGuardados.hidden = false;
        if (!guardado) {
          btn.setAttribute("data-guardado", "si");
          msgGuardados.textContent = "Guardado. Te avisaremos 2 días antes del cierre";
        } else {
          btn.setAttribute("data-guardado", "no");
          msgGuardados.textContent = "Oferta quitada de tus guardados.";
        }
      });
    });

    document.querySelectorAll(".btn-postular-p1").forEach(function (btn) {
      btn.addEventListener("click", function () {
        msgGuardados.hidden = false;
        msgGuardados.textContent = "Postulación iniciada para " + btn.getAttribute("data-oferta") + " con tus datos autocompletados.";
      });
    });
  }

  /* --- PANTALLA 2: Profesionales --- */
  var rangoRem = document.getElementById("rango-remuneracion");
  if (rangoRem) {
    var rangoMod = document.getElementById("rango-modalidad");
    var rangoCre = document.getElementById("rango-crecimiento");
    var selectSector = document.getElementById("select-sector");
    var msgCriterios = document.getElementById("msg-criterios");

    var puntajes = {
      a: { rem: 82, mod: 80, cre: 96, el: document.getElementById("comp-a") },
      b: { rem: 96, mod: 96, cre: 72, el: document.getElementById("comp-b") },
      c: { rem: 68, mod: 62, cre: 98, el: document.getElementById("comp-c") }
    };

    function recalcular() {
      var wRem = Number(rangoRem.value);
      var wMod = Number(rangoMod.value);
      var wCre = Number(rangoCre.value);
      document.getElementById("val-remuneracion").textContent = wRem;
      document.getElementById("val-modalidad").textContent = wMod;
      document.getElementById("val-crecimiento").textContent = wCre;

      var total = wRem + wMod + wCre;
      var resultados = {};
      var mejor = "a";

      ["a", "b", "c"].forEach(function (k) {
        var p = puntajes[k];
        resultados[k] = Math.round((p.rem * wRem + p.mod * wMod + p.cre * wCre) / total);
        if (resultados[k] > resultados[mejor]) {
          mejor = k;
        }
      });

      ["a", "b", "c"].forEach(function (k) {
        var badge = k === mejor ? ' <span class="chip chip-alert">★ Mejor para ti</span>' : "";
        puntajes[k].el.innerHTML = "<strong>" + resultados[k] + " %</strong>" + badge;
      });
    }

    [rangoRem, rangoMod, rangoCre].forEach(function (el) {
      el.addEventListener("input", recalcular);
    });

    selectSector.addEventListener("change", function () {
      document.querySelectorAll(".chip-sector").forEach(function (chip) {
        var activo = chip.getAttribute("data-sector") === selectSector.value;
        chip.classList.toggle("chip-selected", activo);
      });
    });

    document.getElementById("btn-restablecer").addEventListener("click", function () {
      selectSector.value = "Fintech";
      rangoRem.value = 3;
      rangoMod.value = 3;
      rangoCre.value = 3;
      selectSector.dispatchEvent(new Event("change"));
      recalcular();
      msgCriterios.hidden = false;
      msgCriterios.textContent = "Criterios restablecidos.";
    });

    document.getElementById("btn-por-que-sectores").addEventListener("click", function () {
      var info = document.getElementById("info-sectores");
      info.hidden = !info.hidden;
    });

    var avisoReq = document.getElementById("aviso-requisito");
    var msgP2 = document.getElementById("msg-postulacion-p2");
    var ofertaPendiente = "";

    document.querySelectorAll(".btn-postular-p2").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var oferta = btn.getAttribute("data-oferta");
        var falta = btn.getAttribute("data-falta");
        if (falta) {
          ofertaPendiente = oferta;
          avisoReq.hidden = false;
          msgP2.hidden = true;
        } else {
          avisoReq.hidden = true;
          msgP2.hidden = false;
          msgP2.textContent = "✓ Postulación registrada para " + oferta + ".";
        }
      });
    });

    document.getElementById("btn-postular-igual").addEventListener("click", function () {
      avisoReq.hidden = true;
      msgP2.hidden = false;
      msgP2.textContent = "✓ Postulación enviada para " + ofertaPendiente + " (con aviso de requisito faltante).";
    });

    document.getElementById("btn-cancelar-aviso").addEventListener("click", function () {
      avisoReq.hidden = true;
      msgP2.hidden = false;
      msgP2.textContent = "Postulación cancelada.";
    });

    recalcular();
  }

  /* --- PANTALLA 3: Accesible --- */
  var formP3 = document.getElementById("form-postulacion");
  if (formP3) {
    var fontSize = 16;
    var msgA11y = document.getElementById("msg-accesibilidad");

    document.getElementById("btn-font-mas").addEventListener("click", function () {
      if (fontSize < 24) {
        fontSize += 2;
        document.documentElement.style.fontSize = fontSize + "px";
        msgA11y.textContent = "Tamaño de letra aumentado.";
      }
    });

    document.getElementById("btn-font-menos").addEventListener("click", function () {
      if (fontSize > 14) {
        fontSize -= 2;
        document.documentElement.style.fontSize = fontSize + "px";
        msgA11y.textContent = "Tamaño de letra reducido.";
      }
    });

    var btnContraste = document.getElementById("btn-contraste");
    btnContraste.addEventListener("click", function () {
      var activo = document.body.classList.toggle("high-contrast");
      btnContraste.setAttribute("aria-pressed", String(activo));
      msgA11y.textContent = activo ? "Alto contraste activado." : "Alto contraste desactivado.";
    });

    /* Asistente de voz simulado */
    var inputPuesto = document.getElementById("p3-puesto");
    var btnDictar = document.getElementById("btn-dictar");
    var panelVoz = document.getElementById("panel-voz");
    var estadoVoz = document.getElementById("estado-voz");
    var controlesVoz = document.getElementById("controles-voz");
    var vozPendiente = false;
    var timerVoz = null;

    function iniciarDictado() {
      clearTimeout(timerVoz);
      vozPendiente = true;
      panelVoz.hidden = false;
      controlesVoz.hidden = true;
      estadoVoz.innerHTML = "<strong>Escuchando… (simulado)</strong>";
      btnDictar.disabled = true;

      timerVoz = setTimeout(function () {
        inputPuesto.value = "Asistente administrativo en tienda";
        estadoVoz.textContent = 'Detectado: "Asistente administrativo en tienda". Confirma antes de continuar.';
        controlesVoz.hidden = false;
        btnDictar.disabled = false;
      }, 2000);
    }

    btnDictar.addEventListener("click", iniciarDictado);

    document.getElementById("btn-voz-si").addEventListener("click", function () {
      vozPendiente = false;
      controlesVoz.hidden = true;
      estadoVoz.textContent = "✓ Texto confirmado.";
    });

    document.getElementById("btn-voz-teclado").addEventListener("click", function () {
      vozPendiente = false;
      controlesVoz.hidden = true;
      estadoVoz.textContent = "Edita el texto directamente con tu teclado.";
      inputPuesto.focus();
    });

    document.getElementById("btn-voz-repetir").addEventListener("click", function () {
      inputPuesto.value = "";
      iniciarDictado();
    });

    inputPuesto.addEventListener("input", function () {
      vozPendiente = false;
    });

    /* Navegación de 4 pasos */
    var pasoActual = 2;
    var msgError = document.getElementById("msg-paso-error");
    var btnAtras = document.getElementById("btn-atras");
    var btnSiguiente = document.getElementById("btn-siguiente");
    var textoPaso = document.getElementById("texto-paso");
    var nombresPaso = ["1 Datos", "2 Experiencia", "3 Documentos", "4 Enviar"];

    function actualizarPasos() {
      for (var i = 1; i <= 4; i++) {
        document.getElementById("paso-" + i).hidden = i !== pasoActual;
        var ind = document.getElementById("paso-ind-" + i);
        ind.className = "step";
        ind.removeAttribute("aria-current");
        if (i < pasoActual) {
          ind.classList.add("step-done");
          ind.textContent = nombresPaso[i - 1] + " ✓";
        } else if (i === pasoActual) {
          ind.classList.add("step-current");
          ind.setAttribute("aria-current", "step");
          ind.textContent = nombresPaso[i - 1];
        } else {
          ind.textContent = nombresPaso[i - 1];
        }
      }

      textoPaso.innerHTML = "<strong>Paso " + pasoActual + " de 4</strong>";
      btnAtras.disabled = pasoActual === 1;
      btnSiguiente.textContent = pasoActual === 4 ? "Confirmar y enviar" : "Siguiente →";

      if (pasoActual === 4) {
        var resumen = document.getElementById("resumen-datos");
        resumen.innerHTML =
          "<dt>Nombre:</dt><dd>" + document.getElementById("p3-nombre").value + "</dd>" +
          "<dt>Teléfono:</dt><dd>" + document.getElementById("p3-telefono").value + "</dd>" +
          "<dt>Último puesto:</dt><dd>" + inputPuesto.value + "</dd>" +
          "<dt>Experiencia:</dt><dd>" + document.getElementById("p3-experiencia").value + "</dd>" +
          "<dt>Documentos:</dt><dd>" + document.getElementById("p3-documento").value + "</dd>";
      }
    }

    function validarPaso() {
      msgError.hidden = true;
      if (pasoActual === 1) {
        if (!document.getElementById("p3-nombre").value.trim() || !document.getElementById("p3-telefono").value.trim()) {
          msgError.textContent = "⚠ Completa tu nombre y teléfono antes de continuar.";
          msgError.hidden = false;
          return false;
        }
      }
      if (pasoActual === 2) {
        if (vozPendiente) {
          msgError.textContent = "⚠ Confirma o corrige el texto dictado antes de continuar.";
          msgError.hidden = false;
          return false;
        }
        if (!inputPuesto.value.trim()) {
          msgError.textContent = "⚠ Escribe o dicta tu último puesto de trabajo.";
          msgError.hidden = false;
          inputPuesto.focus();
          return false;
        }
        if (!document.getElementById("p3-experiencia").value) {
          msgError.textContent = "⚠ Selecciona tus años de experiencia.";
          msgError.hidden = false;
          document.getElementById("p3-experiencia").focus();
          return false;
        }
      }
      if (pasoActual === 3) {
        if (!document.getElementById("p3-documento").value) {
          msgError.textContent = "⚠ Selecciona una opción para tu hoja de vida.";
          msgError.hidden = false;
          document.getElementById("p3-documento").focus();
          return false;
        }
      }
      return true;
    }

    btnAtras.addEventListener("click", function () {
      if (pasoActual > 1) {
        pasoActual -= 1;
        msgError.hidden = true;
        actualizarPasos();
      }
    });

    btnSiguiente.addEventListener("click", function () {
      if (!validarPaso()) {
        return;
      }
      if (pasoActual < 4) {
        pasoActual += 1;
        actualizarPasos();
      } else {
        btnSiguiente.disabled = true;
        btnAtras.disabled = true;
        document.getElementById("panel-enviado").hidden = false;
      }
    });

    actualizarPasos();
  }
})();