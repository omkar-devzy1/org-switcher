const history = [];

function recordSwitch(fromOrg, toOrg) {
  history.push({ fromOrg, toOrg, timestamp: new Date().toISOString() });
}

function getHistory() {
  return [...history];
}

function getLastSwitch() {
  return history.length ? history[history.length - 1] : null;
}

function clearHistory() {
  history.length = 0;
}

module.exports = { recordSwitch, getHistory, getLastSwitch, clearHistory };
