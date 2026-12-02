
import { useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { colors } from '../theme/colors';
import { signUp } from '../services/firebase/authService';
import { createUserProfile } from '../services/firebase/userService';

 function getErrorMessage(code) {
  switch (code) {
    case 'auth/invalid-email':
      return 'Cette adresse e-mail n’est pas valide.';
    case 'auth/email-already-in-use':
      return 'Cet e-mail est déjà utilisé.';
    case 'auth/weak-password':
      return 'Le mot de passe est trop faible.';
    default:
      return 'Une erreur est survenue. Réessaie.';
  }
}

export default function SignUpScreen({ navigation }) {
    const [submitting, setSubmitting] = useState(false);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [errorMessage, setErrorMessage] = useState('');
    const [name, setName] = useState('');

    const validateForm = () => {
        const trimedEmail = email.trim();
        const trimedPassword = password.trim();
        const trimedName = name.trim();

        if(!trimedEmail || !trimedPassword || !trimedName) {
            setErrorMessage('Please fill in all fields.');
            return false;
        }

        if(password.length < 8) {
            setErrorMessage('Password must be at least 8 characters long');
            return false;
        }
        setErrorMessage('');
        return true;
       
    };

    const handleSignUp = async () => {
        setErrorMessage('');

        if (!validateForm()) {
            return;
        }

        setSubmitting(true);

        try {
            const cleanEmail = email.trim();
            const cleanName = name.trim();

            const credential = await signUp(cleanEmail, password);
            await createUserProfile(credential.user.uid, {
            displayName: cleanName,
             email: cleanEmail,
}
            );
            console.log('XXI.ARCHIVE account created');
        } catch (error) {
            setErrorMessage(getErrorMessage(error.code));
            console.log(error.code, error.message);
        } finally {
            setSubmitting(false);
        }
    };


    return (
        <View style={styles.container}>

            <Text style={styles.title}>
                Create your account
            </Text>

            <TextInput
                style={styles.input}
                placeholder="Send your name"
                value={name}
                onChangeText={setName}
            />

            <TextInput
                style={styles.input}
                placeholder="Send your email"
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                autoCapitalize="none"
            />

            <TextInput
                style={styles.input}
                placeholder="Enter your password"
                value={password}
                onChangeText={setPassword}
                secureTextEntry={true}
            />

            {errorMessage !== '' && (
                <Text style={styles.error}>
                    {errorMessage}
                </Text>
            )}

            <Pressable
                style={styles.button}
                onPress={handleSignUp}
                disabled={submitting}
            >
                <Text style={styles.buttonText}>
                    {submitting
                        ? 'Creating account...'
                        : 'Create your account'
                    }
                </Text>
            </Pressable>

        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        padding: 20,
        backgroundColor: colors.black,
    },

    title: {
        color: colors.offWhite,
        fontSize: 24,
        marginBottom: 25,
    },

    input: {
        backgroundColor: colors.offWhite,
        padding: 15,
        borderRadius: 8,
        marginBottom: 15,
    },

    button: {
        backgroundColor: colors.red,
        padding: 15,
        borderRadius: 8,
        alignItems: 'center',
    },

    buttonText: {
        color: colors.offWhite,
        fontWeight: 'bold',
    },

    error: {
        color: 'red',
        marginBottom: 15,
    },
});
