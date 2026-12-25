import { Req } from "@nestjs/common";
import { Request } from "express";
import { UAParser } from "ua-parser-js";

export class GetUserHostInfo {
    getUserHostInfo(@Req()req: Request): any{
        const ua = (req.headers["user-agent"])?.toString() || "";
        const parser = new UAParser();
        parser.setUA(ua);  
        parser.getBrowser();
        parser.getDevice();
        parser.getEngine();
        parser.getCPU();
        parser.getEngine();
        parser.getOS();
        const result = parser.getResult();
        return result;
    }
}