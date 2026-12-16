import type { Reporter } from '@playwright/test/reporter';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { createRequire } from 'node:module';


interface AllureReporterOptions {
    reportPath: string;
}

export default class AllureHtmlReporter implements Reporter {
    private readonly reportPath: string;

    constructor(options: AllureReporterOptions) {
        this.reportPath = options.reportPath;
    }

    async onExit(): Promise<void> {
        const resultsDir = path.join(this.reportPath, 'allure-results');
        const finalReportDir = path.join(this.reportPath, 'allure-report');

        if (!fs.existsSync(resultsDir)) {
            console.warn('[Allure] No results directory found.');
            return;
        }

        const tempRoot = fs.mkdtempSync(
            path.join(os.tmpdir(), 'playwright-allure-')
        );

        const tempReportDir = path.join(tempRoot, 'allure-report');

        try {
            console.log('[Allure] Generating HTML report...');

            await this.generateReport(resultsDir, tempReportDir);

            // Allure 3 may generate the Awesome dashboard
            // inside a nested directory.
            const rootIndex = path.join(tempReportDir, 'index.html');
            const awesomeIndex = path.join(
                tempReportDir,
                'awesome',
                'index.html'
            );

            if (
                !fs.existsSync(rootIndex) &&
                !fs.existsSync(awesomeIndex)
            ) {
                throw new Error(
                    'Generated report does not contain index.html'
                );
            }

            // Publish only after generation succeeds.
            fs.rmSync(finalReportDir, {
                recursive: true,
                force: true
            });

            fs.cpSync(tempReportDir, finalReportDir, {
                recursive: true
            });

            console.log(
                `[Allure] HTML report generated: ${finalReportDir}`
            );

        } catch (error) {
            console.error('[Allure] Report generation failed:', error);

        } finally {
            fs.rmSync(tempRoot, {
                recursive: true,
                force: true
            });
        }
    }

    private generateReport(
        resultsDir: string,
        outputDir: string
    ): Promise<void> {
        return new Promise((resolve, reject) => {

            const packagePath = path.join(
                process.cwd(),
                'node_modules',
                'allure',
                'package.json'
            );

            if (!fs.existsSync(packagePath)) {
                reject(new Error(
                    'Allure CLI is not installed locally.'
                ));
                return;
            }

            const allurePackage = JSON.parse(
                fs.readFileSync(packagePath, 'utf8')
            );

            const binPath =
                typeof allurePackage.bin === 'string'
                    ? allurePackage.bin
                    : allurePackage.bin?.allure;

            if (!binPath) {
                reject(new Error(
                    'Allure CLI entry point was not found.'
                ));
                return;
            }

            const allureCliPath = path.resolve(
                path.dirname(packagePath),
                binPath
            );

            if (!fs.existsSync(allureCliPath)) {
                reject(new Error(
                    `Allure CLI file does not exist: ${allureCliPath}`
                ));
                return;
            }

            const child = spawn(
                process.execPath,
                [
                    allureCliPath,
                    'generate',
                    resultsDir,
                    '-o',
                    outputDir
                ],
                {
                    cwd: process.cwd(),
                    shell: false,
                    stdio: 'inherit',
                    windowsHide: true
                }
            );

            child.once('error', reject);

            child.once('close', code => {
                if (code === 0) {
                    resolve();
                } else {
                    reject(
                        new Error(`Allure CLI exited with code ${code}`)
                    );
                }
            });

        });
    }
}