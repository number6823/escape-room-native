import React, { useState, useRef } from 'react';
import {
    View,
    Text,
    Pressable,
    Animated,
    StyleSheet,
    Platform,
} from 'react-native';
import { gameEffects } from '@/utils/gameEffects';

export type LockStatus = 'LOCKED' | 'CHECKING' | 'GRANTED' | 'DENIED';

interface VaultLockProps {
    codeLength?: number;
    title?: string;
    onUnlockAttempt: (code: string) => Promise<boolean>;
    onSuccessAnimationEnd?: () => void;
}

export const VaultLock: React.FC<VaultLockProps> = ({
                                                        codeLength = 4,
                                                        title = 'SECURITY VAULT',
                                                        onUnlockAttempt,
                                                        onSuccessAnimationEnd,
                                                    }) => {
    const [inputCode, setInputCode] = useState<string>('');
    const [status, setStatus] = useState<LockStatus>('LOCKED');

    // 1. 애니메이션 컨트롤러
    const shackleAnim = useRef(new Animated.Value(0)).current; // 쇠고리 튕김
    const shakeAnim = useRef(new Animated.Value(0)).current;   // 금고 좌우 흔들림
    const flashAnim = useRef(new Animated.Value(0)).current;   // 해제 시 에메랄드 섬광

    // 키패드 입력 핸들러
    const handleKeyPress = (num: string) => {
        if (status === 'CHECKING' || status === 'GRANTED') return;
        if (inputCode.length >= codeLength) return;

        gameEffects.buttonPress();
        setInputCode((prev) => prev + num);
    };

    // 한 글자 지우기
    const handleDelete = () => {
        if (status === 'CHECKING' || status === 'GRANTED') return;
        gameEffects.buttonPress();
        setInputCode((prev) => prev.slice(0, -1));
    };

    // 전체 초기화
    const handleClear = () => {
        if (status === 'CHECKING' || status === 'GRANTED') return;
        gameEffects.buttonPress();
        setInputCode('');
        setStatus('LOCKED');
    };

    // 실패 시 좌우 진동 (Shake) 애니메이션
    const triggerShake = () => {
        gameEffects.accessDenied();
        setStatus('DENIED');

        shakeAnim.setValue(0);
        Animated.sequence([
            Animated.timing(shakeAnim, { toValue: -12, duration: 40, useNativeDriver: Platform.OS !== 'web' }),
            Animated.timing(shakeAnim, { toValue: 12, duration: 40, useNativeDriver: Platform.OS !== 'web' }),
            Animated.timing(shakeAnim, { toValue: -8, duration: 40, useNativeDriver: Platform.OS !== 'web' }),
            Animated.timing(shakeAnim, { toValue: 8, duration: 40, useNativeDriver: Platform.OS !== 'web' }),
            Animated.timing(shakeAnim, { toValue: 0, duration: 40, useNativeDriver: Platform.OS !== 'web' }),
        ]).start(() => {
            setTimeout(() => {
                setInputCode('');
                setStatus('LOCKED');
            }, 700);
        });
    };

    // 성공 시 찰칵 튀어오름 (Spring) + 섬광 (Flash)
    const triggerUnlock = () => {
        gameEffects.unlockSuccess();
        setStatus('GRANTED');

        Animated.parallel([
            // 쇠고리가 위로 38px 튕겨 오름 + 살짝 기울어짐
            Animated.spring(shackleAnim, {
                toValue: 1,
                friction: 4,
                tension: 80,
                useNativeDriver: Platform.OS !== 'web',
            }),
            // 에메랄드 섬광 점등
            Animated.sequence([
                Animated.timing(flashAnim, { toValue: 1, duration: 150, useNativeDriver: Platform.OS !== 'web' }),
                Animated.timing(flashAnim, { toValue: 0.3, duration: 300, useNativeDriver: Platform.OS !== 'web' }),
            ]),
        ]).start(() => {
            if (onSuccessAnimationEnd) {
                setTimeout(onSuccessAnimationEnd, 600);
            }
        });
    };

    // 해제(UNLOCK) 버튼 클릭 시 검증
    const handleSubmit = async () => {
        if (status === 'CHECKING' || status === 'GRANTED') return;
        if (inputCode.length === 0) return;

        setStatus('CHECKING');
        const isSuccess = await onUnlockAttempt(inputCode);

        if (isSuccess) {
            triggerUnlock();
        } else {
            triggerShake();
        }
    };

    // 쇠고기 스프링 보간 (위로 이동 및 각도 회전)
    const shackleTranslateY = shackleAnim.interpolate({
        inputRange: [0, 1],
        outputRange: [0, -36],
    });

    const shackleRotate = shackleAnim.interpolate({
        inputRange: [0, 1],
        outputRange: ['0deg', '8deg'],
    });

    // 상태 LED 텍스트 및 색상 매핑
    const getStatusText = () => {
        switch (status) {
            case 'CHECKING': return 'VERIFYING...';
            case 'GRANTED': return 'ACCESS GRANTED';
            case 'DENIED': return 'ACCESS DENIED';
            default: return 'STATUS: LOCKED';
        }
    };

    const getStatusColor = () => {
        switch (status) {
            case 'CHECKING': return '#facc15'; // 노랑
            case 'GRANTED': return '#10b981';  // 초록
            case 'DENIED': return '#ef4444';   // 빨강
            default: return '#f87171';
        }
    };

    return (
        <Animated.View
            style={[
                styles.container,
                { transform: [{ translateX: shakeAnim }] },
            ]}
        >
            {/* 1. 상단 강철 자물쇠 고리 (Shackle) */}
            <View style={styles.shackleBase}>
                <Animated.View
                    style={[
                        styles.shackle,
                        {
                            transform: [
                                { translateY: shackleTranslateY },
                                { rotate: shackleRotate },
                            ],
                        },
                    ]}
                />
            </View>

            {/* 2. 메인 강철 금고 외벽 */}
            <View style={styles.vaultBody}>
                {/* 네 모서리 강철 볼트(리벳) */}
                <View style={[styles.bolt, styles.boltTopLeft]} />
                <View style={[styles.bolt, styles.boltTopRight]} />
                <View style={[styles.bolt, styles.boltBottomLeft]} />
                <View style={[styles.bolt, styles.boltBottomRight]} />

                {/* 상단 명판 및 상태 LED */}
                <Text style={styles.vaultTitle}>{title}</Text>
                <View style={styles.statusBar}>
                    <View
                        style={[
                            styles.ledIndicator,
                            { backgroundColor: getStatusColor(), shadowColor: getStatusColor() },
                        ]}
                    />
                    <Text style={[styles.statusText, { color: getStatusColor() }]}>
                        {getStatusText()}
                    </Text>
                </View>

                {/* 매립형 음각 CRT 디스플레이 */}
                <View style={styles.screen}>
                    <View style={styles.screenScanline} />
                    <View style={styles.displayRow}>
                        {Array.from({ length: codeLength }).map((_, index) => (
                            <View key={index} style={styles.digitBox}>
                                <Text style={styles.digitText}>
                                    {inputCode[index] ? inputCode[index] : '_'}
                                </Text>
                            </View>
                        ))}
                    </View>
                </View>

                {/* 3D 기계식 입체 키패드 (1 ~ 9) */}
                <View style={styles.keypadGrid}>
                    {['1', '2', '3', '4', '5', '6', '7', '8', '9'].map((num) => (
                        <Pressable
                            key={num}
                            style={({ pressed }) => [
                                styles.keyButton,
                                pressed && styles.keyButtonPressed,
                            ]}
                            onPress={() => handleKeyPress(num)}
                        >
                            <Text style={styles.keyText}>{num}</Text>
                        </Pressable>
                    ))}

                    {/* CLEAR 버튼 */}
                    <Pressable
                        style={({ pressed }) => [
                            styles.keyButton,
                            styles.utilButton,
                            pressed && styles.keyButtonPressed,
                        ]}
                        onPress={handleClear}
                    >
                        <Text style={styles.utilButtonText}>CLR</Text>
                    </Pressable>

                    {/* 0 버튼 */}
                    <Pressable
                        style={({ pressed }) => [
                            styles.keyButton,
                            pressed && styles.keyButtonPressed,
                        ]}
                        onPress={() => handleKeyPress('0')}
                    >
                        <Text style={styles.keyText}>0</Text>
                    </Pressable>

                    {/* DEL 버튼 */}
                    <Pressable
                        style={({ pressed }) => [
                            styles.keyButton,
                            styles.utilButton,
                            pressed && styles.keyButtonPressed,
                        ]}
                        onPress={handleDelete}
                    >
                        <Text style={styles.utilButtonText}>DEL</Text>
                    </Pressable>
                </View>

                {/* UNLOCK 메인 레버 버튼 */}
                <Pressable
                    style={({ pressed }) => [
                        styles.unlockButton,
                        status === 'GRANTED' && styles.unlockButtonSuccess,
                        pressed && styles.unlockButtonPressed,
                    ]}
                    onPress={handleSubmit}
                >
                    <Text style={styles.unlockButtonText}>
                        {status === 'GRANTED' ? 'UNLOCKED' : 'UNLOCK'}
                    </Text>
                </Pressable>
            </View>
        </Animated.View>
    );
};

