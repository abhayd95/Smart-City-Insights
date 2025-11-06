// Request logger middleware
const logger = (req, res, next) => {
  const start = Date.now()

  // Log request
  console.log(`${new Date().toISOString()} - ${req.method} ${req.path}`)

  // Log response when finished
  res.on('finish', () => {
    const duration = Date.now() - start
    const statusColor =
      res.statusCode >= 500
        ? '\x1b[31m' // Red
        : res.statusCode >= 400
        ? '\x1b[33m' // Yellow
        : '\x1b[32m' // Green

    console.log(
      `${statusColor}${res.statusCode}\x1b[0m - ${req.method} ${req.path} - ${duration}ms`
    )
  })

  next()
}

module.exports = logger

