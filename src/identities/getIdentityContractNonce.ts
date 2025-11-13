import { GetIdentityContractNonceRequest } from '../../proto/generated/platform'
import { IdentifierLike } from '../types'
import { IdentifierWASM } from 'pshenmic-dpp/react-native'
import GRPCConnectionPool from '../grpcConnectionPool'

const IDENTITY_CONTRACT_NONCE_VALUE_FILTER = BigInt(0xFFFFFFFFFF)

export default async function getIdentityContractNonce (grpcPool: GRPCConnectionPool, identity: IdentifierLike, dataContract: IdentifierLike): Promise<bigint> {
  const identityIdentifier = new IdentifierWASM(identity)
  const dataContractIdentifier = new IdentifierWASM(dataContract)

  const getIdentityContractNonceRequest = GetIdentityContractNonceRequest.create({
    version: {
      oneofKind: 'v0',
      v0: {
        identityId: identityIdentifier.bytes(),
        contractId: dataContractIdentifier.bytes(),
        prove: false
      }
    }
  })

  const { response } = await grpcPool.getClient().getIdentityContractNonce(getIdentityContractNonceRequest)

  const { version } = response

  if (version.oneofKind !== 'v0') {
    throw new Error('Unexpected oneOf type returned from DAPI (must be v0)')
  }

  const { v0 } = version

  const {result} = v0

  if (result.oneofKind !== 'identityContractNonce') {
    throw new Error('Unexpected oneOf type returned from DAPI (must be v0)')
  }

  return BigInt(result.identityContractNonce) & IDENTITY_CONTRACT_NONCE_VALUE_FILTER
}
