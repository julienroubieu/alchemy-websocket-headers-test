import type { worker } from "../alchemy.run.ts";

export default {
  async fetch(request: Request, env: typeof worker.Env, ctx: ExecutionContext): Promise<Response> {
    // Print headers
    console.log(request.headers);
    return new Response("Unauthorized", { status: 401 });
  },
};
