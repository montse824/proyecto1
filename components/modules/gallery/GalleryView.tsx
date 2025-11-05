// vista para la galería de imágenes

import { StyleSheet, View } from "react-native";
import { ImagePicker } from "./components/ImagePicker";

/** contener :
 * -boton para anadir imagenes
 * -gallería de imágenes en un flatlist
 */

export function GalleryView() {
    return(
        <View
        style={styles.container}
        >
        
        <ImagePicker/>
        </View>
    );
}
const styles = StyleSheet.create({
    container:{
        paddingTop:60,
        paddingHorizontal:16
    }
})