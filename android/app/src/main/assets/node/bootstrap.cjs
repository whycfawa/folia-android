'use strict';

require('./modHost.cjs').start().catch((error) => {
    try {
        require('node:fs').appendFileSync(
            require('node:path').join(process.env.FOLIA_DATA_DIR || '.', 'node.log'),
            `${new Date().toISOString()} fatal ${error instanceof Error ? error.stack : String(error)}\n`,
        );
    } catch {
        // Nothing else to do.
    }
});
