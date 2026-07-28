import React, { useState } from 'react';
import { View, ScrollView, StyleSheet, SafeAreaView, KeyboardAvoidingView, Platform } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../src/hooks/useTheme';
import { useAuth } from '../src/context/AuthContext';
import { Typography } from '../src/components/ui/Typography';
import { Button } from '../src/components/ui/Button';
import { Input } from '../src/components/ui/Input';
import { Toast } from '../src/components/ui/Toast';

export default function LoginScreen() {
  const { theme } = useTheme();
  const styles = getStyles(theme);
  const router = useRouter();
  const { login, cadastrar } = useAuth();

  const [modo, setModo] = useState('login'); // 'login' | 'cadastro'
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [telefone, setTelefone] = useState('');
  const [enviando, setEnviando] = useState(false);
  const [toast, setToast] = useState({ visible: false, message: '' });

  const mostrarToast = (message) => {
    setToast({ visible: true, message });
    setTimeout(() => setToast({ visible: false, message: '' }), 2200);
  };

  const alternarModo = () => {
    setModo((atual) => (atual === 'login' ? 'cadastro' : 'login'));
  };

  const voltarParaApp = () => {
    if (router.canGoBack()) router.back();
    else router.replace('/(tabs)/linhas');
  };

  const handleSubmit = async () => {
    if (!email.trim() || !senha.trim() || (modo === 'cadastro' && !nome.trim())) {
      mostrarToast('Preencha os campos obrigatórios');
      return;
    }

    setEnviando(true);
    try {
      if (modo === 'login') {
        await login({ email: email.trim(), senha });
      } else {
        await cadastrar({ nome: nome.trim(), email: email.trim(), senha, telefone: telefone.trim() || undefined });
      }
      router.replace('/(tabs)/linhas');
    } catch (erro) {
      mostrarToast(erro.message || 'Não foi possível continuar');
    } finally {
      setEnviando(false);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
          <View style={styles.header}>
            <View style={styles.iconContainer}>
              <Ionicons name="person-circle-outline" size={48} color={theme.colors.primary} />
            </View>
            <Typography variant="h2" weight="bold" align="center">
              {modo === 'login' ? 'Entrar' : 'Criar conta'}
            </Typography>
            <Typography variant="body" color="textSecondary" align="center" style={styles.subtitulo}>
              {modo === 'login'
                ? 'Entre para adicionar amigos e organizar encontros.'
                : 'Crie sua conta para usar amigos e encontros.'}
            </Typography>
          </View>

          <View style={styles.form}>
            {modo === 'cadastro' && (
              <Input label="Nome" value={nome} onChangeText={setNome} placeholder="Seu nome" />
            )}
            <Input
              label="E-mail"
              value={email}
              onChangeText={setEmail}
              placeholder="voce@email.com"
              keyboardType="email-address"
            />
            <Input
              label="Senha"
              value={senha}
              onChangeText={setSenha}
              placeholder="••••••••"
              secureTextEntry
            />
            {modo === 'cadastro' && (
              <Input
                label="Telefone (opcional)"
                value={telefone}
                onChangeText={setTelefone}
                placeholder="(00) 00000-0000"
                keyboardType="phone-pad"
              />
            )}

            <Button
              title={enviando ? '...' : modo === 'login' ? 'Entrar' : 'Criar conta'}
              onPress={handleSubmit}
              disabled={enviando}
              style={styles.submitBtn}
            />

            <Button
              title={modo === 'login' ? 'Ainda não tenho conta' : 'Já tenho conta'}
              variant="ghost"
              onPress={alternarModo}
              disabled={enviando}
            />
          </View>

          <View style={styles.footer}>
            <Button
              title="Continuar sem login"
              variant="outline"
              onPress={voltarParaApp}
              disabled={enviando}
            />
            <Typography variant="caption" color="textSecondary" align="center" style={styles.footerTexto}>
              Login é opcional — sem conta você usa linhas, mapa, favoritos e alertas normalmente.
            </Typography>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>

      <Toast visible={toast.visible} message={toast.message} icon="alert-circle" />
    </SafeAreaView>
  );
}

function getStyles(theme) {
  return StyleSheet.create({
    safeArea: {
      flex: 1,
      backgroundColor: theme.colors.background,
    },
    flex: {
      flex: 1,
    },
    content: {
      flexGrow: 1,
      padding: theme.spacing.xl,
      justifyContent: 'space-between',
    },
    header: {
      alignItems: 'center',
      gap: theme.spacing.sm,
      marginBottom: theme.spacing.xl,
    },
    iconContainer: {
      width: 88,
      height: 88,
      borderRadius: 44,
      backgroundColor: theme.colors.primaryLight,
      alignItems: 'center',
      justifyContent: 'center',
      marginBottom: theme.spacing.sm,
    },
    subtitulo: {
      maxWidth: 280,
    },
    form: {
      gap: theme.spacing.sm,
    },
    submitBtn: {
      marginTop: theme.spacing.sm,
    },
    footer: {
      gap: theme.spacing.sm,
      marginTop: theme.spacing.xl,
    },
    footerTexto: {
      lineHeight: 18,
    },
  });
}
