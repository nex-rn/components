/*
 * 		Nasip Kapısı
 * 
 * 	Dosya:
 * 		GlowEffect.tsx
 * 
 * 	Kodlama:
 * 		Burak (Nexor)
 * 
 * 	Tarih:
 * 		22.02.2026, 03:18:50
 */

import { useEffect, useState } from "react"
import { Dimensions, StyleSheet, View } from "react-native"
import Svg, { Defs, RadialGradient, Rect, Stop } from "react-native-svg"

interface ScreenBackgroundProps {
    children: React.ReactNode
    backgroundColor?: string
    glowColor?: string
}

export function GlowEffect({
    children,
    backgroundColor = '#0e2318',
    glowColor = '#d4af35',
}: ScreenBackgroundProps)
{
    const [dims, setDims] = useState(Dimensions.get('window'))

    useEffect(() => {
        const sub = Dimensions.addEventListener('change', ({ window }) => {
            setDims(window)
        })
        return () => sub.remove()
    }, [])

    const isLandscape = dims.width > dims.height

    return (
        <View style={[styles.root, { backgroundColor }]}>
            <Svg style={StyleSheet.absoluteFill} pointerEvents="none">
                <Defs>
                    <RadialGradient
                        id="glow"
                        cx="50%"
                        cy={isLandscape ? "50%" : "45%"}
                        rx={isLandscape ? "50%" : "70%"}
                        ry={isLandscape ? "80%" : "50%"}
                    >
                        <Stop offset="0%"   stopColor={glowColor} stopOpacity="0.35" />
                        <Stop offset="35%"  stopColor={glowColor} stopOpacity="0.15" />
                        <Stop offset="70%"  stopColor={glowColor} stopOpacity="0.05" />
                        <Stop offset="100%" stopColor={glowColor} stopOpacity="0"    />
                    </RadialGradient>
                </Defs>
                <Rect x="0" y="0" width={dims.width} height={dims.height} fill="url(#glow)" />
            </Svg>

            {children}
        </View>
    )
}

const styles = StyleSheet.create({
    root: {
        flex: 1,
        overflow: 'hidden',
    },
})