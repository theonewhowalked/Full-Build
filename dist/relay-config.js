// relay-config.js - Relay configuration for injectables injection

const relayConfig = {
  host: 'localhost',
  port: 3000,
  whitelistedSkills: ['skills'],
  enableMemoryInjection: true,
  persistence: {
    backgroundReview: true,
    crossSession: true
  }
};

module.exports = relayConfig;
