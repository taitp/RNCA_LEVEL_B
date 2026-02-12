//src/features/auth/presentation/screens/RegisterScreen.tsx
import { Button, StyleSheet, TextInput, View } from 'react-native';

const RegisterScreen = () => {
  return (
    <View style={styles.container}>
      <View style={{ backgroundColor: 'white', padding: 20 }}>
        <TextInput placeholder="Username" />
        <TextInput placeholder="Email" />
        <TextInput placeholder="Password" />
        <Button title="Submit" onPress={() => {}} />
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
export default RegisterScreen;
