const defaults = {
  tickets: 12000,
  consultasTicket: 2,
  tokensEntrada: 2500,
  tokensSalida: 600,
  tiempoActual: 12,
  tiempoIA: 8,
  costeHora: 22,
  latencia: 4
};

const matrixRows = [
  ["Coste inicial", "Bajo: permite piloto rápido con poca infraestructura.", "Medio: requiere configuración de servicios, permisos y observabilidad.", "API externa", "Para validar una hipótesis inicial es más rápida y barata."],
  ["Coste al escalar", "Alto e impredecible por uso intensivo de tokens y dependencia del proveedor.", "Más gobernable con cuotas, presupuestos, logs y políticas FinOps.", "Cloud gestionado", "Permite controlar consumo, trazabilidad y presupuestos por servicio."],
  ["Facilidad de implantación", "Alta: integración directa mediante API.", "Media: exige arquitectura, IAM, conectores y pruebas.", "API externa", "La simplicidad inicial favorece el piloto, no necesariamente producción."],
  ["Protección de datos", "Riesgo mayor si se envían tickets con PII fuera del perímetro gobernado.", "Mejor control con IAM, redes privadas, masking y auditoría.", "Cloud gestionado", "Reduce exposición y facilita políticas de mínimo privilegio."],
  ["Trazabilidad", "Limitada a logs del proveedor y de la integración propia.", "Alta con observabilidad centralizada, auditoría e historial por ticket.", "Cloud gestionado", "La actividad exige trazabilidad alta para producción."],
  ["Latencia", "Variable por red externa, carga y proveedor.", "Mejorable ubicando servicios cerca de CRM/ERP y RAG.", "Cloud gestionado", "Facilita cumplir el objetivo de latencia p95 cercana a 4 segundos."],
  ["Dependencia del proveedor", "Alta: modelo, precios y límites del proveedor externo.", "Media/alta: existe lock-in cloud, pero con más controles empresariales.", "Cloud gestionado", "El riesgo se gestiona mejor con abstracción, logs y portabilidad de datos."],
  ["Control técnico", "Bajo/medio: menor control sobre seguridad y operación del modelo.", "Alto: permite gobernanza, permisos, RAG, monitorización y fallback.", "Cloud gestionado", "La decisión no es solo IA, es arquitectura operable y auditable."]
];

const raidRows = [
  ["Riesgo", "Fuga de datos personales o prompt injection al procesar tickets.", "Alto: impacto legal, reputacional y operativo.", "Minimización de datos, masking de PII, validación de salidas, menor privilegio y revisión humana."],
  ["Supuesto", "El tiempo esperado con IA baja de 12 a 8 minutos por ticket.", "Medio: si no se cumple, el ahorro bruto disminuye.", "Validar en piloto con métricas reales antes de escalar."],
  ["Incidencia", "Parte de la base documental puede estar obsoleta o duplicada.", "Alto: el RAG puede recuperar información incorrecta.", "Curar documentos, versionar fuentes, asignar propietarios y medir calidad de respuestas."],
  ["Dependencia", "Disponibilidad de CRM/ERP, proveedor cloud, GitHub Pages y equipo humano de soporte.", "Medio/alto: una caída afecta operación y publicación.", "Definir SLA, fallback manual, documentación operativa y responsables técnicos."],
];

function n(id) {
  const value = Number(document.getElementById(id).value);
  return Number.isFinite(value) ? value : 0;
}

function fmt(value) {
  return new Intl.NumberFormat("es-ES", { maximumFractionDigits: 2 }).format(value);
}

function money(value) {
  return new Intl.NumberFormat("es-ES", { style: "currency", currency: "EUR" }).format(value);
}

function getInputs() {
  return {
    tickets: n("tickets"),
    consultasTicket: n("consultasTicket"),
    tokensEntrada: n("tokensEntrada"),
    tokensSalida: n("tokensSalida"),
    tiempoActual: n("tiempoActual"),
    tiempoIA: n("tiempoIA"),
    costeHora: n("costeHora"),
    latencia: n("latencia")
  };
}

function calcular(data = getInputs()) {
  const consultasMensuales = data.tickets * data.consultasTicket;
  const tokensEntradaMensuales = consultasMensuales * data.tokensEntrada;
  const tokensSalidaMensuales = consultasMensuales * data.tokensSalida;
  const tiempoAhorrado = data.tiempoActual - data.tiempoIA;
  const minutosAhorrados = data.tickets * tiempoAhorrado;
  const horasAhorradas = minutosAhorrados / 60;
  const ahorroBruto = horasAhorradas * data.costeHora;
  return { consultasMensuales, tokensEntradaMensuales, tokensSalidaMensuales, tiempoAhorrado, minutosAhorrados, horasAhorradas, ahorroBruto };
}

