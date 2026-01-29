import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Button,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { useVeWorldWallet } from '@vechain/react-native-wallet-link';
import { useResponseStore, useVeWorldStore } from '../stores';
import { useCallback, useEffect } from 'react';
import { PicassoUtils, AddressUtils, DemoUtils } from '../utils';
import { SvgXml } from 'react-native-svg';
import { encodeBase64 } from 'tweetnacl-util';

export default function Index() {
  const navigation = useNavigation<any>();
  const {
    connect,
    disconnect,
    signCertificate,
    signTypedData,
    signAndSendTransaction,
    generateKeyPair,
  } = useVeWorldWallet();
  const { keyPair, address, session, veWorldPublicKey, reset, setKeyPair } =
    useVeWorldStore();
  const { response, setResponse } = useResponseStore();
  const isConnected = !!address && !!session;

  useEffect(() => {
    if (!keyPair) {
      const newKeyPair = generateKeyPair();
      setKeyPair({
        secretKey: encodeBase64(newKeyPair.secretKey),
        publicKey: encodeBase64(newKeyPair.publicKey),
      });
    }
  }, [keyPair, setKeyPair, generateKeyPair]);

  const handleConnect = useCallback(() => {
    if (!keyPair) {
      console.log('keyPair not found');
      return;
    }
    connect(keyPair.publicKey);
  }, [keyPair, connect]);

  const handleDisconnect = useCallback(() => {
    if (!veWorldPublicKey || !session || !keyPair) {
      console.log('keyPair not found');
      return;
    }
    disconnect(keyPair, veWorldPublicKey, session);
  }, [keyPair, veWorldPublicKey, session, disconnect]);

  const handleSignCertificate = useCallback(() => {
    setResponse('');
    if (!veWorldPublicKey || !session || !keyPair) {
      console.log('keyPair not found');
      return;
    }
    signCertificate(
      keyPair,
      veWorldPublicKey,
      session,
      DemoUtils.signCertificate
    );
  }, [keyPair, veWorldPublicKey, session, signCertificate, setResponse]);

  const handleSignTypedData = useCallback(() => {
    setResponse('');
    if (!veWorldPublicKey || !session || !keyPair) {
      return;
    }
    signTypedData(keyPair, veWorldPublicKey, session, DemoUtils.signData);
  }, [keyPair, veWorldPublicKey, session, signTypedData, setResponse]);

  const handleSignAndSendTransaction = useCallback(() => {
    setResponse('');
    if (!veWorldPublicKey || !session || !keyPair) {
      return;
    }
    signAndSendTransaction(
      keyPair,
      veWorldPublicKey,
      session,
      DemoUtils.sendVETClauses
    );
  }, [keyPair, veWorldPublicKey, session, signAndSendTransaction, setResponse]);

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>VeChain Wallet Link</Text>
        {isConnected ? (
          <TouchableOpacity
            onPress={handleDisconnect}
            style={[styles.connectedSection]}
          >
            <SvgXml
              width={20}
              height={20}
              xml={PicassoUtils.getPicassoImgSrc(address)}
              style={styles.avatar}
            />
            <Text>{AddressUtils.humanAddress(address)}</Text>
          </TouchableOpacity>
        ) : (
          <TouchableOpacity
            onPress={handleConnect}
            style={styles.connectButton}
          >
            <Text style={styles.connectButtonText}>Connect</Text>
          </TouchableOpacity>
        )}
      </View>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollViewContentContainer}
      >
        <View style={styles.content}>
          <View style={styles.sectionContainer}>
            <Button title="Buy Me A Coffee" onPress={() => navigation.navigate('BuyMeACoffee')} />
            <Button title="Theme Picker" onPress={() => navigation.navigate('ThemePicker')} />
          </View>
          {/* Message signing */}
          <View style={styles.sectionContainer}>
            <Text style={styles.sectionTitle}>Message signing</Text>
            <Text style={styles.sectionDescription}>
              VeChain Wallet Link allows you to sign messages with your VeWorld
            </Text>
            <View style={styles.sectionGroup}>
              <View style={styles.sectionGroupItem}>
                <Text>Sign Certificate</Text>
                <TouchableOpacity
                  onPress={handleSignCertificate}
                  style={styles.button}
                >
                  <Text>Sign "Hello, world!"</Text>
                </TouchableOpacity>
              </View>

              <View style={styles.sectionGroupItem}>
                <Text>Sign Typed Data</Text>
                <TouchableOpacity
                  onPress={handleSignTypedData}
                  style={styles.button}
                >
                  <Text>Sign Typed Data</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
          {/* Sign & Send Transactions */}
          <View style={styles.sectionContainer}>
            <Text style={styles.sectionTitle}>Transactions</Text>
            <Text style={styles.sectionDescription}>
              VeChain Wallet Link allows you to sign and send transactions with
              VeWorld
            </Text>
            <TouchableOpacity
              onPress={handleSignAndSendTransaction}
              style={styles.button}
            >
              <Text>Sign & Send Transaction</Text>
            </TouchableOpacity>
          </View>
          {/* Response */}

          <View style={styles.sectionContainer}>
            <Text style={styles.sectionTitle}>Response</Text>
            <Text style={styles.sectionDescription}>{response}</Text>
          </View>
        </View>
      </ScrollView>
      {/* Footer */}
      <View style={styles.resetButtonContainer}>
        <TouchableOpacity
          disabled={!keyPair}
          onPress={() => {
            reset();
            setResponse('');
          }}
          style={styles.resetButton}
        >
          <Text style={styles.resetButtonText}>Reset</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fafafa',
  },
  scrollView: {
    flex: 1,
  },
  scrollViewContentContainer: {
    flexGrow: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    backgroundColor: '#fafafa',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  connectButton: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 12,
    backgroundColor: '#0B0043',
  },
  connectButtonText: {
    fontSize: 14,
    fontWeight: 'semibold',
    color: '#fff',
  },
  connectedSection: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
    paddingHorizontal: 10,
    gap: 8,
    backgroundColor: '#edf2f7',
    borderRadius: 32,
  },
  content: {
    flex: 1,
    padding: 16,
    backgroundColor: '#f2f2f2',
  },
  avatar: {
    borderRadius: 16,
    overflow: 'hidden',
  },
  button: {
    padding: 16,
    borderRadius: 12,
    backgroundColor: '#e2e8f0',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  buttonText: {
    fontSize: 14,
    fontWeight: 'semibold',
    color: '#fff',
  },
  sectionContainer: {
    gap: 8,
    marginTop: 16,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  sectionDescription: {
    fontSize: 14,
    color: '#555',
  },
  resetButtonContainer: {
    padding: 16,
  },
  resetButton: {
    padding: 16,
    borderRadius: 12,
    borderColor: 'darkred',
    borderWidth: 1,
    alignContent: 'center',
    alignItems: 'center',
    justifyContent: 'center',
  },
  resetButtonText: {
    fontSize: 14,
    fontWeight: 'semibold',
    color: 'darkred',
  },
  sectionGroup: {
    gap: 8,
  },
  sectionGroupItem: {
    gap: 8,
    paddingHorizontal: 12,
  },
});
