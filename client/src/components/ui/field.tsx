import { useState, type ReactNode } from 'react';
import { StyleSheet, TextInput, View, type TextInputProps } from 'react-native';
import type { Label } from '@/i18n/translate';
import { plain } from '@/i18n/translate';
import { isIos, radius, typography, useColors, useTheme } from '@/theme';
import { Txt } from './text';

interface ShellProps {
  label?: Label;
  labelColor?: string;
  focused?: boolean;
  big?: boolean;
  /** Shpjegimi poshtë fushës: <Info … /> */
  info?: ReactNode;
  children: ReactNode;
}

/** iOS: etiketa sipër fushës. Android: etiketa brenda fushës së mbushur (Material 3). */
export function FieldShell({ label, labelColor, focused, big, info, children }: ShellProps) {
  const c = useColors();
  const title = label && <Txt variant={isIos ? 'label' : 'small'} text={label} color={labelColor} style={!isIos && styles.insideLabel} />;
  const border = focused ? c.accentInk : c.line;
  return (
    <View style={styles.wrap}>
      {isIos ? (
        <>
          {title}
          <View style={[styles.iosBox, big && styles.big, { backgroundColor: c.field, borderColor: border, borderWidth: focused ? 2 : 1 }]}>{children}</View>
        </>
      ) : (
        <View style={[styles.androidBox, { backgroundColor: c.field, borderColor: border, borderBottomWidth: focused ? 3 : 1.5 }]}>
          {title}
          {children}
        </View>
      )}
      {info}
    </View>
  );
}

interface FieldProps extends Omit<TextInputProps, 'value' | 'onChange' | 'onChangeText' | 'style'> {
  label?: Label;
  labelColor?: string;
  value: string;
  onChange: (value: string) => void;
  info?: ReactNode;
  big?: boolean;
  align?: 'center' | 'right';
}

export function Field({ label, labelColor, value, onChange, info, big, align, onFocus, onBlur, ...input }: FieldProps) {
  const { colors: c, mode } = useTheme();
  const [focused, setFocused] = useState(false);
  return (
    <FieldShell label={label} labelColor={labelColor} focused={focused} big={big} info={info}>
      <TextInput
        accessibilityLabel={label ? plain(label) : undefined}
        placeholderTextColor={c.muted}
        keyboardAppearance={mode}
        selectionColor={c.accentInk}
        {...input}
        value={value}
        onChangeText={onChange}
        onFocus={(e) => {
          setFocused(true);
          onFocus?.(e);
        }}
        onBlur={(e) => {
          setFocused(false);
          onBlur?.(e);
        }}
        style={[typography.input, styles.input, big && styles.bigText, input.multiline && styles.multiline, { color: c.text, textAlign: align }]}
      />
    </FieldShell>
  );
}

const styles = StyleSheet.create({
  wrap: { gap: 7, flexGrow: 1, justifyContent: 'flex-end' },
  iosBox: { minHeight: 54, borderRadius: radius.field, justifyContent: 'center' },
  big: { minHeight: 60 },
  androidBox: { minHeight: 64, borderTopLeftRadius: radius.field, borderTopRightRadius: radius.field, borderBottomLeftRadius: 6, borderBottomRightRadius: 6, justifyContent: 'space-between', paddingTop: 9 },
  insideLabel: { paddingHorizontal: 14 },
  input: { paddingHorizontal: 14, paddingVertical: 10, minWidth: 0, width: '100%' },
  bigText: { fontSize: 24, fontWeight: '800' },
  multiline: { minHeight: 150, textAlignVertical: 'top' },
});