function renderCalculos() {
  const data = getInputs();
  const r = calcular(data);
  document.getElementById("outConsultas").textContent = fmt(r.consultasMensuales);
  document.getElementById("outTokensIn").textContent = fmt(r.tokensEntradaMensuales);
  document.getElementById("outTokensOut").textContent = fmt(r.tokensSalidaMensuales);
  document.getElementById("outHoras").textContent = fmt(r.horasAhorradas);
  document.getElementById("outAhorro").textContent = money(r.ahorroBruto);

  const rows = [
    ["Consultas mensuales", "tickets mensuales × consultas por ticket", fmt(r.consultasMensuales)],
    ["Tokens de entrada mensuales", "consultas mensuales × tokens entrada por consulta", fmt(r.tokensEntradaMensuales)],
    ["Tokens de salida mensuales", "consultas mensuales × tokens salida por consulta", fmt(r.tokensSalidaMensuales)],
    ["Tiempo ahorrado por ticket", "tiempo actual - tiempo esperado", `${fmt(r.tiempoAhorrado)} min/ticket`],
    ["Minutos ahorrados al mes", "tickets mensuales × minutos ahorrados", `${fmt(r.minutosAhorrados)} min/mes`],
    ["Horas ahorradas al mes", "minutos ahorrados ÷ 60", `${fmt(r.horasAhorradas)} h/mes`],
    ["Ahorro humano bruto", "horas ahorradas × coste hora soporte", money(r.ahorroBruto)]
  ];
  document.getElementById("tablaCalculos").innerHTML = rows.map(row => `<tr>${row.map(cell => `<td>${cell}</td>`).join("")}</tr>`).join("");

  const warning = document.getElementById("validationMessage");
  warning.textContent = r.tiempoAhorrado < 0 ? "Revisa los tiempos: el tiempo esperado con IA es mayor que el tiempo actual." : "";
  generarResumen();
}

function renderMatriz() {
  document.getElementById("tablaMatriz").innerHTML = matrixRows.map(row => `<tr>${row.map(cell => `<td>${cell}</td>`).join("")}</tr>`).join("");
}

function renderRaid() {
  document.getElementById("tablaRaid").innerHTML = raidRows.map(row => `<tr>${row.map(cell => `<td>${cell}</td>`).join("")}</tr>`).join("");
}

function generarResumen() {
  const data = getInputs();
  const r = calcular(data);
  const summary = `Entrega M4-S26 - Javier Jimenez\n\nDatos usados: ${fmt(data.tickets)} tickets/mes, ${fmt(data.consultasTicket)} consultas IA por ticket, ${fmt(data.tokensEntrada)} tokens de entrada y ${fmt(data.tokensSalida)} tokens de salida por consulta.\n\nResultados: ${fmt(r.consultasMensuales)} consultas mensuales, ${fmt(r.tokensEntradaMensuales)} tokens de entrada/mes y ${fmt(r.tokensSalidaMensuales)} tokens de salida/mes. El tiempo ahorrado estimado es de ${fmt(r.tiempoAhorrado)} min/ticket, equivalente a ${fmt(r.horasAhorradas)} horas/mes y ${money(r.ahorroBruto)} de ahorro humano bruto.\n\nComparación: la API externa es más rápida para un piloto, pero la plataforma cloud gestionada ofrece mejor trazabilidad, control de permisos, observabilidad, gobierno de datos y capacidad de aplicar RAG con documentación interna.\n\nDecisión: recomiendo plataforma cloud gestionada con patrón RAG asistido y revisión humana obligatoria.\n\nRiesgo principal: fuga de PII, prompt injection o alucinaciones operativas por documentación interna de baja calidad.\n\nControles: masking de datos personales, mínimo privilegio, logs centralizados, cuotas de tokens, evaluación continua, validación de salidas y fallback humano.\n\nMétrica de éxito: reducir el tiempo medio de 12 a 8 minutos por ticket manteniendo revisión humana y sin incidentes de privacidad.`;
  document.getElementById("summary").value = summary;
}

function resetDefaults() {
  Object.entries(defaults).forEach(([id, value]) => document.getElementById(id).value = value);
  renderCalculos();
}

document.getElementById("btnCalcular").addEventListener("click", renderCalculos);
document.getElementById("btnReset").addEventListener("click", resetDefaults);
document.getElementById("btnResumen").addEventListener("click", generarResumen);
document.getElementById("btnCopiar").addEventListener("click", async () => {
  const text = document.getElementById("summary").value;
  try {
    await navigator.clipboard.writeText(text);
    document.getElementById("validationMessage").textContent = "Resumen copiado al portapapeles.";
  } catch (error) {
    document.getElementById("validationMessage").textContent = "No se pudo copiar automáticamente. Selecciona el texto y cópialo manualmente.";
  }
});

document.querySelectorAll("input").forEach(input => input.addEventListener("input", renderCalculos));
renderMatriz();
renderRaid();
renderCalculos();
