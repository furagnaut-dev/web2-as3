const events = [{id: "1", title: "behbeh"}]
export function findAll(req, res) {
    res.status(200).send({"count": events.length, "data": {events}})
}
export function getEvent(req, res) {
    const event = events.find((event)=> event.id === req.params.id)
    if (event) {
        res.status(200).send({"data": {event}})
    } else {
        res.status(404).send({error: {status:404, msg:"not found"}})
    }
}
