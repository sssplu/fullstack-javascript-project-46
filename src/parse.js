import path from 'node:path';
import fs from 'node:fs';

const parsers = {
    '.json': (content) => JSON.parse(content)
}

export default (filepath) => {
    const normalisedPath = path.resolve(filepath);
    const content = fs.readFileSync(normalisedPath, 'utf8');

    if (content === '') {
        throw new Error (`Empty file: ${normalisedPath}`);
    }

    const extension = path.extname(normalisedPath);
    const parser = parsers[extension];

    if (!parser) {
        throw new Error (`Unsupported extension: ${extension}`);
    }

    return parser(content);
};