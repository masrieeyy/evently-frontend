import data from "../db.json" assert { type: "json" };

export default function handler(req, res) {
  const { url, method } = req;

  // extract main route like /api/events -> "events"
  const path = url.split("?")[0].replace("/api/", "").toLowerCase();

  // ---- EVENTS ----
  if (path === "events") {
    if (method === "GET") return res.status(200).json(data.events);
    if (method === "POST") {
      const body = req.body;
      const newEvent = { id: Date.now().toString(), ...body, attendees: [] };
      data.events.push(newEvent);
      return res.status(201).json(newEvent);
    }
  }

  // ---- USERS ----
  if (path === "users") {
    if (method === "GET") return res.status(200).json(data.users);
    if (method === "POST") {
      const body = req.body;
      const newUser = { id: Date.now().toString(), ...body };
      data.users.push(newUser);
      return res.status(201).json(newUser);
    }
  }

  // ---- VENUES ----
  if (path === "venues") {
    if (method === "GET") return res.status(200).json(data.venues);
  }

  return res.status(404).json({ message: "Not found" });
}
