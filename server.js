import express from "express";
import cors from "cors"

const app = express()
app.use(cors({
    origin: "*"
}))

app.get("/events", (req, res) => {
    // Set headers to keep the connection alive and tell the client we're sending event-stream data
    res.setHeader('Content-Type', 'text/event-stream'); // mandatory
    res.setHeader('Cache-Control', 'no-cache');
    res.setHeader('Connection', 'keep-alive');

    // Send an initial message
    res.write(`data: Connected to server\n\n`);

    // Simulate sending updates from the server
    let counter = 0;
    const intervalId = setInterval(() => {
        counter++;
        // Write the event stream format
        res.write(`data: Message ${counter}\n\n`);
    }, 2000);

    // When client closes connection, stop sending events
    req.on('close', () => {
        clearInterval(intervalId);
        res.end();
    });
})

app.get("/", (req, res) => {
    console.log(req)
    res.status(200).json({
        message: "Server running properly"
    })
})

app.listen(3000, () => {
    console.log("Server is runing on port 3000");
})