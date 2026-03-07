// Real-time log broadcaster via SSE
const clients = new Set();

function log(level, msg) {
  const entry = { time: new Date().toISOString().substr(11, 12), level, msg };
  console.log(`[${entry.time}] [${level}] ${msg}`);
  // Broadcast to all SSE clients
  for (const res of clients) {
    try { res.write(`data: ${JSON.stringify(entry)}\n\n`); }
    catch (_) { clients.delete(res); }
  }
}

function addClient(res) {
  clients.add(res);
  res.on('close', () => clients.delete(res));
}

module.exports = {
  info: (msg) => log('INFO', msg),
  warn: (msg) => log('WARN', msg),
  error: (msg) => log('ERROR', msg),
  ok: (msg) => log('OK', msg),
  addClient
};
