import { GetIdentityBalanceRequest } from '../../proto/generated/platform'
import { IdentifierWASM, PlatformVersionWASM } from 'pshenmic-dpp/react-native'
import { IdentifierLike } from '../types'
import GRPCConnectionPool from '../grpcConnectionPool'

export default async function getIdentityBalance (grpcPool: GRPCConnectionPool, identifier: IdentifierLike): Promise<bigint> {
  const id = new IdentifierWASM(identifier)

  const getIdentityBalanceRequest = GetIdentityBalanceRequest.create({
    version: {
      oneofKind: 'v0',
      v0: {
        id: id.bytes(),
        prove: false
      }
    }
  })

  const { response } = await grpcPool.getClient().getIdentityBalance(getIdentityBalanceRequest)

  const { version } = response

  if (version.oneofKind !== 'v0') {
    throw new Error('Unexpected oneOf type returned from DAPI (must be v0)')
  }

  const { v0 } = version

  const {result} = v0

  if (result.oneofKind !== 'balance') {
    throw new Error('Unexpected oneOf type returned from DAPI (must be v0)')
  }

  return BigInt(result.balance)
}
