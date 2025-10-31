import React, { useRef } from 'react';
import { SafeAreaView, Animated, Pressable, StyleSheet } from 'react-native';

export default function BT06() {
  const scaleAnim = useRef(new Animated.Value(1)).current;

  const handlePressIn = () => {
    Animated.spring(scaleAnim, {
      toValue: 0.85,     
      friction: 4,        
      tension: 200,        
      useNativeDriver: true,
    }).start();
  };

  const handlePressOut = () => {
    Animated.spring(scaleAnim, {
      toValue: 1,        
      friction: 4,
      tension: 150,
      useNativeDriver: true,
    }).start();
  };

  return (
    <SafeAreaView style={styles.container}>
      <Pressable onPressIn={handlePressIn} onPressOut={handlePressOut}>
        <Animated.View
          style={[
            styles.box,
            { transform: [{ scale: scaleAnim }] },
          ]}
        />
      </Pressable>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  box: {
    width: 120,
    height: 120,
    borderRadius: 30, 
    backgroundColor: 'purple',
  },
});
