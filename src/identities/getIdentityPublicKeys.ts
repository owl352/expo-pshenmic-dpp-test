import { GetIdentityKeysRequest, KeyRequestType } from '../../proto/generated/platform.js'
import { IdentifierWASM, IdentityPublicKeyWASM } from 'pshenmic-dpp/react-native'
import { IdentifierLike } from '../types.js'
import GRPCConnectionPool from '../grpcConnectionPool.js'
import { getQuorumPublicKey } from '../utils/getQuorumPublicKey.js'
import bytesToHex from '../utils/bytesToHex.js'
import verifyTenderdashProof from '../utils/verifyTenderdashProof.js'

export default async function getIdentityPublicKeys (grpcPool: GRPCConnectionPool, identifier: IdentifierLike): Promise<IdentityPublicKeyWASM[]> {
  const id = new IdentifierWASM(identifier)

  const getIdentityKeysRequest = GetIdentityKeysRequest.create({
    version: {
      oneofKind: 'v0',
      v0: {
        identityId: id.bytes(),
        requestType: KeyRequestType.create({
          request: {
            oneofKind: 'allKeys',
            allKeys: {}
          }
        }),
        prove: false
      }
    }
  })

  const { response } = await grpcPool.getClient().getIdentityKeys(getIdentityKeysRequest)

  const { version } = response

  if (version.oneofKind !== 'v0') {
    throw new Error('Unexpected oneOf type returned from DAPI (must be v0)')
  }

  const { v0 } = version

  const {result} = v0

  if (result.oneofKind !== 'keys') {
    throw new Error('Unexpected oneOf type returned from DAPI (must be v0)')
  }

  return result.keys.keysBytes.map(bytes => IdentityPublicKeyWASM.fromBytes(bytes))
}
