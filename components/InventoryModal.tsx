import React, { useState } from 'react';
import { View, Text, Pressable, Modal } from 'react-native';
import { cn } from '@/utils/cn';

export interface InventoryItem {
    id: string;
    name: string;
    icon: string;
    desc: string;
}

interface InventoryModalProps {
    visible: boolean;
    inventory: InventoryItem[];
    onClose: () => void;
}

export const InventoryModal: React.FC<InventoryModalProps> = ({
                                                                  visible,
                                                                  inventory,
                                                                  onClose,
                                                              }) => {
    const [selectedItem, setSelectedItem] = useState<InventoryItem | null>(null);

    return (
        <Modal visible={visible} transparent animationType="fade">
            <View className="flex-1 bg-black/90 items-center justify-center p-4">
                <View className="w-full max-w-[340px] bg-game-panel rounded-2xl border-2 border-game-border p-5">
                    {/* 헤더 */}
                    <View className="flex-row justify-between items-center pb-3 border-b border-game-borderDark">
                        <Text className="text-game-gold text-xs font-black tracking-wider">
                            INVENTORY (단서 및 소지품)
                        </Text>
                        <Pressable
                            className="bg-slate-800 px-2 py-1 rounded border border-game-borderDark"
                            onPress={onClose}
                        >
                            <Text className="text-slate-200 text-xs font-bold">✕</Text>
                        </Pressable>
                    </View>

                    {/* 슬롯 4칸 */}
                    <View className="flex-row justify-between my-4">
                        {[0, 1, 2, 3].map((idx) => {
                            const item = inventory[idx];
                            const isSelected = selectedItem?.id === item?.id;
                            return (
                                <Pressable
                                    key={idx}
                                    className={cn(
                                        'w-16 h-16 rounded-xl border-2 items-center justify-center bg-game-surface',
                                        isSelected
                                            ? 'border-game-gold bg-slate-800'
                                            : 'border-game-borderDark'
                                    )}
                                    onPress={() => item && setSelectedItem(item)}
                                >
                                    {item ? (
                                        <Text className="text-2xl">{item.icon}</Text>
                                    ) : (
                                        <Text className="text-slate-700 text-[10px] font-black">EMPTY</Text>
                                    )}
                                </Pressable>
                            );
                        })}
                    </View>

                    {/* 아이템 상세 설명 */}
                    <View className="bg-game-bg p-3 rounded-lg border border-game-borderDark min-h-[70px] justify-center">
                        {selectedItem ? (
                            <>
                                <Text className="text-game-gold text-sm font-black mb-1">
                                    {selectedItem.name}
                                </Text>
                                <Text className="text-slate-300 text-xs leading-4">
                                    {selectedItem.desc}
                                </Text>
                            </>
                        ) : (
                            <Text className="text-slate-500 text-xs text-center">
                                확인할 소지품 슬롯을 선택하십시오.
                            </Text>
                        )}
                    </View>
                </View>
            </View>
        </Modal>
    );
};