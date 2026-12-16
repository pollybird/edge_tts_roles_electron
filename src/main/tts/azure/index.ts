/** Azure TTS 模块对外入口：工厂、配置、音色目录、连接测试 */
export {
  AZURE_DEFAULT_OUTPUT_FORMAT,
  AzureTTSProvider,
  resolveAzureEndpoint,
  type AzureConfig
} from './azureProvider'
export {
  getAzureConfig,
  getAzureVoices,
  fetchAzureVoices,
  resetAzureVoicesCache,
  testAzureConnection
} from './azureCatalog'

import { isAzureEnabled } from '../../settings'
import { AzureTTSProvider } from './azureProvider'
import { getAzureConfig } from './azureCatalog'

/** 按当前设置构造 Azure provider；未启用/缺密钥时返回 null（调用方回退 Edge） */
export function createAzureSynth(): AzureTTSProvider | null {
  if (!isAzureEnabled()) return null
  return new AzureTTSProvider(getAzureConfig())
}

export { isAzureEnabled }
