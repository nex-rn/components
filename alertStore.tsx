/*
 * 		Nasip Kapısı
 * 
 * 	Dosya:
 * 		alertStore.tsx
 * 
 * 	Kodlama:
 * 		Burak (Nexor)
 * 
 * 	Tarih:
 * 		22.02.2026, 14:11:59
 */

import { create } from 'zustand'

export type AlertTip = 'success' | 'error' | 'warning' | 'info'

export const AlertRenkler = {
    success: {
        background: '#1a4e2bff',
        icon:       '#4ade80',
        baslik:     '#86efac',
        icerik:     '#86efac',
    },
    error: {
        background: '#722525ff',
        icon:       '#f87171',
        baslik:     '#fca5a5',
        icerik:     '#fca5a5',
    },
    warning: {
        background: '#4e3613ff',
        icon:       '#fbbf24',
        baslik:     '#fcd34d',
        icerik:     '#fcd34d',
    },
    info: {
        background: '#0e2a3d',
        icon:       '#60a5fa',
        baslik:     '#93c5fd',
        icerik:     '#93c5fd',
    },
}

export const AlertIkonlar: Record<AlertTip, string> = {
    success: 'check-circle',
    error:   'x-octagon',
    warning: 'alert-triangle',
    info:    'info',
}

interface AlertProps
{
    gozukme_durumu: boolean
    tip: AlertTip
    baslik: string
    mesaj: string
    gizleme_suresi: number
    goster: (tip: AlertTip, baslik: string, mesaj: string, gizleme_suresi?: number) => void
    gizle: () => void
}

let _timer: ReturnType<typeof setTimeout> | null = null

export const useAlert = create<AlertProps>((set) => ({
    gozukme_durumu: false,
    tip: 'info',
    baslik: '',
    mesaj: '',
    gizleme_suresi: 3000,

    goster: (tip, baslik, mesaj, gizleme_suresi = 3000) =>
    {
        if (_timer) clearTimeout(_timer)

        set({ gozukme_durumu: true, tip, baslik, mesaj, gizleme_suresi })

        if (gizleme_suresi > 0)
        {
            _timer = setTimeout(() =>
            {
                set({ gozukme_durumu: false })
                _timer = null
            }, gizleme_suresi)
        }
    },

    gizle: () =>
    {
        if (_timer) clearTimeout(_timer)
        _timer = null
        set({ gozukme_durumu: false })
    },
}))

export const alertGoster = (tip: AlertTip, baslik: string, mesaj: string, gizleme_suresi: number = 3000) =>
    useAlert.getState().goster(tip, baslik, mesaj, gizleme_suresi)

export const alertGizle = () => useAlert.getState().gizle()