const config = {
  defaultOrg: process.env.DEFAULT_ORG || null,
  timeout: parseInt(process.env.ORG_SWITCH_TIMEOUT || "3000"),
  retries: parseInt(process.env.ORG_SWITCH_RETRIES || "3"),
  logSwitches: process.env.LOG_ORG_SWITCHES === "true",
};

module.exports = config;
