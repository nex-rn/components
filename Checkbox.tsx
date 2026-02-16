/*
 * 		Animated Checkbox
 * 
 * 	Dosya:
 * 		Checkbox.tsx
 * 
 * 	Kodlama:
 * 		Burak (Nexor)
 * 
 * 	Tarih:
 * 		15.02.2026, 13:08:15
 */

import { useEffect } from "react";
import { Lucide } from "@react-native-vector-icons/lucide";
import { Pressable, StyleSheet } from "react-native";
import Animated, { useAnimatedStyle, useSharedValue, withTiming, interpolateColor } from "react-native-reanimated";

interface CheckboxProps {
    checked: boolean;
    onCheckedChange: (checked: boolean) => void;
    size?: number;
    unCheckedColor?: string;
    checkedColor?: string;
    borderWidth?: number;
    borderColor?: string;
    borderRadius?: number;
    iconSize?: number;
    iconColor?: string;
}

export function Checkbox({ checked, onCheckedChange, size = 18, unCheckedColor = "#ffffff", borderWidth = 1, borderColor = "#2563eb", borderRadius = 4, checkedColor = "#2563eb", iconSize = size - (borderWidth * 2), iconColor = "#ffffff" } : CheckboxProps)
{
    const pointerValue = useSharedValue(0);

    const animStyle = useAnimatedStyle(() => ({
        backgroundColor: interpolateColor(pointerValue.value, [0, 1], [unCheckedColor, checkedColor]),
    }))

    const checkAnimStyle = useAnimatedStyle(() => ({
        transform: [{ scale: pointerValue.value }],
    }))

    useEffect(() => {
        pointerValue.value = withTiming(checked ? 1 : 0, { duration: 400 });
    }, [checked]);

    return (
        <Pressable style={styles.centerItem} onPress={() => onCheckedChange(!checked)}>
            <Animated.View style={[styles.centerItem, animStyle, { width: size, height: size, borderWidth, borderColor, borderRadius}]}>
                <Animated.View style={checkAnimStyle}>
                    <Lucide name="check" size={iconSize} color={iconColor} />
                </Animated.View>
            </Animated.View>
        </Pressable>
    )
}

const styles = StyleSheet.create(
{
    centerItem: {
        justifyContent: "center",
        alignItems: "center",
    }
});