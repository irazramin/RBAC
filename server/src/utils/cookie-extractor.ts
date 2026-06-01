import type { Request } from "express";
export const cookieExtractor = (req: Request) => {
    return req?.cookies?.access_token ?? null;
};