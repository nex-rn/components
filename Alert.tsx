/*
 * 		Nasip Kapısı
 * 
 * 	Dosya:
 * 		Alert.tsx
 * 
 * 	Kodlama:
 * 		Burak (Nexor)
 * 
 * 	Tarih:
 * 		22.02.2026, 13:22:27
 */

import { LayoutChangeEvent } from "react-native"
import { useAlert, AlertRenkler, AlertIkonlar } from "../../store/alertStore"
import { Feather } from "@react-native-vector-icons/feather"
import { EdgeInsets, useSafeAreaInsets } from "react-native-safe-area-context"
import Animated, { useSharedValue, withTiming, useAnimatedStyle, Easing, interpolateColor } from "react-native-reanimated"
import { useEffect, useRef, useState } from "react"
import { StyleSheet } from "react-native-unistyles"

interface AlertComponentProps {
    yon?: 'top' | 'bottom'
}

export function Alert({ yon = 'bottom' }: AlertComponentProps)
{
    const { gozukme_durumu, tip, baslik, mesaj } = useAlert();
    const insets = useSafeAreaInsets()

    const translateY = useSharedValue(300)
    const colorProgress = useSharedValue(1)
    const alertHeight = useSharedValue(300)

    const renkler = AlertRenkler[tip]
    const ikonAdi = AlertIkonlar[tip]

    const [mevcutRenk, setMevcutRenk] = useState(renkler.background)
    const [hedefRenk, setHedefRenk] = useState(renkler.background)
    const oncekiRenk = useRef(renkler.background)

    const animatedStyle = useAnimatedStyle(() => ({
        transform: [{ translateY: translateY.value }],
        backgroundColor: interpolateColor(
            colorProgress.value,
            [0, 1],
            [mevcutRenk, hedefRenk]
        )
    }))

    const handleLayout = (e: LayoutChangeEvent) =>
    {
        const h = e.nativeEvent.layout.height
        if (h > 0) alertHeight.value = h
    }

    // Başlangıçta ekran dışına al
    useEffect(() =>
    {
        translateY.value = yon === 'bottom' ? alertHeight.value : -alertHeight.value
    }, [])

    // Renk geçişi — sadece alert açıkken ve tip değişince
    useEffect(() =>
    {
        if (!gozukme_durumu) return

        const yeniRenk = AlertRenkler[tip].background
        setMevcutRenk(oncekiRenk.current)
        setHedefRenk(yeniRenk)
        oncekiRenk.current = yeniRenk
        colorProgress.value = 0
        colorProgress.value = withTiming(1, { duration: 300 })

    }, [tip])

    // Açma / kapama
    useEffect(() =>
    {
        if (gozukme_durumu)
        {
            // Rengi direkt set et, geçiş yapma
            const yeniRenk = AlertRenkler[tip].background
            setMevcutRenk(yeniRenk)
            setHedefRenk(yeniRenk)
            oncekiRenk.current = yeniRenk
            colorProgress.value = 1

            translateY.value = withTiming(0, {
                duration: 500,
                easing: Easing.out(Easing.cubic)
            })
        }
        else
        {
            translateY.value = withTiming(
                yon === 'bottom' ? alertHeight.value : -alertHeight.value,
                {
                    duration: 400,
                    easing: Easing.in(Easing.cubic)
                }
            )
        }
    }, [gozukme_durumu])

    return (
        <Animated.View onLayout={handleLayout} style={[styles.root(insets, yon), animatedStyle]}>
            <Animated.View style={styles.row}>
                <Feather name={ikonAdi as any} size={24} color={renkler.icon} />
                <Animated.View style={styles.column}>
                    <Animated.Text style={styles.baslik}>{baslik}</Animated.Text>
                    <Animated.Text style={styles.icerik}>{mesaj}</Animated.Text>
                </Animated.View>
            </Animated.View>
        </Animated.View>
    )
}

const styles = StyleSheet.create(
{
    root: (insets: EdgeInsets, yon: 'top' | 'bottom') => ({
        position: "absolute",
        left: 0,
        right: 0,
        ...(yon === 'bottom' ? {
            bottom: 0,
            paddingTop: 15,
            paddingBottom: insets.bottom + 10, // || 10
        } : {
            top: 0,
            paddingTop: insets.top + 10, // || 10
            paddingBottom: 10,
        }),
        paddingRight: insets.right + 10, // sağ
        paddingLeft: insets.left + 10,
    }),

    row: {
        flexDirection: "row",
        alignItems: "flex-start",
        justifyContent: "flex-start",
        gap: 10,
    },

    column: {
        flexDirection: "column",
        alignItems: "flex-start",
        justifyContent: "flex-start",
        gap: 2,
    },

    baslik: {
        color: "white",
        fontSize: 16,
        fontWeight: "bold",
    },

    icerik: {
        color: "rgba(255, 255, 255, 0.8)",
        fontSize: 14,
        lineHeight: 18,
    },
})