import { StatusBar } from 'expo-status-bar';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import Homepage from './components/Homepage';
import Header from './components/Header';

export default function App() {
  return (
    <ScrollView style={styles.container}>
      <Homepage />
      <StatusBar style="light" />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
});
