import { ServerResponse } from "http";

export const sendResponse = (
    res: ServerResponse,
    statuscode: number,
    success: boolean,
    message: string,
    data?: any

) => {
    const response = {success,message, data};
        res.writeHead(statuscode,{ "Content-Type": "application/json" });
    res.end(
      JSON.stringify(response),
    );
}