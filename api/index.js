import path from 'node:path';
import { LocalJsonStore } from '../src/db/localStore.js';
import { createAppServer } from '../server.js';

const dbPath = process.env.REOIL_DB_PATH || path.join('/tmp', 'reoil-db.json');
const store = new LocalJsonStore(dbPath);
const appServer = createAppServer(store);

export default function handler(req, res) {
  appServer.emit('request', req, res);
}
