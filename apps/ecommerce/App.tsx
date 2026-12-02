import { Text, View } from 'react-native';
import React from 'react';
import { Button } from 'ui';

const App = () => {
  return (
    <View
      style={{
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
      }}
    >
      <Text
        style={{
          color: '#000',
          fontSize: 25,
          fontWeight: '700',
          marginBottom: 30,
        }}
      >
        E-COMMERCE
      </Text>

      <Button
        title="Checkout"
        btnStyle={{
          backgroundColor: '#4F46E5',
        }}
      />
    </View>
  );
};

export default App;
