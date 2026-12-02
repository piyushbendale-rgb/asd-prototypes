export const getUserflowEnabledFlag = (): string => {
  if (typeof globalThis !== 'undefined') {
    const runtimeEnable = (globalThis as { __USERFLOW_ENABLE__?: string }).__USERFLOW_ENABLE__;
    if (typeof runtimeEnable === 'string') return runtimeEnable;
  }

  return process.env.NEXT_PUBLIC_USERFLOW_ENABLE as string;
};

export const isUserflowEnabled = (): boolean => getUserflowEnabledFlag() === 'true';
