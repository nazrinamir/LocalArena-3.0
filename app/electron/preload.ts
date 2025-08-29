import { contextBridge } from 'electron';
// expose safe APIs here if needed
contextBridge.exposeInMainWorld('api', { ping: () => 'pong' });