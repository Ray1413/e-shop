import os from "node:os";
import { serve } from "@hono/node-server";
import app from "@/app";
import { OPENAPI_UI_PATH, OPENAPI_SCALAR_PATH } from "@/lib/utils/setupOpenapi";

const envPort = parseInt(process.env.PROT || "");
const port = isNaN(envPort) ? 8002 : envPort;
const server = serve(
  {
    fetch: app.fetch,
    port,
  },
  (info) => {
    // https://github.com/remix-run/react-router/blob/main/packages/react-router-serve/cli.ts
    const address = Object.values(os.networkInterfaces())
      .flat()
      .find((ip) => String(ip?.family).includes("4") && !ip?.internal)?.address;

    if (!address) {
      console.log(`\nServer is running on http://localhost:${info.port}`);
    } else {
      console.log(
        `\nServer is running on http://localhost:${info.port} (http://${address}:${info.port})`,
      );
    }
    console.log(`OpenApi ui: http://localhost:${info.port}${OPENAPI_UI_PATH}`);
    console.log(`OpenApi scalar: http://localhost:${info.port}${OPENAPI_SCALAR_PATH}\n`);
  },
);

// graceful shutdown
["SIGINT", "SIGTERM"].forEach((signal) => {
  process.once(signal, () => {
    console.log(`\n** Received signal: ${signal}`);
    console.log("** Stopping the server");
    server.close((err) => {
      console.log("** Server stopped\n");
      //Cleanup

      if (err) {
        console.error(err);
        process.exit(1);
      }
      process.exit(0);
    });
  });
});
