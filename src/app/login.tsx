import Ionicons from '@expo/vector-icons/Ionicons';
import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { TravelColors, TravelFonts, TravelRadius, TravelSpacing } from '@/theme/theme';

type AuthMode = 'login' | 'register';
type FocusField = 'fullName' | 'email' | 'password' | null;

export default function LoginScreen() {
  const [mode, setMode] = useState<AuthMode>('login');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [focusedField, setFocusedField] = useState<FocusField>(null);
  const [errorMessage, setErrorMessage] = useState('');

  const isRegister = mode === 'register';

  const handleSwitchMode = (nextMode: AuthMode) => {
    if (nextMode === mode) return;
    setMode(nextMode);
    setErrorMessage('');
  };

  const navigateHome = () => {
    router.navigate('/');
  };

  const handleSubmit = () => {
    const trimmedName = fullName.trim();
    const trimmedEmail = email.trim();

    if (isRegister && trimmedName.length < 2) {
      setErrorMessage('Vui lòng nhập họ tên từ 2 ký tự trở lên.');
      return;
    }

    const atIndex = trimmedEmail.indexOf('@');
    if (atIndex <= 0 || atIndex === trimmedEmail.length - 1) {
      setErrorMessage('Vui lòng nhập email hợp lệ (có ký tự @).');
      return;
    }

    if (password.length < 6) {
      setErrorMessage('Mật khẩu cần có ít nhất 6 ký tự.');
      return;
    }

    setErrorMessage('');

    const greetingTitle = isRegister
      ? 'Chào mừng đến với Travel App!'
      : 'Đăng nhập Demo thành công!';
    const greetingBody = isRegister
      ? `Xin chào ${trimmedName}, tài khoản demo (${trimmedEmail}) đã sẵn sàng để lưu lộ trình Hà Giang & Sa Pa.`
      : `Chào mừng ${trimmedEmail} quay lại hành trình khám phá vùng cao cùng người bản địa.`;

    if (Platform.OS === 'web' && typeof window !== 'undefined') {
      window.alert(`${greetingTitle}\n\n${greetingBody}`);
      navigateHome();
      return;
    }

    Alert.alert(greetingTitle, greetingBody, [
      {
        text: 'Bắt đầu ngay',
        onPress: navigateHome,
      },
    ]);
  };

  return (
    <View style={styles.screen}>
      <StatusBar style="dark" />
      <KeyboardAvoidingView
        style={styles.keyboardView}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
          bounces={false}>
          {/* Hero Banner */}
          <View style={styles.heroBanner}>
            <SafeAreaView edges={['top', 'left', 'right']} style={styles.heroSafeArea}>
              <View style={styles.heroInner}>
                <View style={styles.topRow}>
                  <View style={styles.brandRow}>
                    <View style={styles.logoBadge}>
                      <Ionicons
                        name="compass"
                        size={20}
                        color={TravelColors.accentCitron}
                      />
                    </View>
                    <Text style={styles.brandName}>Travel App</Text>
                  </View>

                  <View style={styles.regionPill}>
                    <Ionicons
                      name="trail-sign-outline"
                      size={13}
                      color={TravelColors.primaryNavy}
                    />
                    <Text style={styles.regionPillText}>Hà Giang · Sa Pa</Text>
                  </View>
                </View>

                <Text style={styles.heroTitle}>
                  Hành trình bản địa chạm vào vùng cao
                </Text>
                <Text style={styles.heroSubtitle}>
                  Lộ trình miễn phí có sẵn bản đồ &amp; tour tuyển chọn cùng người địa phương.
                </Text>
              </View>
            </SafeAreaView>
          </View>

          {/* Floating Form Card */}
          <SafeAreaView edges={['left', 'right', 'bottom']} style={styles.formSafeWrapper}>
            <View style={styles.card}>
              {/* Mode Switcher: Đăng nhập / Đăng ký */}
              <View style={styles.segmentContainer}>
                <Pressable
                  accessibilityRole="tab"
                  accessibilityState={{ selected: !isRegister }}
                  onPress={() => handleSwitchMode('login')}
                  style={[
                    styles.segmentButton,
                    !isRegister && styles.segmentButtonActive,
                  ]}>
                  <Text
                    style={[
                      styles.segmentText,
                      !isRegister && styles.segmentTextActive,
                    ]}>
                    Đăng nhập
                  </Text>
                </Pressable>

                <Pressable
                  accessibilityRole="tab"
                  accessibilityState={{ selected: isRegister }}
                  onPress={() => handleSwitchMode('register')}
                  style={[
                    styles.segmentButton,
                    isRegister && styles.segmentButtonActive,
                  ]}>
                  <Text
                    style={[
                      styles.segmentText,
                      isRegister && styles.segmentTextActive,
                    ]}>
                    Đăng ký
                  </Text>
                </Pressable>
              </View>

              {/* Inputs */}
              <View style={styles.fieldsGroup}>
                {isRegister && (
                  <View style={styles.fieldBlock}>
                    <Text style={styles.label}>Họ tên</Text>
                    <View
                      style={[
                        styles.inputRow,
                        focusedField === 'fullName' && styles.inputRowFocused,
                      ]}>
                      <Ionicons
                        name="person-outline"
                        size={18}
                        color={
                          focusedField === 'fullName'
                            ? TravelColors.primaryNavy
                            : TravelColors.mutedOlive
                        }
                        style={styles.leadingIcon}
                      />
                      <TextInput
                        value={fullName}
                        onChangeText={(text) => {
                          setFullName(text);
                          if (errorMessage) setErrorMessage('');
                        }}
                        onFocus={() => setFocusedField('fullName')}
                        onBlur={() =>
                          setFocusedField((prev) => (prev === 'fullName' ? null : prev))
                        }
                        placeholder="Ví dụ: Nguyễn Minh Anh"
                        placeholderTextColor={TravelColors.placeholder}
                        autoCapitalize="words"
                        returnKeyType="next"
                        style={styles.textInput}
                      />
                    </View>
                  </View>
                )}

                <View style={styles.fieldBlock}>
                  <Text style={styles.label}>Email</Text>
                  <View
                    style={[
                      styles.inputRow,
                      focusedField === 'email' && styles.inputRowFocused,
                    ]}>
                    <Ionicons
                      name="mail-outline"
                      size={18}
                      color={
                        focusedField === 'email'
                          ? TravelColors.primaryNavy
                          : TravelColors.mutedOlive
                      }
                      style={styles.leadingIcon}
                    />
                    <TextInput
                      value={email}
                      onChangeText={(text) => {
                        setEmail(text);
                        if (errorMessage) setErrorMessage('');
                      }}
                      onFocus={() => setFocusedField('email')}
                      onBlur={() =>
                        setFocusedField((prev) => (prev === 'email' ? null : prev))
                      }
                      placeholder="ban@travelapp.vn"
                      placeholderTextColor={TravelColors.placeholder}
                      keyboardType="email-address"
                      autoCapitalize="none"
                      autoCorrect={false}
                      returnKeyType="next"
                      style={styles.textInput}
                    />
                  </View>
                </View>

                <View style={styles.fieldBlock}>
                  <Text style={styles.label}>Mật khẩu</Text>
                  <View
                    style={[
                      styles.inputRow,
                      focusedField === 'password' && styles.inputRowFocused,
                    ]}>
                    <Ionicons
                      name="lock-closed-outline"
                      size={18}
                      color={
                        focusedField === 'password'
                          ? TravelColors.primaryNavy
                          : TravelColors.mutedOlive
                      }
                      style={styles.leadingIcon}
                    />
                    <TextInput
                      value={password}
                      onChangeText={(text) => {
                        setPassword(text);
                        if (errorMessage) setErrorMessage('');
                      }}
                      onFocus={() => setFocusedField('password')}
                      onBlur={() =>
                        setFocusedField((prev) => (prev === 'password' ? null : prev))
                      }
                      placeholder="Tối thiểu 6 ký tự"
                      placeholderTextColor={TravelColors.placeholder}
                      secureTextEntry={!showPassword}
                      autoCapitalize="none"
                      autoCorrect={false}
                      returnKeyType="done"
                      onSubmitEditing={handleSubmit}
                      style={styles.textInput}
                    />
                    <Pressable
                      accessibilityRole="button"
                      accessibilityLabel={
                        showPassword ? 'Ẩn mật khẩu' : 'Hiện mật khẩu'
                      }
                      onPress={() => setShowPassword((prev) => !prev)}
                      hitSlop={8}
                      style={styles.eyeButton}>
                      <Ionicons
                        name={showPassword ? 'eye-off-outline' : 'eye-outline'}
                        size={20}
                        color={TravelColors.primaryNavy}
                      />
                    </Pressable>
                  </View>
                </View>
              </View>

              {/* Fixed min-height error area to prevent layout shift */}
              <View style={styles.errorSlot}>
                {errorMessage ? (
                  <View style={styles.errorBanner}>
                    <Ionicons
                      name="alert-circle"
                      size={16}
                      color={TravelColors.danger}
                    />
                    <Text style={styles.errorText}>{errorMessage}</Text>
                  </View>
                ) : null}
              </View>

              {/* Primary CTA */}
              <Pressable
                accessibilityRole="button"
                onPress={handleSubmit}
                style={({ pressed }) => [
                  styles.primaryButton,
                  pressed && styles.primaryButtonPressed,
                ]}>
                <Text style={styles.primaryButtonText}>
                  {isRegister ? 'Tạo tài khoản miễn phí' : 'Bắt đầu khám phá'}
                </Text>
                <Ionicons
                  name="arrow-forward"
                  size={18}
                  color={TravelColors.surfaceWhite}
                />
              </Pressable>

              {/* Divider "hoặc" */}
              <View style={styles.dividerRow}>
                <View style={styles.dividerLine} />
                <Text style={styles.dividerText}>hoặc</Text>
                <View style={styles.dividerLine} />
              </View>

              {/* Secondary Outline CTA */}
              <Pressable
                accessibilityRole="button"
                onPress={navigateHome}
                style={({ pressed }) => [
                  styles.secondaryButton,
                  pressed && styles.secondaryButtonPressed,
                ]}>
                <Ionicons
                  name="map-outline"
                  size={18}
                  color={TravelColors.primaryNavy}
                />
                <Text style={styles.secondaryButtonText}>
                  Xem lịch trình miễn phí trước
                </Text>
              </Pressable>
            </View>
          </SafeAreaView>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: TravelColors.bgCream,
  },
  keyboardView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    backgroundColor: TravelColors.bgCream,
  },
  heroBanner: {
    backgroundColor: TravelColors.accentCitron,
    borderBottomLeftRadius: TravelRadius.heroBottom,
    borderBottomRightRadius: TravelRadius.heroBottom,
    paddingBottom: 38,
  },
  heroSafeArea: {
    width: '100%',
  },
  heroInner: {
    width: '100%',
    maxWidth: 480,
    alignSelf: 'center',
    paddingHorizontal: TravelSpacing.lg,
    paddingTop: TravelSpacing.md,
    gap: 12,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 4,
  },
  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  logoBadge: {
    width: 36,
    height: 36,
    borderRadius: 12,
    backgroundColor: TravelColors.primaryNavy,
    alignItems: 'center',
    justifyContent: 'center',
  },
  brandName: {
    fontSize: 18,
    fontWeight: '800',
    color: TravelColors.primaryNavy,
    letterSpacing: -0.3,
  },
  regionPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: TravelColors.pillOverlay,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: TravelRadius.pill,
  },
  regionPillText: {
    fontSize: 12,
    fontWeight: '700',
    color: TravelColors.primaryNavy,
    letterSpacing: 0.2,
  },
  heroTitle: {
    fontFamily: TravelFonts.editorialTitle,
    fontSize: 28,
    lineHeight: 35,
    fontWeight: '700',
    color: TravelColors.primaryNavy,
    letterSpacing: -0.4,
  },
  heroSubtitle: {
    fontSize: 14.5,
    lineHeight: 21,
    color: TravelColors.primaryNavy,
    opacity: 0.86,
  },
  formSafeWrapper: {
    paddingHorizontal: TravelSpacing.md,
    paddingBottom: TravelSpacing.xl,
  },
  card: {
    width: '100%',
    maxWidth: 460,
    alignSelf: 'center',
    marginTop: -22,
    backgroundColor: TravelColors.surfaceWhite,
    borderRadius: TravelRadius.xl,
    padding: TravelSpacing.lg,
    borderWidth: 1,
    borderColor: TravelColors.borderSand,
    shadowColor: TravelColors.primaryNavy,
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.08,
    shadowRadius: 20,
    elevation: 4,
  },
  segmentContainer: {
    flexDirection: 'row',
    backgroundColor: TravelColors.segmentTrack,
    borderRadius: TravelRadius.md,
    padding: 4,
    marginBottom: 18,
  },
  segmentButton: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: TravelRadius.sm,
    alignItems: 'center',
    justifyContent: 'center',
  },
  segmentButtonActive: {
    backgroundColor: TravelColors.surfaceWhite,
    shadowColor: TravelColors.primaryNavy,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
  },
  segmentText: {
    fontSize: 14,
    fontWeight: '600',
    color: TravelColors.mutedOlive,
  },
  segmentTextActive: {
    color: TravelColors.primaryNavy,
    fontWeight: '700',
  },
  fieldsGroup: {
    gap: 14,
  },
  fieldBlock: {
    gap: 6,
  },
  label: {
    fontSize: 13,
    fontWeight: '700',
    color: TravelColors.primaryNavy,
    marginLeft: 2,
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: 50,
    borderRadius: TravelRadius.md,
    borderWidth: 1.5,
    borderColor: TravelColors.borderSand,
    backgroundColor: TravelColors.inputSurface,
    paddingLeft: 14,
    paddingRight: 8,
  },
  inputRowFocused: {
    borderColor: TravelColors.primaryNavy,
    backgroundColor: TravelColors.surfaceWhite,
  },
  leadingIcon: {
    marginRight: 10,
  },
  textInput: {
    flex: 1,
    fontSize: 15,
    color: TravelColors.primaryNavy,
    paddingVertical: 12,
    paddingRight: 8,
  },
  eyeButton: {
    width: 38,
    height: 38,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 4,
  },
  errorSlot: {
    minHeight: 34,
    justifyContent: 'center',
    marginTop: 6,
    marginBottom: 4,
  },
  errorBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: TravelColors.dangerBg,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: TravelRadius.sm,
  },
  errorText: {
    flex: 1,
    fontSize: 12.5,
    lineHeight: 17,
    fontWeight: '600',
    color: TravelColors.danger,
  },
  primaryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    minHeight: 52,
    borderRadius: TravelRadius.md,
    backgroundColor: TravelColors.ctaOrange,
    paddingHorizontal: 18,
  },
  primaryButtonPressed: {
    backgroundColor: TravelColors.ctaOrangePressed,
  },
  primaryButtonText: {
    fontSize: 15.5,
    fontWeight: '700',
    color: TravelColors.surfaceWhite,
    letterSpacing: 0.2,
  },
  dividerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginVertical: 16,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: TravelColors.borderSand,
  },
  dividerText: {
    fontSize: 13,
    fontWeight: '500',
    color: TravelColors.mutedOlive,
  },
  secondaryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    minHeight: 50,
    borderRadius: TravelRadius.md,
    borderWidth: 1.5,
    borderColor: TravelColors.primaryNavy,
    backgroundColor: TravelColors.surfaceWhite,
    paddingHorizontal: 16,
  },
  secondaryButtonPressed: {
    backgroundColor: TravelColors.bgCream,
  },
  secondaryButtonText: {
    fontSize: 14.5,
    fontWeight: '700',
    color: TravelColors.primaryNavy,
  },
});
