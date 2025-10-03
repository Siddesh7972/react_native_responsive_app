import React from 'react';
import { View, ViewStyle, FlatList, ListRenderItem } from 'react-native';
import { useResponsive } from '../hooks/useResponsive';
import { getColumnCount, getSpacing } from '../utils/responsiveUtils';

interface ResponsiveGridProps<T> {
  data: T[];
  renderItem: ListRenderItem<T>;
  keyExtractor: (item: T, index: number) => string;
  style?: ViewStyle;
  itemStyle?: ViewStyle;
  spacing?: number;
  testID?: string;
}

export const ResponsiveGrid = <T,>({
  data,
  renderItem,
  keyExtractor,
  style,
  itemStyle,
  spacing,
  testID,
}: ResponsiveGridProps<T>) => {
  const { screenSize, orientation } = useResponsive();
  
  const numColumns = getColumnCount(screenSize, orientation.orientation);
  const itemSpacing = spacing ?? getSpacing(screenSize);

  const renderGridItem: ListRenderItem<T> = ({ item, index }) => (
    <View
      style={[
        {
          flex: 1,
          margin: itemSpacing / 2,
        },
        itemStyle,
      ]}
    >
      {renderItem({ item, index })}
    </View>
  );

  return (
    <View style={style} testID={testID}>
      <FlatList
        data={data}
        renderItem={renderGridItem}
        keyExtractor={keyExtractor}
        numColumns={numColumns}
        key={`${numColumns}-${orientation.orientation}`} // Force re-render when columns change
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ padding: itemSpacing / 2 }}
      />
    </View>
  );
};
