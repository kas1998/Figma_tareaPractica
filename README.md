# 7life - Check General UI (React Native Expo)

Este proyecto es una réplica pixel-perfect de la pantalla "Check General" basada en un diseño de Figma, desarrollada con React Native y Expo (Managed Workflow).

## Características
- **Pixel-perfect UI**: Interfaz idéntica al diseño proporcionado.
- **Sin librerías de UI externas**: Solo se utiliza StyleSheet nativo y @expo/vector-icons.
- **Responsive**: Adaptable a diferentes tamaños de pantalla.
- **Componentes personalizados**: Header, tarjetas, badges, botones y más.

## Tecnologías y dependencias
- [React Native](https://reactnative.dev/)
- [Expo](https://expo.dev/)
- [@expo/vector-icons](https://docs.expo.dev/guides/icons/)
- [lucide-react-native](https://www.npmjs.com/package/lucide-react-native) *(opcional, instalado pero no usado en la UI principal)*

## Instalación y ejecución

1. **Clona el repositorio o copia los archivos en tu máquina.**

2. **Instala las dependencias:**
   
   ```bash
   npm install
   # o
   yarn install
   ```

3. **Ejecuta el proyecto con Expo:**
   
   ```bash
   npx expo start
   # o
   expo start
   ```

4. **Escanea el QR con Expo Go** en tu dispositivo móvil para ver la app.

## Estructura principal

- `App.js`: Contiene toda la lógica y UI de la pantalla "Check General".
- `package.json`: Dependencias del proyecto.

## Paleta de colores
- **Primario (Verde Teal):** #00a680
- **Fondo:** #FFFFFF
- **Gris claro:** #E5E7EB
- **Texto principal:** #1F2937
- **Texto secundario:** #6B7280

## Notas de desarrollo
- Los iconos principales usan `@expo/vector-icons` (Ionicons y MaterialCommunityIcons).
- El diseño es completamente responsivo y utiliza fuentes del sistema.
- No se usan librerías de UI externas para asegurar la fidelidad visual.
- Si deseas usar `lucide-react-native`, puedes integrarlo fácilmente en componentes futuros.

## Captura de pantalla

![Check General UI](./screenshot.png)

## Autor
- Desarrollado por [Tu Nombre]

---

¿Dudas o sugerencias? ¡Abre un issue o contacta al autor!
