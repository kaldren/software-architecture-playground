import { runCli } from "./adapters/cli-adapter.ts";
import { buildApp } from "./build-app.ts";

const { orders } = await buildApp();
console.log(await runCli(process.argv.slice(2), orders));
