import React, { useState } from 'react';
import {
  TextInput,
  StyleSheet,
  View,
  Text,
  TouchableOpacity,
} from 'react-native';

interface CustomInputProps {
  placeholder: string;
  value: string;
  onChangeText: (text: string) => void;
  secureTextEntry?: boolean;
  label?: string;
  icon?: string;
  error?: string;
  multiline?: boolean;
  numberOfLines?: number;
}

const CustomInput: React.FC<CustomInputProps> = ({
  placeholder,
  value,
  onChangeText,
  secureTextEntry = false,
  label,
  icon = '',
  error = '',
  multiline = false,
  numberOfLines = 1,
}) => {
  const [isFocused, setIsFocused] = useState(false);
  const [showPassword, setShowPassword] = useState(!secureTextEntry);

  const getEmojiByLabel = () => {
    if (icon) return icon;
    
    const labelLower = label?.toLowerCase() || '';
    if (labelLower.includes('email')) return '📧';
    if (labelLower.includes('password')) return '🔒';
    if (labelLower.includes('nama') || labelLower.includes('name')) return '👤';
    if (labelLower.includes('telepon') || labelLower.includes('phone')) return '📱';
    if (labelLower.includes('alamat') || labelLower.includes('address')) return '🏠';
    if (labelLower.includes('pesan') || labelLower.includes('message')) return '💬';
    return '✨';
  };

  return (
    <View style={styles.container}>
      {label && (
        <View style={styles.labelContainer}>
          <Text style={styles.label}>
            {getEmojiByLabel()} {label}
          </Text>
        </View>
      )}

      <View style={[
        styles.inputWrapper,
        isFocused && styles.inputWrapperFocused,
        error && styles.inputWrapperError,
        multiline && styles.inputWrapperMultiline,
      ]}>
        <TextInput
          style={[
            styles.input,
            multiline && styles.inputMultiline,
            { textAlignVertical: multiline ? 'top' : 'center' }
          ]}
          placeholder={placeholder}
          placeholderTextColor="#C5B9AC"
          value={value}
          onChangeText={onChangeText}
          secureTextEntry={secureTextEntry && !showPassword}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          multiline={multiline}
          numberOfLines={multiline ? numberOfLines : 1}
        />
        
        {secureTextEntry && (
          <TouchableOpacity 
            onPress={() => setShowPassword(!showPassword)}
            style={styles.eyeButton}
          >
            <Text style={styles.eyeIcon}>
              {showPassword ? '👁️' : '🙈'}
            </Text>
          </TouchableOpacity>
        )}
      </View>

      {error ? (
        <View style={styles.errorContainer}>
          <Text style={styles.errorText}>⚠️ {error}</Text>
        </View>
      ) : (
        <View style={styles.decorationContainer}>
          <Text style={styles.decorationText}>🌸</Text>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: 20,
    width: '100%',
  },

  labelContainer: {
    marginBottom: 8,
    flexDirection: 'row',
    alignItems: 'center',
  },

  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#8B7D6B',
    letterSpacing: 0.3,
    // fontFamily: 'Poppins-SemiBold',
  },

  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFDF9',
    borderRadius: 20,
    borderWidth: 1.5,
    borderColor: '#F0E6DD',
    overflow: 'hidden',
    shadowColor: '#D4C5B5',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
  },

  inputWrapperFocused: {
    borderColor: '#D6E5F5',
    backgroundColor: '#FFFFFF',
    shadowOpacity: 0.12,
    shadowRadius: 6,
    elevation: 3,
  },

  inputWrapperError: {
    borderColor: '#F5D0D0',
    backgroundColor: '#FFF8F8',
  },

  inputWrapperMultiline: {
    alignItems: 'flex-start',
    minHeight: 80,
  },

  input: {
    flex: 1,
    paddingVertical: 14,
    paddingHorizontal: 16,
    fontSize: 15,
    color: '#6B5E4F',
    fontWeight: '500',
    // fontFamily: 'Nunito-Regular',
  },

  inputMultiline: {
    paddingTop: 14,
    paddingBottom: 14,
    height: 'auto',
  },

  eyeButton: {
    paddingHorizontal: 12,
    paddingVertical: 10,
  },

  eyeIcon: {
    fontSize: 18,
    opacity: 0.6,
  },

  errorContainer: {
    marginTop: 6,
    marginLeft: 8,
  },

  errorText: {
    fontSize: 12,
    color: '#D4956B',
    fontWeight: '500',
  },

  decorationContainer: {
    marginTop: 4,
    marginLeft: 8,
  },

  decorationText: {
    fontSize: 10,
    opacity: 0.5,
  },
});

export default CustomInput;