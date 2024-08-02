console.log('Initializing functionRequest.js...');

const blacklist = [
    'functionRequest.js',
    'websocketSlice.js',
    'studentsSlice.js',
    // add more modules that should not be checked
];

// Dynamically require all JS files in the features directory and its subdirectories
const context = require.context('../', true, /\.js$/);

let functionsMap = {};

// Load all functions from the desired modules; modules on the blacklist are ignored.
context.keys().forEach((key) => {
    try {
        const moduleName = key.replace(/^.*[\\/]/, ''); // extract the module name from the path
        if (!blacklist.includes(moduleName)) {
            const module = context(key);
            console.log(`Loading module: ${moduleName}`);
            Object.keys(module).forEach((exportedFunction) => {
                if (typeof module[exportedFunction] === 'function') {
                    functionsMap[exportedFunction] = module[exportedFunction];
                    console.log(`Registering function: ${exportedFunction}`);
                }
            });
        } else {
            console.log(`Skipping module on blacklist: ${moduleName}`);
        }
    } catch (e) {
        console.error(`Error loading module: ${key}`, e);
    }
});

/**
 * Checks if the requested functions exist in the loaded modules.
 * @param {Array} requestedFunctions - List of requested function names.
 * @returns {Object} - Object indicating whether each function exists.
 */
export const checkFunctionsExist = (requestedFunctions) => {
    console.log('Checking functions:', requestedFunctions);
    return requestedFunctions.reduce((acc, func) => {
        acc[func] = typeof functionsMap[func] === 'function';
        console.log(`Function ${func} exists: ${acc[func]}`);
        return acc;
    }, {});
};

console.log('functionRequest.js initialized successfully');
