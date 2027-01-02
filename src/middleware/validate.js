export function validate(req, res, next) {
    const {title, city, date, capacity} = req.body
    const errors = []
    if (!title) errors.push("title is required")
    if (!city) errors.push("city is required")
    if (!isRealDate(date)) errors.push("date should be real")
    if (capacity <= 0) errors.push("capacity must be more than 0")
    if (errors.length > 0) {
        res.status(400).send({error:{status:400, msg:"validation failed", details: errors}})
        return
    }
    next()
}

function isRealDate(value) {
    if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
    const date = new Date(`${value}T00:00:00Z`);
    return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value;
}