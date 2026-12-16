import {
  epic,
  feature,
  story,
  severity,
  tag,
  owner,
  description
} from 'allure-js-commons';

// Allowed Allure severity levels
export type AllureSeverity =
  | 'blocker'
  | 'critical'
  | 'normal'
  | 'minor'
  | 'trivial';

// Metadata contract
export interface AllureTestMetadata {
  epic: string;
  feature: string;
  story: string;
  severity?: AllureSeverity;
  tags?: string[];
  owner?: string;
  description?: string;
}

// Reusable metadata utility
export async function setAllureMetadata(
  metadata: AllureTestMetadata
): Promise<void> {

  await epic(metadata.epic);
  await feature(metadata.feature);
  await story(metadata.story);

  if (metadata.severity) {
    await severity(metadata.severity);
  }

  if (metadata.tags && metadata.tags.length > 0) {
    for (const metadataTag of metadata.tags) {
      await tag(metadataTag);
    }
  }

  if (metadata.owner) {
    await owner(metadata.owner);
  }

  if (metadata.description) {
    await description(metadata.description);
  }
}