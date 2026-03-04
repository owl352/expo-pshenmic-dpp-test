import {StatusBar} from 'expo-status-bar';
import {StyleSheet, View, Text} from 'react-native';
import {DashPlatformSDK} from "dash-platform-sdk";
import {useEffect, useState} from "react";


export default function App() {
  const [balance, setBalance] = useState<bigint>(BigInt(-1));

  const id = 'QMfCRPcjXoTnZa9sA9JR2KWgGxZXMRJ4akgS3Uia1Qv'
  const sdk = new DashPlatformSDK({ network: 'testnet' });

  useEffect(() => {
    // works
    sdk.identities.getIdentityBalance(id).then(setBalance)
    sdk.identities.getIdentityBalance(id).then(setBalance)

    // VV |crash here| VV
    sdk.identities.getIdentityBalance(id).then(setBalance)
  }, []);

  return (
    <View style={styles.container}>
      <Text>balance: {balance}</Text>
      <StatusBar style="auto"/>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
