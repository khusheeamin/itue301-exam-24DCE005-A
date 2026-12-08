const NodeCache = require('node-cache');

const ttlSeconds = Number(process.env.CACHE_TTL_SECONDS) || 60;

const cache = new NodeCache({
  stdTTL: ttlSeconds,
  checkperiod: Math.max(ttlSeconds * 2, 60),
});

const DOCTORS_CACHE_KEY = 'doctors:all';

module.exports = {
  cache,
  DOCTORS_CACHE_KEY,
};
