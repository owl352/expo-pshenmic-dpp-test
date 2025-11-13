import { GetIdentityNonceRequest } from '../../proto/generated/platform.js'
import { IdentifierWASM, } from 'pshenmic-dpp/react-native'
import { IdentifierLike } from '../types'
import GRPCConnectionPool from '../grpcConnectionPool'

const IDENTITY_NONCE_VALUE_FILTER = BigInt(0xFFFFFFFFFF)

export default async function getIdentityNonce (grpcPool: GRPCConnectionPool, identifier: IdentifierLike): Promise<bigint> {
  const id = new IdentifierWASM(identifier)
  const getIdentityNonceRequest = GetIdentityNonceRequest.create({
    version: {
      oneofKind: 'v0',
      v0: {
        identityId: id.bytes(),
        prove: false
      }
    }
  })

  const { response } = await grpcPool.getClient().getIdentityNonce(getIdentityNonceRequest)

  const { version } = response

  if (version.oneofKind !== 'v0') {
    throw new Error('Unexpected oneOf type returned from DAPI (must be v0)')
  }

  const { v0 } = version

  const {result} = v0

  if (result.oneofKind !== 'identityNonce') {
    throw new Error('Unexpected oneOf type returned from DAPI (must be v0)')
  }

  return BigInt(result.identityNonce) & IDENTITY_NONCE_VALUE_FILTER
}
