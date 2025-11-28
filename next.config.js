const { PHASE_DEVELOPEMENT_SERVER } = require("next/constants");

module.exports = (phase) => {
  if ((phase = PHASE_DEVELOPEMENT_SERVER)) {
    return {
      env: {
        mongodb_username: "tintan",
        mongodb_password: "password",
        mongodb_clustername: "cluster0",
        mongodb_database: "my-site",
      },
    };
  }
};
