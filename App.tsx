import { StatusBar } from 'expo-status-bar';
import React, { useState, useEffect } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import {IdentifierWASM} from "pshenmic-dpp/react-native";
import GRPCConnectionPool from "./src/grpcConnectionPool";
import {IdentitiesController} from "./src/identities/index";

export default function App() {

  const [identity, setIdentity] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchIdentity = async () => {
      try {
        const grpcPool = new GRPCConnectionPool('testnet', {
          dapiUrls: ['http://127.0.0.1:1443']
        });
        const identityController = new IdentitiesController(grpcPool);

        const fetchedIdentity = await identityController.getIdentityByIdentifier('HEAmUtC72dPcZ59yyLUgfS8pfrEWqzYfDPzTofgWxXRr');

        console.log(fetchedIdentity);
        setIdentity(fetchedIdentity);
      } catch (e) {
        console.error("Error fetching identity:", e);
        setError(e.message);
      } finally {
        setLoading(false);
      }
    };

    fetchIdentity();
  }, []);

  if (loading) {
    return (
      <View style={styles.container}>
        <Text>Loading identity...</Text>
        <StatusBar style="auto" />
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.container}>
        <Text>Error: {error}</Text>
        <StatusBar style="auto" />
      </View>
    );
  }

  if (!identity) {
    return (
      <View style={styles.container}>
        <Text>No identity found.</Text>
        <StatusBar style="auto" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text>Identity loaded successfully.</Text>
      {/* <Text>id base58: {identity.base58()}</Text> */}
      {/* <Text>id hex: {identity.hex()}</Text> */}
      <StatusBar style="auto" />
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
