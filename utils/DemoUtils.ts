import {
  Address,
  Clause,
  type TransactionClause,
  VET,
} from '@vechain/sdk-core';
import type {
  CertificateMessage,
  TypedDataBody,
} from '@vechain/react-native-wallet-link';

export const sendVETClauses: TransactionClause[] = [
  Clause.transferVET(
    Address.of('0x9199828f14cf883c8d311245bec34ec0b51fedcb'),
    VET.of(0.1)
  ) as TransactionClause,
];

export const signCertificate: CertificateMessage = {
  purpose: 'identification',
  payload: { type: 'text', content: 'Hello, world!' },
};

export const signData: TypedDataBody = {
  domain: {
    name: 'My DApp',
    version: '1.0.0',
    chainId: 1,
  },
  origin: 'http://localhost:8081',
  types: {
    Person: [
      { name: 'name', type: 'string' },
      { name: 'wallet', type: 'address' },
    ],
  },
  value: {
    name: 'John Doe',
    wallet: '0x9199828f14cf883c8d311245bec34ec0b51fedcb',
  },
};
