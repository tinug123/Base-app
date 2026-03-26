const config = {
  // Development Configuration
  DEV: {
    ApiURL: "http://localhost:3888",
   },

  // QA Configuration
  QA: {
    ApiURL: "http://192.168.1.16:86",
   },
  // UAT Configuration
  UAT: {
    ApiURL: "http://172.16.17.85:1080",
   },
};

// Enable a specific environment by uncommenting one of the following lines
const currentConfig = config.DEV;
// const currentConfig = config.QA;
//const currentConfig = config.UAT;

module.exports = currentConfig;
