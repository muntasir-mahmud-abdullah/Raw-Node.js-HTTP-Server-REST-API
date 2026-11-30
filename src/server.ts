// import "dotenv/config";
import { createServer, IncomingMessage, Server, ServerResponse } from "node:http";
import routeHandler from "./routes/routeHandler";
import config from "./config";



const server: Server = createServer((req: IncomingMessage,res: ServerResponse) => {
    routeHandler(req,res);
});

server.listen(config.port,()=>{
    console.log(`Server is running on port: ${config.port} successfully`)
})