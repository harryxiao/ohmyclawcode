const DEFAULT_CACHED_MC_CONFIG = {
  enabled: false,
  triggerThreshold: 12,
  keepRecent: 3,
  supportedModels: ['claude-opus-4-6', 'claude-sonnet-4-6'],
  systemPromptSuggestSummaries: false,
};

// 2. 直接导出函数（去掉返回值类型标注 : CachedMCConfig）
export function getCachedMCConfig() {
  return DEFAULT_CACHED_MC_CONFIG;
}
