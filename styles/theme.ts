import { StyleSheet } from 'react-native';

export const colors = {
    primary: '#1B4332',
    gold: '#C9A227',
    background: '#F1F3F0',
    card: '#FFFFFF',
    text: '#16211B',
    muted: '#6B7A72',
    border: '#DDE3DE',
    danger: '#A4243B',
};

export const styles = StyleSheet.create({
    screen: {
        flex: 1,
        backgroundColor: colors.background,
    },
    content: {
        padding: 20,
        paddingBottom: 40,
    },
    pageTitle: {
        fontSize: 22,
        fontWeight: 'bold',
        color: colors.primary,
        marginBottom: 4,
    },
    pageSubtitle: {
        fontSize: 14,
        color: colors.muted,
        marginBottom: 20,
        lineHeight: 20,
    },
    sectionLabel: {
        fontSize: 12,
        fontWeight: 'bold',
        color: colors.muted,
        letterSpacing: 1,
        marginBottom: 10,
        marginTop: 4,
    },

    field: {
        marginBottom: 14,
    },
    fieldLabel: {
        fontSize: 13,
        fontWeight: '600',
        color: colors.text,
        marginBottom: 6,
    },
    input: {
        backgroundColor: colors.card,
        borderWidth: 1,
        borderColor: colors.border,
        borderRadius: 10,
        paddingHorizontal: 14,
        paddingVertical: 12,
        fontSize: 15,
        color: colors.text,
    },

    // year level chips
    chipRow: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        marginBottom: 14,
    },
    chip: {
        borderWidth: 1,
        borderColor: colors.border,
        backgroundColor: colors.card,
        borderRadius: 20,
        paddingVertical: 8,
        paddingHorizontal: 16,
        marginRight: 8,
        marginBottom: 8,
    },
    chipActive: {
        backgroundColor: colors.primary,
        borderColor: colors.primary,
    },
    chipText: {
        fontSize: 14,
        color: colors.text,
    },
    chipTextActive: {
        color: '#FFFFFF',
        fontWeight: '600',
    },

    // profile picture picker
    avatarRow: {
        flexDirection: 'row',
        marginBottom: 18,
    },
    avatarOption: {
        borderWidth: 3,
        borderColor: 'transparent',
        borderRadius: 40,
        marginRight: 12,
    },
    avatarOptionActive: {
        borderColor: colors.gold,
    },
    avatarImage: {
        width: 66,
        height: 66,
        borderRadius: 33,
    },

    // progress bar
    progressTrack: {
        height: 8,
        backgroundColor: colors.border,
        borderRadius: 4,
        overflow: 'hidden',
        marginBottom: 6,
    },
    progressFill: {
        height: 8,
        backgroundColor: colors.primary,
    },
    progressText: {
        fontSize: 12,
        color: colors.muted,
        marginBottom: 18,
    },

    primaryButton: {
        backgroundColor: colors.primary,
        borderRadius: 10,
        paddingVertical: 15,
        alignItems: 'center',
        marginBottom: 10,
    },
    primaryButtonText: {
        color: '#FFFFFF',
        fontSize: 16,
        fontWeight: '600',
    },
    ghostButton: {
        borderWidth: 1.5,
        borderColor: colors.primary,
        borderRadius: 10,
        paddingVertical: 13,
        alignItems: 'center',
        marginBottom: 10,
    },
    ghostButtonText: {
        color: colors.primary,
        fontSize: 15,
        fontWeight: '600',
    },
    dangerButton: {
        borderWidth: 1.5,
        borderColor: colors.danger,
        borderRadius: 10,
        paddingVertical: 13,
        alignItems: 'center',
    },
    dangerButtonText: {
        color: colors.danger,
        fontSize: 15,
        fontWeight: '600',
    },

    previewCard: {
        backgroundColor: colors.card,
        borderRadius: 12,
        padding: 14,
        flexDirection: 'row',
        alignItems: 'center',
        borderLeftWidth: 4,
        borderLeftColor: colors.gold,
        marginBottom: 18,
    },
    previewImage: {
        width: 52,
        height: 52,
        borderRadius: 26,
        marginRight: 14,
    },
    previewTextBox: {
        flex: 1,
    },
    previewName: {
        fontSize: 16,
        fontWeight: 'bold',
        color: colors.text,
    },
    previewMeta: {
        fontSize: 13,
        color: colors.muted,
        marginTop: 2,
    },
    emptyCard: {
        backgroundColor: colors.card,
        borderRadius: 12,
        padding: 20,
        alignItems: 'center',
        borderWidth: 1,
        borderColor: colors.border,
        borderStyle: 'dashed',
        marginBottom: 18,
    },
    emptyText: {
        fontSize: 14,
        color: colors.muted,
        textAlign: 'center',
        lineHeight: 20,
    },

    idCard: {
        backgroundColor: colors.card,
        borderRadius: 16,
        overflow: 'hidden',
        marginBottom: 20,
    },
    idBand: {
        backgroundColor: colors.primary,
        paddingVertical: 14,
        alignItems: 'center',
    },
    idHole: {
        width: 46,
        height: 8,
        borderRadius: 4,
        backgroundColor: colors.background,
        marginBottom: 8,
    },
    idBandText: {
        color: colors.gold,
        fontSize: 12,
        fontWeight: 'bold',
        letterSpacing: 3,
    },
    idBody: {
        padding: 20,
        alignItems: 'center',
    },
    idPhoto: {
        width: 96,
        height: 96,
        borderRadius: 48,
        marginTop: -8,
        marginBottom: 12,
    },
    idName: {
        fontSize: 20,
        fontWeight: 'bold',
        color: colors.text,
        textAlign: 'center',
    },
    idCourse: {
        fontSize: 13,
        color: colors.muted,
        marginTop: 4,
        marginBottom: 16,
        textAlign: 'center',
    },
    idDivider: {
        height: 1,
        backgroundColor: colors.border,
        alignSelf: 'stretch',
        marginBottom: 14,
    },
    idRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignSelf: 'stretch',
        paddingVertical: 9,
    },
    idLabel: {
        fontSize: 13,
        color: colors.muted,
    },
    idValue: {
        fontSize: 14,
        fontWeight: '600',
        color: colors.text,
        flexShrink: 1,
        textAlign: 'right',
        marginLeft: 12,
    },
    idFooter: {
        backgroundColor: colors.gold,
        paddingVertical: 8,
        alignItems: 'center',
    },
    idFooterText: {
        fontSize: 11,
        fontWeight: 'bold',
        color: '#2A2410',
        letterSpacing: 1,
    },
});