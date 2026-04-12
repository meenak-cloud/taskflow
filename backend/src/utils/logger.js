const isDev = process.env.NODE_ENV !== 'production';

function timestamp() {
  return new Date().toISOString();
}

const logger = {
  info: (msg, ...args) => {
    if (isDev) console.log(`[${timestamp()}] INFO  ${msg}`, ...args);
  },
  warn: (msg, ...args) => {
    console.warn(`[${timestamp()}] WARN  ${msg}`, ...args);
  },
  error: (msg, ...args) => {
    console.error(`[${timestamp()}] ERROR ${msg}`, ...args);
  },
  request: (req, res, next) => {
    if (isDev) {
      const start = Date.now();
      res.on('finish', () => {
        console.log(
          `[${timestamp()}] ${req.method} ${req.originalUrl} → ${res.statusCode} (${Date.now() - start}ms)`
        );
      });
    }
    next();
  },
};

module.exports = logger;
