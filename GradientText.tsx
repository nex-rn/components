/*
 * 		Nasip Kapısı
 * 
 * 	Dosya:
 * 		GradientText.tsx
 * 
 * 	Kodlama:
 * 		Burak (Nexor)
 * 
 * 	Tarih:
 * 		20.02.2026, 23:48:59
 */

import React from 'react';
import Svg, { Defs, LinearGradient, Stop, Text as SvgText } from 'react-native-svg';
import { fontScale, scale } from '../../utils/responsive';

interface GradientTextProps {
    text: string;
    fontSize?: number;
    fontFamily?: string;
    fontWeight?: string;
}

export function GradientText({
    text,
    fontSize = fontScale(48),
    fontFamily = 'Cinzel-Bold',
    fontWeight = 'bold',
}: GradientTextProps)
{
    const height = fontSize * 1.2;
    const width = scale(text.length * fontSize * 0.65);

    return (
        <Svg height={height} width={width}>
            <Defs>
                <LinearGradient id="altin" x1="0" y1="0" x2="1" y2="0">
                    <Stop offset="0" stopColor="#bf953f" />
                    <Stop offset="0.5" stopColor="#fcf6ba" />
                    <Stop offset="1" stopColor="#b38728" />
                </LinearGradient>
            </Defs>
            <SvgText
                fill="url(#altin)"
                fontSize={fontSize}
                fontWeight={fontWeight}
                fontFamily={fontFamily}
                x={width / 2}
                y={fontSize * 0.85}
                textAnchor="middle"
            >
                {text}
            </SvgText>
        </Svg>
    );
}