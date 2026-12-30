import * as React from 'react';
import { Text, TextInput, View, Button } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';

const HelloWorld = () => {
  return (
    <>
      <Hello id="1"/>
      <World id="2"/>
    </>
  )
}

const Hello = ({ navigation, route }) => {
  React.useEffect(() => {
    if (route.params?.msg) {
      // Post updated, do something with `route.params.msg`
      // For example, send the msg to the server
    }
  });

  return (
    <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
      <Button
        title="Create msg"
        onPress={() => navigation.navigate('World', { msg: {signal: 101, data: "", sender: Hello}})}
      />
      <Text style={{ margin: 10 }}>msg: {route.params?.msg.data}</Text>
    </View>
  );
}

const World = ({ navigation, route }) => {
  const [msgData, setMsgData] = React.useState('');

  return (
    <>
      <TextInput
        multiline
        placeholder="What's on your mind?"
        style={{ height: 200, padding: 10, backgroundColor: 'white' }}
        value={msgData}
        onChangeText={setMsgData}
      />
      <Button
        title="Done"
        onPress={() => {
          // Pass params back to home screen
          navigation.navigate('Hello', { msg: {signal: 102, data: msgData, sender: World} });
        }}
      />
    </>
  );
}

const Stack = createStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator mode="camodalrd">
        <Stack.Screen name="Hello" component={Hello} />
        <Stack.Screen name="World" component={World} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

