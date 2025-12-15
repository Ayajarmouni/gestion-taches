import React, { useState } from 'react';
import { View, TextInput, Button } from 'react-native';

export default function AddTaskScreen({ navigation }) {
  const [title, setTitle] = useState('');

  return (
    <View style={{ padding: 20 }}>
      <TextInput
        placeholder="Titre de la tâche"
        value={title}
        onChangeText={setTitle}
        style={{
          borderWidth: 1,
          padding: 10,
          marginBottom: 15
        }}
      />

      <Button
        title="Valider"
        onPress={() => {
          navigation.navigate('TaskList', { newTask: title });
        }}
      />
    </View>
  );
}
