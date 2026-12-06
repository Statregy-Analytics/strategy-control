import { financeGet } from './financeService'
import { readCurrentPages } from './requestContext'
import { legacyCryptoCatalog } from './eligibleCryptoModel'
export async function readEligibleCryptoCatalog(read = financeGet, active = () => true) {
  const [assets, result] = await Promise.all([
    readCurrentPages(
      (page) =>
        read('admin/contracts/catalog/assets', { assetType: 'Crypto', page, pageSize: 100 }),
      active,
    ),
    read('admin/contracts/catalog/networks'),
  ])
  if (!active()) return []
  if (!Array.isArray(result?.data) || assets === null)
    throw Error('Não foi possível carregar as redes dos criptoativos.')
  return legacyCryptoCatalog(assets, result.data)
}
