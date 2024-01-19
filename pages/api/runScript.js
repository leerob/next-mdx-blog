import { execSync } from 'child_process';
import fs from 'fs';
import path from 'path';


export default function handler(req, res) {
  try {
    execSync('venv/bin/python3 -m pip install bin/garmin_utilities-0.1-py3-none-any.whl');
    const stdout = execSync('venv/bin/python3 -m garminutils.utils activities');
    fs.writeFileSync(path.join(process.cwd(), 'data.json'), stdout);
    console.log('The file has been saved!');
    res.status(200).json({ message: 'Script ran successfully', data: stdout.toString() });
  } catch (error) {
    console.error(`exec error: ${error}`);
    console.log('Error: ', error)
    res.status(500).json({ error: 'Failed to run script' });
  }
}