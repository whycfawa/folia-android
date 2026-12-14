'use strict';

const fs = require('node:fs');
const path = require('node:path');

// Android's Node is not Electron: it cannot read an .asar through require(). Source mods whose
// dependencies are packed as deps.<hash>.asar are unpacked into a real directory before the main
// entry is loaded, and the entry's archive path is rewritten to that directory.

const HEADER_PROBE_BYTES = 16;
const COPY_CHUNK_BYTES = 1024 * 1024;

const safeChild = (root, relative) => {
    const target = path.resolve(root, relative);
    const prefix = path.resolve(root) + path.sep;
    if (target !== path.resolve(root) && !target.startsWith(prefix)) {
        throw new Error(`asar path escapes the archive: ${relative}`);
    }
    return target;
};

const copyRange = (fd, target, start, size) => {
    fs.mkdirSync(path.dirname(target), { recursive: true });
    const out = fs.openSync(target, 'w');
    try {
        let left = size;
        let offset = start;
        const buffer = Buffer.allocUnsafe(Math.min(COPY_CHUNK_BYTES, Math.max(size, 1)));
        while (left > 0) {
            const want = Math.min(buffer.length, left);
            const read = fs.readSync(fd, buffer, 0, want, offset);
            if (read <= 0) throw new Error(`asar file ended early: ${target}`);
            fs.writeSync(out, buffer, 0, read);
            offset += read;
            left -= read;
        }
    } finally {
        fs.closeSync(out);
    }
};

const walk = (fd, dataStart, files, root, relative, unpackedRoot, counter) => {
    for (const [name, entry] of Object.entries(files || {})) {
        if (!entry || typeof entry !== 'object') continue;
        const childRelative = relative ? path.join(relative, name) : name;
        if (entry.files && typeof entry.files === 'object') {
            fs.mkdirSync(safeChild(root, childRelative), { recursive: true });
            walk(fd, dataStart, entry.files, root, childRelative, unpackedRoot, counter);
            continue;
        }
        if (typeof entry.link === 'string') continue;
        const target = safeChild(root, childRelative);
        if (entry.unpacked === true) {
            const source = safeChild(unpackedRoot, childRelative);
            if (!fs.existsSync(source)) throw new Error(`asar unpacked file is missing: ${childRelative}`);
            fs.mkdirSync(path.dirname(target), { recursive: true });
            fs.copyFileSync(source, target);
            counter.files += 1;
            continue;
        }
        const size = Number(entry.size);
        const offset = Number(entry.offset);
        if (!Number.isFinite(size) || !Number.isFinite(offset) || size < 0 || offset < 0) {
            throw new Error(`asar entry has no usable offset: ${childRelative}`);
        }
        copyRange(fd, target, dataStart + offset, size);
        counter.files += 1;
    }
};

/**
 * Unpacks `asarPath` into `outDir`. Returns `{ files }`.
 * The archive layout is the one Electron writes: a 16-byte pickle prefix, the JSON header, then
 * the file bytes; `entry.offset` is relative to the end of the prefix + header.
 */
const extractAsar = (asarPath, outDir) => {
    const fd = fs.openSync(asarPath, 'r');
    try {
        const probe = Buffer.alloc(HEADER_PROBE_BYTES);
        fs.readSync(fd, probe, 0, HEADER_PROBE_BYTES, 0);
        const headerSize = probe.readUInt32LE(4);
        if (!Number.isFinite(headerSize) || headerSize < 8 || headerSize > 64 * 1024 * 1024) {
            throw new Error(`asar header is not readable: ${asarPath}`);
        }
        const jsonSize = headerSize - 8;
        const headerBuffer = Buffer.alloc(jsonSize);
        fs.readSync(fd, headerBuffer, 0, jsonSize, HEADER_PROBE_BYTES);
        const header = JSON.parse(headerBuffer.toString('utf8'));
        const dataStart = 8 + headerSize;
        fs.mkdirSync(outDir, { recursive: true });
        const counter = { files: 0 };
        walk(fd, dataStart, header.files, outDir, '', `${asarPath}.unpacked`, counter);
        return counter;
    } finally {
        fs.closeSync(fd);
    }
};

module.exports = { extractAsar };
