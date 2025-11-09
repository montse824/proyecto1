// vista para la galería de imágenes

import { useState } from "react";
import { FlatList, Image, StyleSheet, View } from "react-native";
import { ImagePicker } from "./components/ImagePicker";

/** Contener :
 * - Botón para añadir imágenes
 * - Galería de imágenes en un FlatList
 */

export function GalleryView() {
  // estado para la colección de imágenes
  const [images, setImages] = useState<string[]>([]);

  // función para agregar nueva imagen al estado
  const addPhoto = (uri: string) => {
    // nuevo arreglo con la foto más reciente al inicio
    setImages([uri, ...images]);
  };

  return (
    <View style={styles.container}>
      {/* Componente para tomar o seleccionar una foto */}
      <ImagePicker onPhotoSelected={addPhoto} />

      {/* Mostrar las fotos en FlatList */}
      <FlatList
        data={images}
        keyExtractor={(item, index) => index.toString()}
        numColumns={3} // 3 fotos  por fila
        contentContainerStyle={styles.gallery}
        renderItem={({ item }) => (
          <Image source={{ uri: item }} style={styles.image} />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingTop: 60,
    paddingHorizontal: 16,
    flex: 1,
    backgroundColor: "#fff",
  },
  gallery: {
    marginTop: 20,
    justifyContent: "center",
  },
  image: {
    width: 100,
    height: 100,
    borderRadius: 15,
    margin: 5,
  },
});