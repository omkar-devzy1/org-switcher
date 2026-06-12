function getCurrentOrg() {
  return process.env.CURRENT_ORG || null;
}

function switchOrg(orgName) {
  process.env.CURRENT_ORG = orgName;
  console.log(`Switched to org: ${orgName}`);
}

module.exports = { getCurrentOrg, switchOrg };
