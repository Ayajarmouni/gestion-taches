import React, { useState, useEffect } from 'react';
import { View, Text, Button, TouchableOpacity } from 'react-native';

export default function TaskListScreen({ navigation, route }) {
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    if (route.params?.newTask) {
      setTasks(prevTasks => [
        ...prevTasks,
        { title: route.params.newTask }
      ]);
    }
  }, [route.params?.newTask]);

  return (
    <View style={{ padding: 20 }}>
      {tasks.map((task, index) => (
        <TouchableOpacity
          key={index}
          onPress={() =>
            navigation.navigate('TaskDetails', { task })
          }
        >
          <Text style={{ fontSize: 18, marginBottom: 10 }}>
            {task.title}
          </Text>
        </TouchableOpacity>
      ))}

      <Button
        title="Ajouter une tâche"
        onPress={() => navigation.navigate('AddTask')}
      />
    </View>
  );
}
