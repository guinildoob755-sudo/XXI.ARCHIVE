// import de libres nécessaires pour le composant SplashScreen
import React, { useEffect, useRef, } from "react";
// importation des composants nécessaires de React Native
import { 
    View,
    Text,
    StyleSheet,
    Animated,
    Image,} from "react-native";
// importation des couleurs définies dans le fichier colors.js
import { colors } from "../theme/colors";
import { LinearGradient } from "expo-linear-gradient";
import logo from '../../assets/logo.png';

// définition du composant SplashScreen. Ce composant représente l'écran de démarrage de l'application. Il affiche un logo animé et un texte.
export default function SplashScreen({ onFinish }) {
    // definition of state variables for managing the animation and loading state
  const opacity = useRef(new Animated.Value(0)).current;
  const scale = useRef(new Animated.Value(0.8)).current;
  const subtitleOpacity = useRef(new Animated.Value(0)).current;

    useEffect(() => {
    // start the animation sequence when the component mounts
    Animated.sequence([

        // animate the opacity and scale of the logo
      Animated.parallel([
        Animated.timing(opacity, {
            toValue: 1,
            duration: 1000,
            useNativeDriver: true,
        }),

        // animate the scale of the logo
        Animated.timing(scale, {
            toValue: 1,
            duration: 1000,
            useNativeDriver: true,
        }),
      ]),

      // Maintenir l'écran visible
        Animated.delay(1000),

        // animate the opacity of the subtitle
        Animated.timing(subtitleOpacity, {
            toValue: 1,
            duration: 1000,
            useNativeDriver: true,
        }),
    ]).start(({ finished }) => {

    if (finished) {
        onFinish?.();
    }

});

     }, [opacity, scale, subtitleOpacity, onFinish]);

    

     return (
    <Animated.View
      style={[
        styles.container,
        { opacity },
      ]}
    >
      <LinearGradient
        colors={colors.gradients.dark.colors}
        start={colors.gradients.dark.start}
        end={colors.gradients.dark.end}
        style={StyleSheet.absoluteFill}
      />

      <View style={styles.logoContainer}>

        
            <Animated.View
  style={{
    opacity,
    transform: [{ scale }],
  }}
>
  <Image
    source={logo}
    style={styles.logo}
    resizeMode="contain"
  />


        </Animated.View>

        <Animated.Text
          style={[
            styles.subtitle,
            { opacity: subtitleOpacity },
          ]}
        >
          TA BIBLIOTHÈQUE CRÉATIVE
        </Animated.Text>


      </View>

      <Text style={styles.footer}>
        XXI.STUDIOS
      </Text>

    </Animated.View>
  );
}

  

  const styles = StyleSheet.create({
    container: {
      flex: 1,
        alignItems: "center",
        justifyContent: "center",
    },
    logoContainer: {
      alignItems: "center",
        justifyContent: "center",
    },
    logo: {
      color: colors.gold,
        fontSize: 28,
        fontWeight: "bold",
    },
    logoDepth: {
        position: "absolute",
        color: colors.black,
        fontSize: 28,
        fontWeight: "bold",
    },
    subtitle: {
      color: colors.gold,
        marginTop: 8,
    },
    footer: {
      position: "absolute",
        bottom: 50, 
        color: colors.sand,
        fontSize: 12,
    },

    logo: {
  width: 350,
  height: 250,
},
    
  });  

