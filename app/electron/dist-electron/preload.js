"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const electron_1 = require("electron");
// expose safe APIs here if needed
electron_1.contextBridge.exposeInMainWorld('api', { ping: () => 'pong' });
