import React, { useState } from 'react';
import { View, ScrollView, TouchableOpacity, StyleSheet, SafeAreaView } from 'react-native';
import * as Linking from 'expo-linking';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../../src/hooks/useTheme';
import { Header } from '../../../src/components/ui/Header';
import { Typography } from '../../../src/components/ui/Typography';
import { Card } from '../../../src/components/ui/Card';
import { Button } from '../../../src/components/ui/Button';
import { Input } from '../../../src/components/ui/Input';
import { Toast } from '../../../src/components/ui/Toast';
import contato from '../../../src/data/contato';

const CATEGORIAS = [
  { id: 'app', label: 'Problema no aplicativo' },
  { id: 'coletivo', label: 'Problema no coletivo' },
  { id: 'outro', label: 'Outro assunto' },
];

export default function FaleConoscoScreen() {
  const { theme } = useTheme();
  const styles = getStyles(theme);
  const [categoria, setCategoria] = useState(CATEGORIAS[0].id);
  const [descricao, setDescricao] = useState('');
  const [toast, setToast] = useState({ visible: false, message: '' });

  const mostrarToast = (message) => {
    setToast({ visible: true, message });
    setTimeout(() => setToast({ visible: false, message: '' }), 1800);
  };

  const abrirLink = async (url, mensagemErro) => {
    const suportado = await Linking.canOpenURL(url);
    if (suportado) {
      Linking.openURL(url);
    } else {
      mostrarToast(mensagemErro);
    }
  };

  const handleLigar = () => abrirLink(`tel:${contato.telefoneSuporteDiscagem}`, 'Não foi possível abrir o discador');
  const handleWhatsapp = () => abrirLink(`https://wa.me/${contato.whatsapp}`, 'Não foi possível abrir o WhatsApp');
  const handleEmail = () => abrirLink(`mailto:${contato.email}`, 'Não foi possível abrir o e-mail');
  const handleEmergencia = () => abrirLink(`tel:${contato.telefoneEmergenciaDiscagem}`, 'Não foi possível abrir o discador');

  const handleEnviarReclamacao = () => {
    if (!descricao.trim()) {
      mostrarToast('Descreva o problema antes de enviar');
      return;
    }
    const categoriaLabel = CATEGORIAS.find((c) => c.id === categoria)?.label ?? 'Outro assunto';
    const assunto = encodeURIComponent(`PontualBus — ${categoriaLabel}`);
    const corpo = encodeURIComponent(descricao.trim());
    abrirLink(`mailto:${contato.email}?subject=${assunto}&body=${corpo}`, 'Não foi possível abrir o e-mail');
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <Header showBack title="Fale conosco" border={false} />

      <ScrollView contentContainerStyle={styles.content}>
        <Typography variant="caption" weight="semibold" color="textSecondary" style={styles.secaoTitulo}>
          CANAIS DIRETOS
        </Typography>

        <TouchableOpacity onPress={handleLigar}>
          <Card style={styles.card}>
            <View style={[styles.iconContainer, { backgroundColor: theme.colors.infoLight }]}>
              <Ionicons name="call-outline" size={22} color={theme.colors.info} />
            </View>
            <View style={styles.textContainer}>
              <Typography variant="body" weight="bold">Ligar para o suporte</Typography>
              <Typography variant="caption" color="textSecondary">{contato.telefoneSuporte}</Typography>
            </View>
            <Ionicons name="chevron-forward" size={20} color={theme.colors.textSecondary} />
          </Card>
        </TouchableOpacity>

        <TouchableOpacity onPress={handleWhatsapp}>
          <Card style={styles.card}>
            <View style={[styles.iconContainer, { backgroundColor: theme.colors.successLight }]}>
              <Ionicons name="logo-whatsapp" size={22} color={theme.colors.success} />
            </View>
            <View style={styles.textContainer}>
              <Typography variant="body" weight="bold">WhatsApp</Typography>
              <Typography variant="caption" color="textSecondary">Atendimento por mensagem</Typography>
            </View>
            <Ionicons name="chevron-forward" size={20} color={theme.colors.textSecondary} />
          </Card>
        </TouchableOpacity>

        <TouchableOpacity onPress={handleEmail}>
          <Card style={styles.card}>
            <View style={[styles.iconContainer, { backgroundColor: theme.colors.primaryLight }]}>
              <Ionicons name="mail-outline" size={22} color={theme.colors.primary} />
            </View>
            <View style={styles.textContainer}>
              <Typography variant="body" weight="bold">E-mail</Typography>
              <Typography variant="caption" color="textSecondary">{contato.email}</Typography>
            </View>
            <Ionicons name="chevron-forward" size={20} color={theme.colors.textSecondary} />
          </Card>
        </TouchableOpacity>

        <Typography variant="caption" weight="semibold" color="textSecondary" style={styles.secaoTitulo}>
          EMERGÊNCIA
        </Typography>
        <TouchableOpacity onPress={handleEmergencia}>
          <Card style={[styles.card, styles.emergenciaCard, { borderColor: theme.colors.error }]}>
            <View style={[styles.iconContainer, { backgroundColor: theme.colors.errorLight }]}>
              <Ionicons name="warning-outline" size={22} color={theme.colors.error} />
            </View>
            <View style={styles.textContainer}>
              <Typography variant="body" weight="bold" style={{ color: theme.colors.error }}>
                Ligação de emergência
              </Typography>
              <Typography variant="caption" color="textSecondary">
                Incidente no coletivo ou situação urgente
              </Typography>
            </View>
            <Ionicons name="call" size={20} color={theme.colors.error} />
          </Card>
        </TouchableOpacity>

        <Typography variant="caption" weight="semibold" color="textSecondary" style={styles.secaoTitulo}>
          REGISTRAR UMA RECLAMAÇÃO
        </Typography>
        <Card style={styles.formCard}>
          <Typography variant="caption" weight="medium" color="textSecondary" style={styles.categoriaLabel}>
            CATEGORIA
          </Typography>
          <View style={styles.categorias}>
            {CATEGORIAS.map((c) => (
              <TouchableOpacity
                key={c.id}
                activeOpacity={0.7}
                style={[styles.categoriaBtn, categoria === c.id && styles.categoriaBtnAtiva]}
                onPress={() => setCategoria(c.id)}
              >
                <Typography
                  variant="caption"
                  weight={categoria === c.id ? 'bold' : 'medium'}
                  style={{ color: categoria === c.id ? theme.colors.surface : theme.colors.textSecondary }}
                >
                  {c.label}
                </Typography>
              </TouchableOpacity>
            ))}
          </View>

          <Input
            label="O que aconteceu?"
            value={descricao}
            onChangeText={setDescricao}
            placeholder="Descreva o problema em detalhes..."
            style={styles.input}
          />

          <Typography variant="caption" color="textSecondary" style={styles.aviso}>
            O envio abre seu aplicativo de e-mail com a mensagem pré-preenchida para {contato.email}.
          </Typography>

          <Button title="Enviar reclamação" onPress={handleEnviarReclamacao} />
        </Card>
      </ScrollView>

      <Toast visible={toast.visible} message={toast.message} />
    </SafeAreaView>
  );
}

