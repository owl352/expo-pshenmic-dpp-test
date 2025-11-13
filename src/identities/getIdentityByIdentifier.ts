import { GetIdentityRequest } from '../../proto/generated/platform'
import { IdentifierWASM, IdentityWASM } from 'pshenmic-dpp/react-native'
import { IdentifierLike } from '../types'
import GRPCConnectionPool from '../grpcConnectionPool'

export default async function getIdentityByIdentifier (grpcPool: GRPCConnectionPool, identifier: IdentifierLike): Promise<IdentityWASM> {
  const id = new IdentifierWASM(identifier)
  const getIdentityRequest = GetIdentityRequest.create({
    version: {
      oneofKind: 'v0',
      v0: {
        id: id.bytes(),
        prove: false
      }
    }
  })

  const { response } = await grpcPool.getClient().getIdentity(getIdentityRequest)

  const { version } = response

  if (version.oneofKind !== 'v0') {
    throw new Error('Unexpected oneOf type returned from DAPI (must be v0)')
  }

  const { v0 } = version

  const {result} = v0

  if (result.oneofKind !== 'identity') {
    throw new Error('Unexpected oneOf type returned from DAPI (must be v0)')
  }

  const {identity} = result

  return IdentityWASM.fromBytes(identity)
}
