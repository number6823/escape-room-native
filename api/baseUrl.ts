import { Platform } from 'react-native';

/**
 * 서버 주소의 단일 출처. .env 의 EXPO_PUBLIC_API_URL 을 읽는다.
 * - 실기기(iPhone 등)에서는 localhost 가 휴대폰 자신을 가리키므로,
 *   .env 에 PC 의 같은 와이파이 IP(예: http://192.168.0.12:8082)를 적어야 한다.
 * - Android 에뮬레이터는 localhost 를 10.0.2.2 로 바꿔 PC 에 접속한다.
 */
export const getBaseUrl = (): string => {
    const envUrl = process.env.EXPO_PUBLIC_API_URL || 'http://localhost:8082';

    if (Platform.OS === 'android') {
        return envUrl.replace('localhost', '10.0.2.2');
    }
    return envUrl;
};
