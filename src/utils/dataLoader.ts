import fs from 'fs';
import path from 'path';

export function loadFirstData(relativePath: string): any {
  const dataFilePath = path.join(process.cwd(), ...relativePath.split('/'));
  const dataArr = JSON.parse(fs.readFileSync(dataFilePath, 'utf-8'));
  return dataArr[0];
}
