/**
 * @etherbranch/cli
 *
 * Programmatic entry point for the EtherBranch CLI. Most users invoke the
 * `etherbranch` binary directly; these exports enable embedding in other tools.
 */
export { doctor } from './commands/doctor.js';
export { init, type InitOptions } from './commands/init.js';
export { login, type LoginOptions } from './commands/login.js';
export { listContracts, deployContract, type DeployOptions } from './commands/contracts.js';
export { readConfig, writeConfig, resolveApiKey, type CliConfig } from './config.js';
