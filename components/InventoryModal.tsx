import React, { useEffect, useMemo, useState } from 'react';
import { View, Text, Pressable, Modal, ScrollView } from 'react-native';
import { InventoryItem } from '@/types/gameType';
import { ITEM_CLUES, KEY_ITEMS } from '@/constants/itemData';
import { ItemIcon } from '@/components/ItemIcon';
import { gameEffects } from '@/utils/gameEffects';
import { cn } from '@/utils/cn';

type Tab = 'ITEMS' | 'NOTES';

interface InventoryPanelProps {
    inventory: InventoryItem[];
    /** 이미 사용한 아이템 id */
    usedItemIds?: string[];
    /** 현재 방에서 "사용하기"가 가능한 아이템 id */
    usableItemIds?: string[];
    onUseItem?: (item: InventoryItem) => void;
    onClose: () => void;
    /** 퍼즐 화면 위에 띄우는 컴팩트 모드 */
    compact?: boolean;
}

/** 소지품 + 단서 노트. 모달과 퍼즐 위 하단 시트에서 공통으로 쓴다. */
export function InventoryPanel({
    inventory,
    usedItemIds = [],
    usableItemIds = [],
    onUseItem,
    onClose,
    compact = false,
}: InventoryPanelProps) {
    const [tab, setTab] = useState<Tab>('ITEMS');
    const [selectedId, setSelectedId] = useState<string | null>(null);

    // 가장 최근에 얻은 아이템을 기본 선택
    useEffect(() => {
        if (inventory.length === 0) {
            setSelectedId(null);
        } else if (!selectedId || !inventory.some((i) => i.id === selectedId)) {
            setSelectedId(inventory[inventory.length - 1].id);
        }
    }, [inventory, selectedId]);

    const selectedItem = inventory.find((i) => i.id === selectedId) ?? null;
    const clue = selectedItem ? ITEM_CLUES[selectedItem.id] : null;
    const isUsed = selectedItem ? usedItemIds.includes(selectedItem.id) : false;
    const isUsable = selectedItem ? usableItemIds.includes(selectedItem.id) && !isUsed : false;
    const useLabel = useMemo(() => {
        if (!selectedItem) return '';
        const rule = Object.values(KEY_ITEMS).find((r) => r.item.id === selectedItem.id);
        return rule?.useLabel ?? '사용하기';
    }, [selectedItem]);

    // 5번 방 최종 코드 메모: 얻은 단서만 숫자로 채워진다
    const codeSlots = useMemo(() => {
        const slots: (string | null)[] = [null, null, null];
        inventory.forEach((item) => {
            const d = ITEM_CLUES[item.id]?.digit;
            if (d) slots[d.order] = d.value;
        });
        return slots;
    }, [inventory]);

    const notes = inventory
        .map((item) => ({ item, clue: ITEM_CLUES[item.id] }))
        .filter((n) => n.clue?.clueTag);

    return (
        <View
            style={{
                width: '100%',
                maxWidth: 440,
                backgroundColor: '#0a0d14',
                borderWidth: 1,
                borderColor: 'rgba(217,119,6,0.6)',
                borderRadius: 20,
                padding: 16,
                maxHeight: compact ? 440 : 620,
            }}
        >
            {/* 헤더 */}
            <View className="flex-row items-center justify-between mb-3">
                <View className="flex-row items-center gap-2">
                    <Text style={{ fontSize: 20 }}>🎒</Text>
                    <View>
                        <Text style={{ color: '#fbbf24', fontWeight: '900', fontSize: 15 }}>기억의 소지품</Text>
                        <Text style={{ color: '#94a3b8', fontSize: 11 }}>{inventory.length}개 보유</Text>
                    </View>
                </View>
                <Pressable
                    onPress={onClose}
                    className="bg-slate-800 px-3.5 py-2 rounded-lg border border-slate-700 active:opacity-80"
                >
                    <Text style={{ color: '#cbd5e1', fontWeight: '700', fontSize: 12 }}>닫기</Text>
                </Pressable>
            </View>

            {/* 탭 */}
            <View className="flex-row gap-2 mb-3">
                {(
                    [
                        ['ITEMS', '소지품'],
                        ['NOTES', `단서 노트${notes.length ? ` ${notes.length}` : ''}`],
                    ] as [Tab, string][]
                ).map(([key, label]) => (
                    <Pressable
                        key={key}
                        onPress={() => {
                            gameEffects.buttonPress();
                            setTab(key);
                        }}
                        className={cn(
                            'flex-1 py-2 rounded-lg items-center border',
                            tab === key ? 'bg-amber-950/60 border-amber-500' : 'bg-slate-900 border-slate-800'
                        )}
                    >
                        <Text
                            style={{ fontSize: 12, fontWeight: '800', color: tab === key ? '#fcd34d' : '#94a3b8' }}
                        >
                            {label}
                        </Text>
                    </Pressable>
                ))}
            </View>

            {inventory.length === 0 ? (
                <View className="py-10 items-center justify-center bg-slate-900/50 rounded-xl border border-slate-800/80">
                    <Text style={{ fontSize: 30, opacity: 0.4, marginBottom: 6 }}>🕸️</Text>
                    <Text style={{ color: '#94a3b8', fontSize: 13 }}>아직 획득한 물품이 없습니다.</Text>
                    <Text style={{ color: '#64748b', fontSize: 12, marginTop: 4 }}>
                        퍼즐을 해결하면 단서 물품을 얻습니다.
                    </Text>
                </View>
            ) : tab === 'ITEMS' ? (
                <ScrollView showsVerticalScrollIndicator={false}>
                    <ScrollView
                        horizontal
                        showsHorizontalScrollIndicator={false}
                        contentContainerStyle={{ gap: 8, paddingBottom: 10 }}
                    >
                        {inventory.map((item) => {
                            const isSelected = selectedId === item.id;
                            const used = usedItemIds.includes(item.id);
                            const usable = usableItemIds.includes(item.id) && !used;
                            return (
                                <Pressable
                                    key={item.id}
                                    onPress={() => {
                                        gameEffects.buttonPress();
                                        setSelectedId(item.id);
                                    }}
                                    style={{
                                        width: 84,
                                        height: 84,
                                        borderRadius: 14,
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        borderWidth: usable ? 2 : 1,
                                        borderColor: usable ? '#34d399' : isSelected ? '#fbbf24' : '#1e293b',
                                        backgroundColor: isSelected ? 'rgba(69,26,3,0.55)' : '#0f172a',
                                        opacity: used ? 0.45 : 1,
                                    }}
                                >
                                    <ItemIcon id={item.id} fallback={item.icon} size={32} />
                                    <Text
                                        numberOfLines={1}
                                        style={{
                                            fontSize: 10,
                                            fontWeight: '700',
                                            marginTop: 4,
                                            paddingHorizontal: 4,
                                            color: isSelected ? '#fcd34d' : '#94a3b8',
                                        }}
                                    >
                                        {item.name}
                                    </Text>
                                    {usable && (
                                        <View
                                            style={{
                                                position: 'absolute',
                                                top: -6,
                                                right: -4,
                                                backgroundColor: '#10b981',
                                                borderRadius: 8,
                                                paddingHorizontal: 5,
                                                paddingVertical: 1,
                                            }}
                                        >
                                            <Text style={{ color: '#022c22', fontSize: 9, fontWeight: '900' }}>사용</Text>
                                        </View>
                                    )}
                                    {used && (
                                        <Text style={{ position: 'absolute', top: 4, right: 6, fontSize: 10, color: '#94a3b8' }}>
                                            ✓
                                        </Text>
                                    )}
                                </Pressable>
                            );
                        })}
                    </ScrollView>

                    {selectedItem && (
                        <View className="bg-slate-900 border border-slate-700 rounded-xl p-4">
                            <View className="flex-row items-center gap-3 pb-3 mb-3 border-b border-slate-800">
                                <ItemIcon id={selectedItem.id} fallback={selectedItem.icon} size={40} />
                                <View className="flex-1">
                                    <Text style={{ color: '#f1f5f9', fontWeight: '900', fontSize: 15 }}>
                                        {selectedItem.name}
                                    </Text>
                                    <Text style={{ color: '#94a3b8', fontSize: 12, marginTop: 2, lineHeight: 17 }}>
                                        {selectedItem.desc}
                                    </Text>
                                </View>
                            </View>

                            <Text style={{ color: '#fbbf24', fontSize: 11, fontWeight: '800', marginBottom: 6 }}>
                                정밀 조사 결과
                            </Text>
                            <Text style={{ color: '#e2e8f0', fontSize: 14, lineHeight: 22 }}>
                                {clue?.detail ?? '특별한 흔적이 보이지 않는다.'}
                            </Text>

                            {clue?.clueTag && (
                                <View className="mt-3 bg-amber-950/70 border border-amber-500/60 rounded-lg py-2 px-3">
                                    <Text style={{ color: '#fcd34d', fontSize: 12, fontWeight: '800' }}>
                                        {clue.clueTag}
                                    </Text>
                                </View>
                            )}

                            {isUsable && onUseItem && (
                                <Pressable
                                    onPress={() => {
                                        gameEffects.unlockSuccess();
                                        onUseItem(selectedItem);
                                    }}
                                    className="mt-3 bg-emerald-700 border border-emerald-400 rounded-xl py-3 items-center active:opacity-90"
                                >
                                    <Text style={{ color: 'white', fontWeight: '900', fontSize: 14 }}>
                                        🔓 {useLabel}
                                    </Text>
                                </Pressable>
                            )}
                            {isUsed && (
                                <Text style={{ color: '#34d399', fontSize: 12, fontWeight: '700', marginTop: 10 }}>
                                    ✓ 이미 사용했습니다.
                                </Text>
                            )}
                        </View>
                    )}
                </ScrollView>
            ) : (
                <ScrollView showsVerticalScrollIndicator={false}>
                    {/* 코드 메모 */}
                    <View className="bg-slate-950 border border-indigo-500/50 rounded-xl p-3 mb-3 items-center">
                        <Text style={{ color: '#a5b4fc', fontSize: 11, fontWeight: '800', marginBottom: 6 }}>
                            최종 봉인 코드 메모
                        </Text>
                        <View className="flex-row gap-3">
                            {codeSlots.map((d, i) => (
                                <View
                                    key={i}
                                    style={{
                                        width: 44,
                                        height: 52,
                                        borderRadius: 10,
                                        borderWidth: 1,
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        borderColor: d ? '#818cf8' : '#334155',
                                        backgroundColor: d ? 'rgba(49,46,129,0.5)' : '#0f172a',
                                    }}
                                >
                                    <Text style={{ fontSize: 24, fontWeight: '900', color: d ? '#e0e7ff' : '#475569' }}>
                                        {d ?? '?'}
                                    </Text>
                                </View>
                            ))}
                        </View>
                        <Text style={{ color: '#64748b', fontSize: 11, marginTop: 6 }}>
                            장난감 · 사진첩 · 기억의 조각 순서로 채워집니다
                        </Text>
                    </View>

                    {notes.map(({ item, clue: c }) => (
                        <View key={item.id} className="bg-slate-900 border border-slate-800 rounded-xl p-3 mb-2">
                            <Text style={{ color: '#f1f5f9', fontWeight: '800', fontSize: 13, marginBottom: 4 }}>
                                {item.icon} {item.name}
                            </Text>
                            <Text style={{ color: '#fcd34d', fontSize: 12, lineHeight: 18 }}>{c.clueTag}</Text>
                        </View>
                    ))}
                </ScrollView>
            )}
        </View>
    );
}

interface InventoryModalProps extends Omit<InventoryPanelProps, 'compact'> {
    visible: boolean;
}

export function InventoryModal({ visible, ...panelProps }: InventoryModalProps) {
    return (
        <Modal visible={visible} transparent animationType="slide" onRequestClose={panelProps.onClose}>
            <View className="flex-1 bg-black/85 items-center justify-end p-3 pb-6">
                <InventoryPanel {...panelProps} />
            </View>
        </Modal>
    );
}
