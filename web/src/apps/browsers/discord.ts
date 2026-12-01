// SPDX-License-Identifier: MIT
// Discord: Discord's web client (discord.com/app) in Debian's Chromium as a
// window of its own (--app: no tabs or address bar) on the page's Wayland
// desktop, with Chromium's setup (chromium.ts). Discord ships its Electron
// desktop client for x86-64 Linux only, which here would run on box64; its
// web client is the same app. Its own profile (--user-data-dir) keeps its
// sign-in apart from the Chromium app's.
import type { TerminalApp } from "../types.ts";
import chromium from "./chromium.ts";

export default {
	id: "discord",
	title: "Discord",
	desc: "Discord's web client in a window of its own (installs Chromium)",
	// A speech bubble with two eyes (crafted, not Discord's mark).
	icon: { svg: '<path d="M4 5h16a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1h-9l-5 4v-4H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1Z"/><circle cx="9" cy="11" r="1.5" fill="#fff"/><circle cx="15" cy="11" r="1.5" fill="#fff"/>' },
	colors: ["#5865f2", "#1e1f22"],
	needs: { net: true, wayland: true },
	// Chromium names an --app window chrome-<host>__<path>-<profile> (unverified here).
	waylandIds: ["chrome-discord.com__app-Default"],
	packages: chromium.packages,
	commands: [
		"dbus-run-session -- chromium --app=https://discord.com/app --user-data-dir=$HOME/.config/discord-web --no-first-run --no-default-browser-check --disable-background-networking",
	],
} satisfies TerminalApp;
