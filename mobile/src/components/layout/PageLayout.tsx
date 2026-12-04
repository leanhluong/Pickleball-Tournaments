import React from 'react';
import {
  SafeAreaView,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  View,
  ViewProps,
} from 'react-native';

interface PageLayoutProps extends ViewProps {
  children: React.ReactNode;
  withKeyboard?: boolean;
  withScroll?: boolean;
}

export default function PageLayout({
  children,
  withKeyboard = false,
  withScroll = false,
  ...props
}: PageLayoutProps) {
  const inner = withScroll ? (
    <ScrollView
      className="flex-1"
      contentContainerStyle={{ flexGrow: 1 }}
      keyboardShouldPersistTaps="handled"
    >
      <View className="flex-1 px-4" {...props}>
        {children}
      </View>
    </ScrollView>
  ) : (
    <View className="flex-1 px-4" {...props}>
      {children}
    </View>
  );

  return (
    <SafeAreaView className="flex-1 bg-surface">
      {withKeyboard ? (
        <KeyboardAvoidingView
          className="flex-1"
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        >
          {inner}
        </KeyboardAvoidingView>
      ) : (
        inner
      )}
    </SafeAreaView>
  );
}
