/// <reference types="@types/node" />

import alchemy from "alchemy";
import { R2Bucket, Worker } from "alchemy/cloudflare";

const app = await alchemy("websocket-headers-test");

export const worker = await Worker("worker", {
  entrypoint: "src/worker.ts",
});

console.log(worker.url);

await app.finalize();
