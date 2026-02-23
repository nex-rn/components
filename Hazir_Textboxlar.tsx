/*
 * 		Hesap Defterim Uygulaması
 * 
 * 	Dosya:
 * 		Hazir_Textboxlar.tsx
 * 
 * 	Kodlama:
 * 		Burak (Nexor)
 * 
 * 	Tarih:
 * 		25.11.2025, 18:01:02
 */

import { TextInput } from "react-native";
import { TextBox, CustomTextProps } from "./TextBox";
import { Feather } from "@react-native-vector-icons/feather";
import { MaterialDesignIcons } from "@react-native-vector-icons/material-design-icons";
import { useState, forwardRef } from "react";

interface Props extends CustomTextProps {}

export const TextBox_Isim = forwardRef<TextInput, Props>((props, ref) =>
{
    return (
        <TextBox
            ref={ref}
            iconSol={<Feather name="user" size={17} color="#93C5FD" />}
            placeholder="Adınız Girin"
            maxLength={50}
            autoCapitalize="words"   // isim için ilk harf büyük
            autoCorrect={false}      // otomatik düzeltme kapalı
            keyboardType="default"   // isim için uygun
            textContentType="givenName" // sadece ad (iOS otomatik doldurma)
            autoComplete="given-name"   // Android/iOS uyumlu
            {...props}
        />
    )
})

export const TextBox_Kullanici_Adi = forwardRef<TextInput, Props>((props, ref) =>
{
    return (
        <TextBox
            ref={ref}
            iconSol={<Feather name="at-sign" size={17} color="#93C5FD" />}
            placeholder="Kullanıcı Adı"
            maxLength={30}
            autoCapitalize="none"        // kullanıcı adı küçük harf
            autoCorrect={false}          // otomatik düzeltme kapalı
            autoComplete="username"      // kullanıcı adı otomatik doldurma
            keyboardType="default"
            textContentType="username"   // iOS otomatik doldurma
            {...props}
        />
    )
})

export const TextBox_Aciklama = forwardRef<TextInput, Props>((props, ref) => 
{
    return (
        <TextBox
            ref={ref}
            placeholder="Mart ayı maaşı"
            maxLength={100}
            autoCapitalize="sentences"
            autoCorrect={false}
            keyboardType="default"
            textContentType="none"
            autoComplete="off"
            {...props}
        />
    );
});

export const TextBox_Mail = forwardRef<TextInput, Props>((props, ref) =>
{
    return (
        <TextBox
            ref={ref}
            iconSol={<Feather name="mail" size={17} color="#93C5FD" />}
            placeholder="ornek@gmail.com"
            maxLength={255}
            autoCapitalize="none"        // e-mail için büyük harf kapalı olmalı
            autoCorrect={false}          // e-mail için otomatik düzeltme kapalı
            keyboardType="email-address" // mail klavyesi
            textContentType="emailAddress"
            autoComplete="email"         // Android & iOS otomatik doldurma
            inputMode="email"            // web / react-native-web uyumu
            {...props}
        />
    )
})

export const TextBox_Sifre = forwardRef<TextInput, Props>((props, ref) =>
{
    const [gizle, setGizle] = useState(true);
    return (
        <TextBox
            ref={ref}
            iconSol={<MaterialDesignIcons name="lock" size={17} color="#9F8A2F" />}
            iconSag={<Feather name={gizle ? "eye" : "eye-off"} size={17} color="#9F8A2F" />}
            placeholder="••••••••••"
            secureTextEntry={gizle}
            iconSagClick={() => setGizle(!gizle)}
            maxLength={60}
            autoCapitalize="none"          // Şifre büyük harfle başlamamalı
            autoCorrect={false}            // Otomatik düzeltme kapalı
            keyboardType="default"         // Şifre için en güvenli seçenek
            textContentType="password"     // iOS otomatik doldurma
            autoComplete="password"        // Android/iOS otomatik doldurma
            inputMode="text"               // web/platform uyumu
            {...props}
        />
    )
})

export const TextBox_Sayi = forwardRef<TextInput, Props>((props, ref) =>
{
    const handleChangeText = (text: string) =>
    {
        // Sadece rakamları al
        let numeric = text.replace(/[^0-9]/g, '');

        // Başındaki sıfırları temizle (sıfır tek başına ise kalsın)
        numeric = numeric.replace(/^0+(?=\d)/, '');

        // Binlik ayırma
        const formatted = numeric.replace(/\B(?=(\d{3})+(?!\d))/g, ".");

        props.onChangeText?.(formatted);
    };

    const { onChangeText, ...restProps } = props;

    return (
        <TextBox
            ref={ref}
            placeholder="0"
            maxLength={21}
            keyboardType="numeric"
            inputMode="numeric"
            onChangeText={handleChangeText}
            {...restProps}
        />
    );
});

export const TextBox_Kod = forwardRef<TextInput, Props>((props, ref) =>
{
    const handleChangeText = (text: string) =>
    {
        // Rakam dışı ve '-' dışındakileri temizle
        let t = text.replace(/[^0-9\-]/g, '');

        // Birden fazla '-' olmasına izin verme
        t = t.replace(/-/g, (match, offset) => offset === t.indexOf('-') ? '-' : '');

        // Eğer '-' yoksa ve 3 rakamdan fazla yazıldıysa '-' ekle
        let numericOnly = t.replace(/-/g, '');

        if (!t.includes('-') && numericOnly.length > 3)
        {
            t = numericOnly.slice(0, 3) + '-' + numericOnly.slice(3);
        }

        // Sonucu parent’a gönder
        props.onChangeText?.(t);
    };

    const { onChangeText, ...restProps } = props;

    return (
        <TextBox
            ref={ref}
            placeholder="256-512"
            maxLength={7}
            keyboardType="numeric"
            inputMode="numeric"
            onChangeText={handleChangeText}
            {...restProps}
        />
    );
});