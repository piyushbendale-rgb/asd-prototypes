export const getChurnZeroEnable = (): string => {
  if (typeof globalThis !== 'undefined') {
    const runtimeEnable = (globalThis as { __CHURNZERO_ENABLE__?: string }).__CHURNZERO_ENABLE__;
    if (typeof runtimeEnable === 'string') return runtimeEnable;
  }

  return process.env.NEXT_PUBLIC_CHURNZERO_ENABLE as string;
};

export const isChurnZeroEnabled = (): boolean => getChurnZeroEnable() === 'true';
