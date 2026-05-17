const fs = require('fs');

function fixReactNode(file) {
    let text = fs.readFileSync(file, 'utf8');
    if (!text.includes("import React from 'react';") && text.includes("React.ReactNode")) {
        text = "import React from 'react';\n" + text;
        fs.writeFileSync(file, text);
    }
}

fixReactNode('src/components/Layout.tsx');
fixReactNode('src/pages/Settings.tsx');
fixReactNode('src/pages/Timetable.tsx');

let storeTs = fs.readFileSync('src/store/index.ts', 'utf8');
storeTs = storeTs.replace("state.records.filter(r => r.subjectId === subjectId && status !== 'cancelled');", "state.records.filter(r => r.subjectId === subjectId && r.status !== 'cancelled');");
storeTs = storeTs.replace("storage: idbStorage,", "storage: idbStorage as any,");
fs.writeFileSync('src/store/index.ts', storeTs);

