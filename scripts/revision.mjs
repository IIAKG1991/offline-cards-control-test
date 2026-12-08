import {execFileSync} from 'node:child_process';
import {resolve} from 'node:path';
export const sha=execFileSync('git',['rev-parse','HEAD'],{encoding:'utf8'}).trim();
export const root=resolve('artifacts','offline-cards',sha);
