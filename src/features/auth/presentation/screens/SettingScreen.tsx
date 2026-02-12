//src/features/auth/presentation/screens/SettingScreen.tsx
import { StyleSheet, Text, View } from 'react-native';

const SettingScreen = () => {
  return (
    <View style={styles.container}>
      <View style={{ backgroundColor: 'white', padding: 20 }}>
        <Text>Setting Screen</Text>
      </View>
    </View>
  );
};
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#46cdfa',
    alignContent: 'center',
    justifyContent: 'center',
    padding: 20,
  },
});
export default SettingScreen;
