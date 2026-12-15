import type { ConfigFileType } from '../types';

export const codeFilePatterns = ['/file.*', '/react.tsx'];

export function getCodeFilePath(fileType: ConfigFileType = '.ts'): string {
  return fileType === '.tsx' ? '/react.tsx' : `/file${fileType}`;
}