function getStyles(theme) {
  return StyleSheet.create({
    safeArea: {
      flex: 1,
      backgroundColor: theme.colors.background,
    },
    content: {
      paddingHorizontal: theme.spacing.md,
      paddingTop: theme.spacing.sm,
      paddingBottom: theme.spacing.xl,
    },
    secaoTitulo: {
      marginTop: theme.spacing.lg,
      marginBottom: theme.spacing.sm,
      letterSpacing: 0.5,
    },
    card: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: theme.spacing.md,
      marginBottom: theme.spacing.sm,
    },
    emergenciaCard: {
      borderWidth: 1.5,
    },
    iconContainer: {
      width: 44,
      height: 44,
      borderRadius: theme.borderRadius.md,
      alignItems: 'center',
      justifyContent: 'center',
    },
    textContainer: {
      flex: 1,
      gap: 2,
    },
    formCard: {
      marginBottom: theme.spacing.sm,
    },
    categoriaLabel: {
      marginBottom: theme.spacing.sm,
      textTransform: 'uppercase',
    },
    categorias: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      gap: theme.spacing.sm,
      marginBottom: theme.spacing.md,
    },
    categoriaBtn: {
      borderRadius: theme.borderRadius.full,
      paddingHorizontal: theme.spacing.md,
      paddingVertical: theme.spacing.sm,
      borderWidth: 1,
      borderColor: theme.colors.border,
      backgroundColor: theme.colors.background,
    },
    categoriaBtnAtiva: {
      backgroundColor: theme.colors.primary,
      borderColor: theme.colors.primary,
    },
    input: {
      marginBottom: theme.spacing.sm,
    },
    aviso: {
      marginBottom: theme.spacing.md,
      lineHeight: 18,
    },
  });
}
