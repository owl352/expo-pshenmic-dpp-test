import { GetIdentityByNonUniquePublicKeyHashRequest } from '../../proto/generated/platform.js'
import { IdentityWASM } from 'pshenmic-dpp/react-native'
import GRPCConnectionPool from '../grpcConnectionPool.js'
import hexToBytes from '../utils/hexToBytes.js'

export default async function getIdentityByNonUniquePublicKeyHash (grpcPool: GRPCConnectionPool, hex: string): Promise<IdentityWASM> {
  const getIdentityByNonUniquePublicKeyHashRequest = GetIdentityByNonUniquePublicKeyHashRequest.create({
    version: {
      oneofKind: 'v0',
      v0: {
        publicKeyHash: hexToBytes(hex),
        prove: false
      }
    }
  })

  const { response } = await grpcPool.getClient().getIdentityByNonUniquePublicKeyHash(getIdentityByNonUniquePublicKeyHashRequest)

  const { version } = response

  if (version.oneofKind !== 'v0') {
    throw new Error('Unexpected oneOf type returned from DAPI (must be v0)')
  }

  const { v0 } = version

  const {result} = v0

  if (result.oneofKind !== 'identity') {
    throw new Error('Unexpected oneOf type returned from DAPI (must be v0)')
  }

  const {identity} = result.identity

  if(!identity) {
    throw new Error('Identity not found')
  }

  return IdentityWASM.fromBytes(identity)
}