const styles = StyleSheet.create({
    container: {
        alignItems: 'center',
        justifyContent: 'center',
        marginVertical: 16,
    },
    // 자물쇠 상단 쇠고리
    shackleBase: {
        width: 130,
        height: 60,
        alignItems: 'center',
        justifyContent: 'flex-end',
        zIndex: 1,
    },
    shackle: {
        width: 100,
        height: 80,
        borderWidth: 16,
        borderColor: '#a8946e',
        borderTopLeftRadius: 50,
        borderTopRightRadius: 50,
        borderBottomWidth: 0,
        backgroundColor: 'transparent',
        bottom: -20,
    },
    // 금고 본체
    vaultBody: {
        width: 320,
        backgroundColor: '#2a2217',
        borderRadius: 16,
        borderWidth: 5,
        borderColor: '#4a3b27',
        borderBottomColor: '#17120d',
        borderRightColor: '#17120d',
        padding: 20,
        alignItems: 'center',
        zIndex: 2,
        elevation: 10,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.6,
        shadowRadius: 15,
    },
    // 볼트(나사) 디테일
    bolt: {
        position: 'absolute',
        width: 10,
        height: 10,
        borderRadius: 5,
        backgroundColor: '#7a6a4e',
        borderWidth: 1,
        borderColor: '#5f4e34',
    },
    boltTopLeft: { top: 10, left: 10 },
    boltTopRight: { top: 10, right: 10 },
    boltBottomLeft: { bottom: 10, left: 10 },
    boltBottomRight: { bottom: 10, right: 10 },
    vaultTitle: {
        color: '#a8946e',
        fontSize: 12,
        fontWeight: '800',
        letterSpacing: 3,
        marginBottom: 6,
    },
    statusBar: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 12,
    },
    ledIndicator: {
        width: 8,
        height: 8,
        borderRadius: 4,
        marginRight: 8,
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 1,
        shadowRadius: 6,
    },
    statusText: {
        fontSize: 11,
        fontWeight: '700',
        letterSpacing: 1.5,
    },
    // 매립형 CRT 디스플레이
    screen: {
        width: '100%',
        backgroundColor: '#0a0705',
        borderRadius: 8,
        borderWidth: 2,
        borderColor: '#1d1610',
        borderTopColor: '#000000',
        borderLeftColor: '#000000',
        paddingVertical: 14,
        paddingHorizontal: 16,
        marginBottom: 18,
    },
    screenScanline: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: 'rgba(255, 255, 255, 0.02)',
    },
    displayRow: {
        flexDirection: 'row',
        justifyContent: 'center',
        gap: 12,
    },
    digitBox: {
        width: 38,
        height: 44,
        backgroundColor: '#17120d',
        borderRadius: 6,
        borderWidth: 1,
        borderColor: '#2a2217',
        alignItems: 'center',
        justifyContent: 'center',
    },
    digitText: {
        color: '#e0b04a',
        fontSize: 22,
        fontWeight: '900',
        fontFamily: Platform.OS === 'ios' ? 'Courier' : 'monospace',
        textShadowColor: 'rgba(56, 189, 248, 0.7)',
        textShadowOffset: { width: 0, height: 0 },
        textShadowRadius: 8,
    },
    // 키패드 그리드
    keypadGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
        width: '100%',
        gap: 10,
        marginBottom: 16,
    },
    // 입체 버튼 (평상시)
    keyButton: {
        width: '30%',
        height: 52,
        backgroundColor: '#4a3b27',
        borderRadius: 8,
        borderWidth: 1,
        borderColor: '#5f4e34',
        borderBottomWidth: 4,
        borderBottomColor: '#17120d',
        alignItems: 'center',
        justifyContent: 'center',
    },
    // 입체 버튼 (눌렸을 때: 푹 들어가며 그림자 압축)
    keyButtonPressed: {
        transform: [{ translateY: 3 }],
        borderBottomWidth: 1,
        backgroundColor: '#2a2217',
        borderColor: '#e0b04a',
    },
    keyText: {
        color: '#f3ead8',
        fontSize: 18,
        fontWeight: '800',
    },
    utilButton: {
        backgroundColor: '#2a2217',
    },
    utilButtonText: {
        color: '#a8946e',
        fontSize: 13,
        fontWeight: '700',
    },
    // UNLOCK 레버 버튼
    unlockButton: {
        width: '100%',
        height: 48,
        backgroundColor: '#a8741a',
        borderRadius: 8,
        borderWidth: 1,
        borderColor: '#e0b04a',
        borderBottomWidth: 4,
        borderBottomColor: '#6e4a10',
        alignItems: 'center',
        justifyContent: 'center',
    },
    unlockButtonPressed: {
        transform: [{ translateY: 3 }],
        borderBottomWidth: 1,
    },
    unlockButtonSuccess: {
        backgroundColor: '#059669',
        borderColor: '#34d399',
        borderBottomColor: '#047857',
    },
    unlockButtonText: {
        color: '#ffffff',
        fontSize: 15,
        fontWeight: '900',
        letterSpacing: 2,
    },
});