import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, ActivityIndicator, Image, StyleSheet } from 'react-native';
import axios from 'axios';

export default function ListScreen() {
    const [data, setData] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        axios.get("https://6172cfe5110a740017222e2b.mockapi.io/elements")
            .then(res => setData(res.data))
            .finally(() => setLoading(false));
    }, []);

    if (loading) {
        return <ActivityIndicator testID="loading-indicator" size="large" style={{ flex: 1, justifyContent: "center" }} />;
    }

    return (
        <View style={{ flex: 1, padding: 20 }}>
            <FlatList
                data={data}
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => (
                    <View style={styles.container}>
                        <Image source={{ uri: item.avatar }} style={styles.avatar} />
                        <Text style={styles.text}>{item.name}</Text>
                    </View>
                )}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flexDirection: "row",
        alignItems: "center",
        marginBottom: 10,
        padding: 10,
        borderWidth: 2,
        borderColor: "#c2c2c2", // 👈 color del borde
        borderRadius: 8,
        width: "100%",
    },
    avatar: {
        width: 40,
        height: 40,
        borderRadius: 20,
        marginRight: 15
    },
    text: {
        flex: 1
    }
});
