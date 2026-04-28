export function getDataFilePathFromTags(context: any): string {
  const tags = context._scenarioTags;
  if (!tags) {
    throw new Error('No scenario tags found in context');
  }
  const dataFileTag = tags.find((tag: any) => tag.name.startsWith('@dataFile:'));
  if (!dataFileTag) {
    throw new Error('No @dataFile tag found for scenario');
  }
  let filePath = dataFileTag.name.replace('@dataFile:', '');
  const envName = process.env.environments || 'dev';
  filePath = filePath.replace('${env}', envName);
  return filePath;
}
