//primero a trabajar
/* menu en un modal con:
añadir imagen
camara
galeria
cancelar

cuando se tenga imagen seleccionada o tomada
mostrar preview

cuando se seleccione camara
mostrar camara

cuando se seleccione galeria
mostrar galeria
*/
import { Ionicons } from "@expo/vector-icons";
import * as ExpoImagePicker from 'expo-image-picker';
import { useState } from "react";
import { Modal, StyleSheet, Text, TouchableOpacity, View } from "react-native";

export function ImagePicker() {
    const [modalOpen, setModalOpen] = useState(false);

    // estado para la imagen seleccionada o tomada
    const [image, setImage] = useState<string | null>(null);

    //estado para la camara
    const [camaraOpen, setCamaraOpen] = useState(false);

    //abrir galeria de imagen
    const pickImage = async () => {
    // No permissions request is necessary for launching the image library
    let result = await ExpoImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images', 'videos'],
      allowsEditing: true,
      aspect: [4, 3],
      quality: 1,
    });


    //menu de opciones
    const renderMenu = (
        <View style={styles.modalContainer}>
            <View style={styles.modalContent}>
                <Text style={styles.title}>Origen de la imagen</Text>
                <View style={styles.buttons}>
                    <TouchableOpacity>
                        <Text style={styles.textButton}>Camara</Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                    onPress={pickImage}
                    >
                        <Text style={styles.textButton}>Galeria</Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                    onPress={() => setModalOpen (false)}
                    >
                        <Text style={styles.cancelButton}>Cancelar</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </View>
    );
    return (
        <>
            <TouchableOpacity 
            onPress={() => setModalOpen (true)}>
                <Ionicons
                    name="camera-outline"
                    size={35}
                    color="green" />
            </TouchableOpacity>
            <Modal
                visible={modalOpen}
                transparent
                animationType="slide">

                  
                  {!image && !camaraOpen ? renderMenu : null}

            </Modal>
        </>
    );
}
const styles = StyleSheet.create({
    modalContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'rgba(0, 0, 0, 0.15)',
    },
    modalContent: {
        backgroundColor: 'white',
        width: '70%',
        padding:20,
        borderRadius:16,
        display:'flex',
        flexDirection:'column',
        alignItems:'center',
        gap:20,
    },
    title:{
        fontWeight:700,
        fontSize:20,
    },
    buttons:{
        display:'flex',
        flexDirection:'column',
        gap:16,

    },
    textButton:{
        fontWeight:600,
        fontSize:22,
        color:'darkblue',
    },
    cancelButton:{
        fontWeight:600,
        fontSize:22,
        color:'red',

    }

});
}