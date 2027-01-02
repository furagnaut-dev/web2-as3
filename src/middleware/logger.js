export function logger(req, res, next) {
    const start = Date.now()
    const time = new Date().toISOString()
    res.on("finish", () => {
        const duration = Date.now() - start
        console.log(`[${time}] ${req.id.slice(0, 8)} ${req.method} ${req.originalUrl} ${res.statusCode} - ${duration}ms`)
    })
    next()
}