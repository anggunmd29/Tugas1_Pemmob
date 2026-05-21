import React from 'react';
import {
  TouchableOpacity,
  Text,
  StyleSheet,
  ViewStyle,
  TextStyle,
} from 'react-native';

interface CustomButtonProps {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary' | 'danger' | 'success' | 'warning';
  disabled?: boolean;
  icon?: string;
  size?: 'small' | 'medium' | 'large';
  fullWidth?: boolean;
}

const CustomButton: React.FC<CustomButtonProps> = ({
  title,
  onPress,
  variant = 'primary',
  disabled = false,
  icon = '',
  size = 'medium',
  fullWidth = false,
}) => {
  const getBackgroundColor = () => {
    if (disabled) return '#E8E0D9'; // Soft taupe

    switch (variant) {
      case 'secondary':
        return '#C9E9DC'; // Soft mint
      case 'danger':
        return '#F5D0D0'; // Soft blush red
      case 'success':
        return '#D4E8D4'; // Soft sage green
      case 'warning':
        return '#FCE4C9'; // Soft peach
      default:
        return '#D6E5F5'; // Soft baby blue
    }
  };

  const getTextColor = () => {
    if (disabled) return '#B0A89C';
    
    switch (variant) {
      case 'danger':
        return '#C96B6B';
      case 'warning':
        return '#D4956B';
      default:
        return '#7B8A9B';
    }
  };

  const getButtonIcon = () => {
    if (icon) return icon;
    
    switch (variant) {
      case 'secondary':
        return '✨';
      case 'danger':
        return '💔';
      case 'success':
        return '✓';
      case 'warning':
        return '⚠️';
      default:
        return '🌟';
    }
  };

  const getSizeStyles = (): ViewStyle => {
    switch (size) {
      case 'small':
        return {
          paddingVertical: 8,
          paddingHorizontal: 16,
          borderRadius: 20,
        };
      case 'large':
        return {
          paddingVertical: 16,
          paddingHorizontal: 32,
          borderRadius: 32,
        };
      default:
        return {
          paddingVertical: 12,
          paddingHorizontal: 24,
          borderRadius: 28,
        };
    }
  };

  const getFontSize = (): number => {
    switch (size) {
      case 'small': return 13;
      case 'large': return 17;
      default: return 15;
    }
  };

  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={disabled}
      activeOpacity={0.7}
      style={[
        styles.container,
        getSizeStyles(),
        {
          backgroundColor: getBackgroundColor(),
          width: fullWidth ? '100%' : 'auto',
        },
      ]}
    >
      <Text style={[
        styles.text,
        { 
          color: getTextColor(),
          fontSize: getFontSize(),
        }
      ]}>
        {getButtonIcon()} {title} {getButtonIcon()}
      </Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 6,
    shadowColor: '#D4C5B5',
    shadowOffset: {
      width: 0,
      height: 3,
    },
    shadowOpacity: 0.15,
    shadowRadius: 6,
    elevation: 3,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.5)',
  },
  text: {
    fontWeight: '600',
    letterSpacing: 0.5,
    // Untuk font custom, kamu bisa tambahkan fontFamily seperti:
    // fontFamily: 'Poppins-SemiBold', atau 'Nunito-SemiBold'
  },
});

export default CustomButton;