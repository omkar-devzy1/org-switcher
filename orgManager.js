const orgs = [];

function addOrg(name, token) {
  orgs.push({ name, token });
  console.log(`Org added: ${name}`);
}

function listOrgs() {
  return orgs.map((o) => o.name);
}

function getOrgToken(name) {
  const org = orgs.find((o) => o.name === name);
  return org ? org.token : null;
}

function removeOrg(name) {
  const idx = orgs.findIndex((o) => o.name === name);
  if (idx !== -1) orgs.splice(idx, 1);
}

module.exports = { addOrg, listOrgs, getOrgToken, removeOrg };
