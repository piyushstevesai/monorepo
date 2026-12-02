
import { StyleSheet, Text, View } from 'react-native';

const Button = ({ title = "", btnStyle = {} }) => {
    return (
        <View style={[styles.container, btnStyle]}>
            <Text style={styles.buttonText}>{title}</Text>
        </View>
    );
};

export default Button;

const styles = StyleSheet.create({
    container: {
        backgroundColor: '#E53935',
        paddingVertical: 15,
        paddingHorizontal: 30,
        borderRadius: 12,
        alignItems: 'center',
        justifyContent: 'center',
        marginHorizontal: 20,
        elevation: 4,
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 3,
        },
        shadowOpacity: 0.2,
        shadowRadius: 4,
    },
    buttonText: {
        color: '#FFFFFF',
        fontSize: 16,
        fontWeight: 'bold',
        letterSpacing: 0.5,
    },
});
