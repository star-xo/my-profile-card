import { StyleSheet, Text, View, Image } from 'react-native';

export default function HomeScreen() {
  return (
    <View style={styles.container}>

      <Image
        source={{
          uri: 'https://i.pinimg.com/736x/d1/4a/7b/d14a7b68af4ef316349d31b3955bb055.jpg',
        }}
        style={styles.image}
      />

      <Text style={styles.name}>Mary Louise</Text>

      <Text style={styles.course}>Multimedia Arts</Text>

      <Text style={styles.bio}>
        Hi! I'm a Multimedia Arts student learning mobile app development using React Native and Expo.
      </Text>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
    padding: 20,
  },

  image: {
    width: 130,
    height: 130,
    borderRadius: 65,
    marginBottom: 15,
  },

  name: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 5,
  },

  course: {
    fontSize: 16,
    color: 'gray',
    marginBottom: 10,
  },

  bio: {
    fontSize: 14,
    textAlign: 'center',
  },
});