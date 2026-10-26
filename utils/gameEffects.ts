import { Platform } from 'react-native';
import * as Haptics from 'expo-haptics';

interface WebAudioWindow extends Window {
    webkitAudioContext?: typeof AudioContext;
}

class SoundSynthesizer {
    private audioContext: AudioContext | null = null;

    private getAudioContext(): AudioContext | null {
        if (Platform.OS !== 'web' || typeof window === 'undefined') {
            return null;
        }

        if (!this.audioContext) {
            const audioWindow = window as unknown as WebAudioWindow;
            const AudioCtxClass = window.AudioContext || audioWindow.webkitAudioContext;
            if (AudioCtxClass) {
                this.audioContext = new AudioCtxClass();
            }
        }

        if (this.audioContext && this.audioContext.state === 'suspended') {
            void this.audioContext.resume();
        }

        return this.audioContext;
    }

    playKeypadSound(): void {
        const ctx = this.getAudioContext();
        if (!ctx) return;

        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        osc.type = 'triangle';
        osc.frequency.setValueAtTime(800, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(120, ctx.currentTime + 0.04);

        gain.gain.setValueAtTime(0.3, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.04);

        osc.connect(gain);
        gain.connect(ctx.destination);

        osc.start(ctx.currentTime);
        osc.stop(ctx.currentTime + 0.04);
    }

    playUnlockSound(): void {
        const ctx = this.getAudioContext();
        if (!ctx) return;

        const osc1 = ctx.createOscillator();
        const gain1 = ctx.createGain();
        osc1.type = 'square';
        osc1.frequency.setValueAtTime(320, ctx.currentTime);
        osc1.frequency.exponentialRampToValueAtTime(60, ctx.currentTime + 0.12);

        gain1.gain.setValueAtTime(0.4, ctx.currentTime);
        gain1.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.12);

        osc1.connect(gain1);
        gain1.connect(ctx.destination);
        osc1.start(ctx.currentTime);
        osc1.stop(ctx.currentTime + 0.12);

        const osc2 = ctx.createOscillator();
        const gain2 = ctx.createGain();
        osc2.type = 'sine';
        osc2.frequency.setValueAtTime(1200, ctx.currentTime + 0.08);
        osc2.frequency.exponentialRampToValueAtTime(400, ctx.currentTime + 0.35);

        gain2.gain.setValueAtTime(0.2, ctx.currentTime + 0.08);
        gain2.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.35);

        osc2.connect(gain2);
        gain2.connect(ctx.destination);
        osc2.start(ctx.currentTime + 0.08);
        osc2.stop(ctx.currentTime + 0.35);
    }

    playErrorSound(): void {
        const ctx = this.getAudioContext();
        if (!ctx) return;

        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(140, ctx.currentTime);
        osc.frequency.setValueAtTime(110, ctx.currentTime + 0.1);

        gain.gain.setValueAtTime(0.35, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.25);

        osc.connect(gain);
        gain.connect(ctx.destination);

        osc.start(ctx.currentTime);
        osc.stop(ctx.currentTime + 0.25);
    }
}

const synth = new SoundSynthesizer();

export const gameEffects = {
    buttonPress(): void {
        if (Platform.OS === 'web') {
            synth.playKeypadSound();
        } else {
            void Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
        }
    },

    unlockSuccess(): void {
        if (Platform.OS === 'web') {
            synth.playUnlockSound();
        } else {
            void Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
        }
    },

    accessDenied(): void {
        if (Platform.OS === 'web') {
            synth.playErrorSound();
        } else {
            void Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
        }
    },
};