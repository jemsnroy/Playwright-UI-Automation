import fs from 'node:fs';
import path from 'node:path';

interface CleanupOptions {
  retentionDays?: number;
  currentReportPath?: string;
  dryRun?: boolean;
}

export function cleanupOldReports(
  reportsDirectory: string,
  options: CleanupOptions = {}
): void {
  const {
    retentionDays = 7,
    currentReportPath,
    dryRun = false
  } = options;

  if (!Number.isFinite(retentionDays) || retentionDays <= 0) {
    console.warn('[Report Cleanup] Invalid retention period.');
    return;
  }

  const cutoffTime = Date.now() - retentionDays * 24 * 60 * 60 * 1000;
  const root = path.resolve(reportsDirectory);
  const activePath = currentReportPath
    ? path.resolve(currentReportPath)
    : undefined;

  const log = (message: string) =>
    console.log(`[Report Cleanup] ${message}`);

  try {
    if (!fs.existsSync(root)) {
      return;
    }

    if (!fs.lstatSync(root).isDirectory()) {
      log('Reports path is not a directory. Skipping cleanup.');
      return;
    }

    for (const dateEntry of fs.readdirSync(root, {
      withFileTypes: true
    })) {
      if (!dateEntry.isDirectory() ||
          !/^\d{4}-\d{2}-\d{2}$/.test(dateEntry.name)) {
        continue;
      }

      const datePath = path.join(root, dateEntry.name);

      try {
        for (const timeEntry of fs.readdirSync(datePath, {
          withFileTypes: true
        })) {
          if (!timeEntry.isDirectory() ||
              !/^\d{2}-\d{2}-\d{2}-\d{3}$/.test(timeEntry.name)) {
            continue;
          }

          const executionPath = path.join(datePath, timeEntry.name);

          if (executionPath === activePath) {
            continue;
          }

          const [year, month, day] =
            dateEntry.name.split('-').map(Number);

          const [hour, minute, second, millisecond] =
            timeEntry.name.split('-').map(Number);

          const executionDate = new Date(
            year, month - 1, day,
            hour, minute, second, millisecond
          );

          // Reject invalid or normalized calendar dates.
          if (
            executionDate.getFullYear() !== year ||
            executionDate.getMonth() !== month - 1 ||
            executionDate.getDate() !== day ||
            executionDate.getHours() !== hour ||
            executionDate.getMinutes() !== minute ||
            executionDate.getSeconds() !== second
          ) {
            continue;
          }

          if (executionDate.getTime() >= cutoffTime) {
            continue;
          }

          if (dryRun) {
            log(`[DRY RUN] Would delete: ${executionPath}`);
          } else {
            fs.rmSync(executionPath, {
              recursive: true,
              force: true
            });

            log(`Deleted: ${executionPath}`);
          }
        }

        // Remove empty date directories.
        if (!dryRun && fs.readdirSync(datePath).length === 0) {
          fs.rmdirSync(datePath);
          log(`Removed empty date folder: ${datePath}`);
        }

      } catch (error) {
        console.warn(
          `[Report Cleanup] Failed to process ${datePath}:`,
          error
        );
      }
    }

  } catch (error) {
    console.warn('[Report Cleanup] Cleanup failed:', error);
  }
}