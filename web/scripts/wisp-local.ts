// SPDX-License-Identifier: MIT
// A Wisp server on this machine (127.0.0.1 only) for the dev page: the
// guest's TCP and UDP leave from here, not through the public proxy. The
// public one carries no UDP, so WebRTC (Discord's voice and video) cannot
// connect through it; this one does (wisp-js allows UDP streams).
//   node web/scripts/wisp-local.ts            # ws://127.0.0.1:6001/
//   KW_WISP=ws://127.0.0.1:6001/ pnpm dev     # the page uses it by default
// (or open the page with ?wisp=ws://127.0.0.1:6001/)
import http from "node:http";
import { server as wisp } from "@mercuryworkshop/wisp-js/server";

const port = Number(process.env.WISP_PORT ?? 6001);
wisp.options.allow_udp_streams = true;

const srv = http.createServer((_req, res) => res.end("unkernel local wisp\n"));
srv.on("upgrade", (req, socket, head) => wisp.routeRequest(req, socket, head));
srv.listen(port, "127.0.0.1", () => console.log(`wisp: ws://127.0.0.1:${port}/ (TCP + UDP)`));
