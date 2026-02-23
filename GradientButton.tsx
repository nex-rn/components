/*
 * 		Nasip Kapısı
 * 
 * 	Dosya:
 * 		GradientButton.tsx
 * 
 * 	Kodlama:
 * 		Burak (Nexor)
 * 
 * 	Tarih:
 * 		21.02.2026, 19:07:19
 */

import React from 'react';
import { Pressable, Text, ViewStyle, TextStyle, View } from 'react-native';
import Animated from 'react-native-reanimated';
import LinearGradient from 'react-native-linear-gradient';
import { StyleSheet } from 'react-native-unistyles';
import { fontScale, scale, verticalScale } from '../../utils/responsive';

interface GradientButtonProps
{
    // Stiller
    buttonStyle?: ViewStyle;
    textStyle?: TextStyle;

    // Metin
    textLabel: string;

    // Icon
    icon?: React.ReactNode;
    iconPosition?: 'left' | 'right';

    // Görünüm
    transparent?: boolean;
    borderColor?: string;
    borderWidth?: number;
    boxShadow?: string;
    colors?: string[];
    fullWidth?: boolean; // Dikey içerikte {true}, yatay içerikte {false}

    // Callback
    onPress?: () => void;
}

export function GradientButton({
    textLabel,
    onPress,
    buttonStyle,
    textStyle,
    icon,
    iconPosition = 'left',
    transparent = false,
    borderColor,
    borderWidth,
    boxShadow,
    colors = ['#d4af35', '#b38728'],
    fullWidth = false,
}: GradientButtonProps)
{
    const content = (
        <View style={styles.inner}>
            {icon && iconPosition === 'left' && <View style={styles.iconLeft}>{icon}</View>}
            <Text style={[styles.text, textStyle]}>{textLabel}</Text>
            {icon && iconPosition === 'right' && <View style={styles.iconRight}>{icon}</View>}
        </View>
    );

    return (
        <Pressable onPress={onPress} style={fullWidth ? { alignSelf: 'stretch' } : { flex: 1 }}>
            {({ pressed }) => (
                <Animated.View style={[{ opacity: pressed ? 0.7 : 1, transitionDuration: '200ms' }]}>
                    {transparent ? (
                        <View style={[
                            styles.button,
                            borderColor && { borderColor },
                            borderWidth !== undefined && { borderWidth },
                            boxShadow && { boxShadow },
                            { backgroundColor: 'transparent' },
                            buttonStyle,
                        ]}>
                            {content}
                        </View>
                    ) : (
                        <LinearGradient
                            colors={colors}
                            start={{ x: 0, y: 0 }}
                            end={{ x: 1, y: 0 }}
                            style={[
                                styles.button,
                                borderColor !== undefined && { borderColor },
                                borderWidth !== undefined && { borderWidth },
                                boxShadow !== undefined && { boxShadow },
                                buttonStyle,
                            ]}
                        >
                            {content}
                        </LinearGradient>
                    )}
                </Animated.View>
            )}
        </Pressable>
    );
}

const styles = StyleSheet.create(
{
    button: {
        alignItems: 'center',
        // borderRadius: scale(999),
    },

    inner: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
    },

    iconLeft: {
        marginRight: scale(8),
    },

    iconRight: {
        marginLeft: scale(8),
    },

    text: {
        color: '#0e2318',
        fontSize: fontScale(14),
        fontWeight: 'bold',
    },
});