const STORAGE_KEY = "sistemaEventos";

function loadData() {
  const stored = localStorage.getItem(STORAGE_KEY);
  if (stored) {
    return JSON.parse(stored);
  } else {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(initialData));
    return initialData;
  }
}

function saveData(data) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

function getEventos() {
  return loadData().eventos;
}

function getParticipantes() {
  return loadData().participantes;
}

function getParticipantesPorEvento(eventoId) {
  const data = loadData();
  return data.participantes.filter(p => p.eventoId === Number(eventoId));
}

function agregarParticipante(participante) {
  const data = loadData();
  const nuevoId = data.participantes.length
    ? Math.max(...data.participantes.map(p => p.id)) + 1
    : 1;
  participante.id = nuevoId;
  data.participantes.push(participante);
  saveData(data);
}

function contarPorTipo(eventoId, tipo) {
  return getParticipantesPorEvento(eventoId).filter(p => p.tipo === tipo).length;
}
