import 'react-native-get-random-values';
import 'events';
import { Stack } from "expo-router";
import {
  decryptPayload,
  VeWorldProvider,
  type OnVeWorldConnectedData,
  type OnVeWorldSignedData,
  type OnVeWorldSignedTransactionData,
} from '@vechain/react-native-wallet-link';
import * as Linking from 'expo-linking';
import { useResponseStore, useVeWorldStore } from '../stores';
import { TESTNET_URL } from '@vechain/sdk-network';

export default function RootLayout() {
  const { keyPair, setVeWorldPublicKey, setAddress, setSession } =
    useVeWorldStore();

  const { setResponse } = useResponseStore();

  return (
    <VeWorldProvider
      appName="Espresso"
      appUrl={'https://espresso.example'}
      redirectUrl={Linking.createURL('/', {
        scheme: 'espresso',
      })}
      node={TESTNET_URL}
      config={{
        onVeWorldConnected: (res) => {
          if (!keyPair) {
            console.log('onVeWorldConnected: keyPair not found');
            return;
          }

          if ('errorCode' in res) {
            // Handle the error
            setTimeout(() => {
              setResponse(res.errorMessage);
            }, 100);
            return;
          }

          const payload = decryptPayload<OnVeWorldConnectedData>(
            keyPair.secretKey,
            res.publicKey,
            res.nonce,
            res.data
          );

          setAddress(payload.address);
          setSession(payload.session);
          setVeWorldPublicKey(res.publicKey);
        },
        onVeWorldDisconnected: (response) => {
          if (response && 'errorCode' in response) {
            // Handle the error
            setTimeout(() => {
              setResponse(response.errorMessage);
            }, 100);
            return;
          }

          console.log('onVeWorldDisconnected');
          setAddress(null);
          setSession(null);
          setVeWorldPublicKey(null);
        },
        onVeWorldSentTransaction: (response) => {
          if (!keyPair) {
            console.log('onVeWorldSentTransaction: keyPair not found');
            return;
          }

          if ('errorCode' in response) {
            // Handle the error
            setTimeout(() => {
              setResponse(response.errorMessage);
            }, 100);
            return;
          }

          const payload = decryptPayload<OnVeWorldSignedTransactionData>(
            keyPair.secretKey,
            response.publicKey,
            response.nonce,
            response.data
          );

          console.log('onVeWorldSentTransaction', payload);
          setTimeout(() => {
            setResponse(payload.id);
          }, 100);
        },
        onVeWorldSignedCertificate: (response) => {
          if (!keyPair) {
            console.log('onVeWorldSignedCertificate: keyPair not found');
            return;
          }

          if ('errorCode' in response) {
            // Handle the error
            setTimeout(() => {
              setResponse(response.errorMessage);
            }, 100);
            return;
          }

          const payload = decryptPayload<OnVeWorldSignedData>(
            keyPair.secretKey,
            response.publicKey,
            response.nonce,
            response.data
          );

          console.log('onVeWorldSignedCertificate', payload);
          setTimeout(() => {
            setResponse(payload.signature);
          }, 100);
        },
        onVeWorldSignedTypedData: (response) => {
          if (!keyPair) {
            console.log('onVeWorldSignedCertificate: keyPair not found');
            return;
          }

          if ('errorCode' in response) {
            // Handle the error
            setTimeout(() => {
              setResponse(response.errorMessage);
            }, 100);
            return;
          }

          const payload = decryptPayload<OnVeWorldSignedData>(
            keyPair.secretKey,
            response.publicKey,
            response.nonce,
            response.data
          );

          console.log('onVeWorldSignedTypedData', payload);
          setTimeout(() => {
            setResponse(payload.signature);
          }, 100);
        },
      }}
    >
      <Stack>
        <Stack.Screen name="index" options={{ title: 'Home', headerShown: false }} />
      </Stack>
    </VeWorldProvider>
  )
}
