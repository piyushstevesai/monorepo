import { View, Text } from 'react-native';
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
        Office Management
      </Text>

      <Button
        title="Punch In"
        btnStyle={{
          backgroundColor: '#DB2777',
        }}
      />
    </View>
  );
};

export default App;
