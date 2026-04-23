# SSE - Server Sent Events
- I learned about SSE which is a one way connection from client to server.
- Once the connection is made server can send data whenever new data is available.
- Because of this nature it is also called a push communication protocol.
- The usage is very simple (similar to Websocket) and the setup on the server side requries 3 header configuration.
```
    res.setHeader('Content-Type', 'text/event-stream'); // mandatory for identifying as SSE stream (parsing, other features of SSE on the browser side is applied by this)
    res.setHeader('Cache-Control', 'no-cache'); // This for proxies as they may store the cache connection
    res.setHeader('Connection', 'keep-alive'); // This is so that the connection stays alive and not end it like a one time req-res
```