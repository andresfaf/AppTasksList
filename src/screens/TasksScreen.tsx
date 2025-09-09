import React, { useState } from 'react';
import { View, Text, FlatList, TouchableOpacity, Modal, TextInput, StyleSheet } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { addTask } from '../store';
import { RootState } from '../store';

export default function TasksScreen() {
    const tasks = useSelector((state: RootState) => state.tasks.tasks);
    const dispatch = useDispatch();
    const [modalVisible, setModalVisible] = useState(false);
    const [newTask, setNewTask] = useState("");
    const [validateEmpty, setValidateEmpty] = useState(false);

    const handleAddTask = () => {
        if (newTask.trim() !== "") {
            setValidateEmpty(false)
            dispatch(addTask(newTask));
            setNewTask("");
            setModalVisible(false);
        } else {
            setValidateEmpty(true)
        }
    };

    return (
        <View style={{ flex: 1, padding: 20 }}>
            <TouchableOpacity style={styles.button} onPress={() => setModalVisible(true)}>
                <Text style={styles.buttonText}>New Task</Text>
            </TouchableOpacity>
            <FlatList
                data={tasks}
                keyExtractor={(item, index) => index.toString()}
                renderItem={({ item }) => <Text  style={styles.container}>{item}</Text>}
               
            />
            <Modal visible={modalVisible} transparent>
                <View style={{ flex: 1, justifyContent: "center", backgroundColor: "#000000aa" }}>
                    <View style={{ backgroundColor: "white", padding: 20, margin: 20, borderRadius: 10 }}>
                        <TextInput
                            placeholder="Descripción"
                            value={newTask}
                            onChangeText={setNewTask}
                            style={{ borderBottomWidth: 1, marginBottom: 10 }}
                        />
                        {
                            validateEmpty ?
                                <Text style={styles.textError}>La descripción no debe estar vacia</Text>
                                : null
                        }
                        <TouchableOpacity style={styles.button} onPress={handleAddTask}>
                            <Text style={styles.buttonText}>Add</Text>
                        </TouchableOpacity>
                        <TouchableOpacity style={styles.button} onPress={() => setModalVisible(false)}>
                            <Text style={styles.buttonText}>Cancel</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </Modal>
        </View>
    );
}

const styles = StyleSheet.create({
    button: {
        backgroundColor: "#c2c2c2",
        paddingVertical: 12,
        paddingHorizontal: 24,
        borderRadius: 8,
        marginVertical: 10,
        marginHorizontal: 10,
        width: '90%',
    },
    buttonText: {
        color: "#fff",
        fontSize: 16,
        fontWeight: "bold",
        textAlign: "center",
    },
    container: {
        flexDirection: "row",
        alignItems: "center",
        marginBottom: 10,
        padding: 10,
        borderWidth: 1,
        borderColor: "#c2c2c2",
        borderRadius: 8,
        width: "90%",
         marginVertical: 10,
        marginHorizontal: 10,
    },
    textError: {
        color: 'red',
        fontSize: 12
    }
});

