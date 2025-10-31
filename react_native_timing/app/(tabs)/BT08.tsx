import React, { useRef } from 'react';
import { Animated, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function BT08() {
  const translateYAnim = useRef(new Animated.Value(-100)).current;

  const showToast = () => {
    Animated.sequence([
      Animated.spring(translateYAnim, {
        toValue: 0,
        useNativeDriver: true,
      }),
      Animated.delay(2000),
      Animated.timing(translateYAnim, {
        toValue: -100,
        duration: 400,
        useNativeDriver: true,
      }),
    ]).start();
  };

  return (
    <SafeAreaView style={styles.container}>
      <Animated.View
        style={[
          styles.toast,
          { transform: [{ translateY: translateYAnim }] },
        ]}
      >
        <Text style={styles.toastText}>Chao ban nha</Text>
      </Animated.View>
      <TouchableOpacity style={styles.button} onPress={showToast}>
        <Text style={styles.buttonText}>Show Toast</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  toast: {
    position: 'absolute',
    top: 0,
    width: '90%',
    alignSelf: 'center',
    backgroundColor: '#333',
    padding: 15,
    borderRadius: 8,
    shadowColor: '#000',
    shadowOpacity: 0.3,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 5,
    elevation: 5,
  },
  toastText: {
    color: 'white',
    textAlign: 'center',
    fontWeight: '600',
    marginTop: 100
  },
  button: {
    backgroundColor: '#007bff',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 8,
  },
  buttonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
