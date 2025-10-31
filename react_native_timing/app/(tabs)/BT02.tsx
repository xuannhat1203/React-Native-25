import React, { useRef, useState } from 'react';
import { Animated, Pressable, Text, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function BT02() {
  const widthAnim = useRef(new Animated.Value(100)).current;
  const [isExpanded, setIsExpanded] = useState(false);

  const handlePress = () => {
    Animated.timing(widthAnim, {
      toValue: isExpanded ? 100 : 250,
      duration: 1000,
      useNativeDriver: false, 
    }).start();

    setIsExpanded(!isExpanded);
  };

  return (
    <SafeAreaView style={styles.container}>
      <Animated.View
        style={[
          styles.box,
          { width: widthAnim } 
        ]}
      />
      <Pressable style={styles.button} onPress={handlePress}>
        <Text style={styles.text}>Toggle Width</Text>
      </Pressable>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  box: {
    height: 100,
    backgroundColor: 'blue',
    marginBottom: 20,
  },
  button: {
    backgroundColor: 'gray',
    padding: 10,
    borderRadius: 8,
  },
  text: {
    color: 'white',
    fontSize: 16,
  },
});
