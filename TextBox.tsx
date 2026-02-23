/*
 * 		Nasip Kapısı
 * 
 * 	Dosya:
 * 		TextBox.tsx
 * 
 * 	Kodlama:
 * 		Burak (Nexor)
 * 
 * 	Tarih:
 * 		22.02.2026, 03:28:02
 */

import { forwardRef, ReactElement } from "react";
import { StyleSheet, TextInput, TextInputProps, View, StyleProp, ViewStyle, Pressable, ColorValue } from "react-native";

export interface CustomTextProps extends TextInputProps
{
    containerStyle?: StyleProp<ViewStyle>;
    textColor?: ColorValue;
    iconSol?: ReactElement;
    iconSolClick?: () => void;
    iconSag?: ReactElement;
    iconSagClick?: () => void;
}

export const TextBox = forwardRef<TextInput, CustomTextProps>((props, ref) =>
{
    return (
        <View style={[styles.container, props.containerStyle]}>
            {props.iconSol && <Pressable style={styles.solIcon} hitSlop={10} pointerEvents="box-only" onPress={props.iconSolClick}>{props.iconSol}</Pressable>}
            <TextInput
                ref={ref}
                style={[styles.box, { color: props.textColor ?? 'rgba(255, 255, 255, 0.85)' }]} 
                placeholder="TextBox"
                placeholderTextColor="rgba(255, 255, 255, 0.5)"
                {...props}
            />
            {props.iconSag && <Pressable style={styles.sagIcon} onPress={props.iconSagClick}>{props.iconSag}</Pressable>}
        </View>
    )
})

const styles = StyleSheet.create(
{
    container:
    {
        flexDirection: 'row',
        justifyContent: 'flex-start',
        alignItems: 'center',
        borderWidth: 1,
        borderRadius: 8,
        backgroundColor: 'rgba(0, 0, 0, 0.1)',
        borderColor: 'rgba(255, 255, 255, 0.2)',
    },

    box:
    {
        flex: 1,
    },

    solIcon:
    {
        paddingLeft: 10,
        paddingRight: 5,
    },

    sagIcon:
    {
        paddingLeft: 5,
        paddingRight: 10,
    },
})