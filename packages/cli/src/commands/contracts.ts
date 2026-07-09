import { CONTRACT_TEMPLATES, getTemplate } from '@etherbranch/sdk-core';
import { requireClient } from '../client.js';
import { printError, ui } from '../ui.js';

/** List available smart-contract templates. */
export function listContracts(): void {
  console.log(ui.bold('Available contract templates\n'));
  for (const template of CONTRACT_TEMPLATES) {
    console.log(`${ui.brand(template.id)} ${ui.dim(`(${template.category})`)}`);
    console.log(`  ${template.description}`);
    console.log(ui.dim(`  standards: ${template.standards.join(', ')}`));
  }
}

export interface DeployOptions {
  chainId?: number;
  arg: string[];
}

/** Deploy a contract template through the EtherBranch API. */
export async function deployContract(templateId: string, options: DeployOptions): Promise<void> {
  const template = getTemplate(templateId);
  if (!template) {
    console.error(
      ui.error(`Unknown template "${templateId}". Run \`etherbranch contracts list\`.`),
    );
    process.exitCode = 1;
    return;
  }

  const args: Record<string, string> = {};
  for (const pair of options.arg ?? []) {
    const [key, ...rest] = pair.split('=');
    if (key) args[key] = rest.join('=');
  }

  const eb = requireClient();
  try {
    const contract = await eb.contracts.deploy({
      templateId,
      chainId: options.chainId,
      args,
    });
    console.log(ui.success(`Deployed ${template.name} at ${contract.address}`));
  } catch (error) {
    printError(error);
    process.exitCode = 1;
  }
}
