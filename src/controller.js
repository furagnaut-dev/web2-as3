import * as Events from "./events.model.js"
export async function findAll(req, res) {
    const events = await Events.findAll()
    res.status(200).send({"count": events.length, "data": events})
}
export async function getEvent(req, res) {
    const event = await Events.findById(req.params.id)
    if (event) {
        res.status(200).send({"data": event})
    } else {
        res.status(404).send({error: {status:404, msg:"not found"}})
    }
}

export async function postEvent(req, res) {
    const {title, city, date, capacity} = req.body
    const result = await Events.add(title, city, date, capacity)
    res.status(201).send({data: result})
}

export async function putEvent(req, res) {
    const {title, city, date, capacity} = req.body
    const result = await Events.update(req.params.id, title, city, date, capacity)
    if (result) {
        res.status(200).send({data: result})
    } else {
        res.status(404).send({error:{status:404, msg:"not found"}})
    }
}

export async function patchEvent(req, res) {
    const old = await Events.findById(req.params.id)
    if (!old) {
        res.status(404).send({error: {status:404, msg: "not found"}})
        return
    }
    const merged = {...old, ...req.body}
    const result = await Events.update(req.params.id, merged.title, merged.city, 
        merged.date, merged.capacity)
    res.status(200).send({data: result})
}

export async function deleteEvent(req, res) {
    const deletedEvent = await Events.del(req.params.id)
    res.status(204).send({data: deletedEvent})
}
