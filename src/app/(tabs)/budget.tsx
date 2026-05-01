import { Header } from '@/components/header';
import { ThemedText } from '@/components/themed-text';
import { Colors, MaxContentWidth, Spacing } from '@/constants/theme';
import { BudgetCard } from '@/features/budget/compoents/BudgetCard';
import { CategoryItem } from '@/features/budget/compoents/CategoryItem';
import { useBudgetData } from '@/features/budget/hooks/useBudgetData';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';

const formatCurrency = (value: number) =>
    value.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 });

export default function BudgetScreen() {

    const {
        budgetCards,
        totalLimit,
        totalSpent,
        totalRemaining,
        totalProgress,
        isOnTrack,
        categoryTiles,
        getCategoryIcon
    } = useBudgetData();


    return (
        <SafeAreaView style={styles.safeArea}>
            <Header />
            <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>

                <View style={styles.heroCard}>
                    <View style={styles.heroTopRow}>
                        <View>
                            <ThemedText style={styles.heroLabel}>MONTHLY BUDGET</ThemedText>
                            <ThemedText style={styles.heroAmount}>${formatCurrency(totalSpent)}</ThemedText>
                        </View>
                        <View style={[styles.statusPill, isOnTrack ? styles.statusGood : styles.statusBad]}>
                            <ThemedText style={styles.statusText}>{isOnTrack ? 'ON TRACK' : 'WATCH LIST'}</ThemedText>
                        </View>
                    </View>

                    <View style={styles.heroTrack}>
                        <View style={[styles.heroFill, { width: `${totalProgress}%` }]} />
                    </View>

                    <View style={styles.heroMetaRow}>
                        <ThemedText style={styles.heroMetaLeft}>
                            {Math.round(totalProgress)}% of ${formatCurrency(totalLimit)} limit
                        </ThemedText>
                        <ThemedText style={styles.heroMetaRight}>${formatCurrency(totalRemaining)} left</ThemedText>
                    </View>
                </View>

                <View style={styles.sectionHeader}>
                    <ThemedText style={styles.sectionTitle}>Category</ThemedText>
                    <Pressable>
                        <ThemedText style={styles.sectionAction}>View all</ThemedText>
                    </Pressable>
                </View>

                <View style={styles.categoryPanel}>
                    <ScrollView
                        horizontal
                        showsHorizontalScrollIndicator={false}
                        contentContainerStyle={styles.categoryScrollContent}>
                        {categoryTiles.map((category, index) => (
                            <CategoryItem
                                key={category.id}
                                name={category.name}
                                icon={getCategoryIcon(category.name)}
                                isSelected={index === 0}
                            />
                        ))}
                        <CategoryItem name="New" icon="+" isAddNew onPress={() => router.push("/budget/add-category")} />
                    </ScrollView>
                </View>
                <Pressable style={styles.cta}
                onPress={() => router.push('/budget/add-category')}
                >
                    <ThemedText style={styles.ctaText}>+ Add New Category</ThemedText>
                </Pressable>
                <View style={styles.sectionHeader}>
                    <ThemedText style={styles.sectionTitle}>Categories</ThemedText>
                    <Pressable
                    onPress={() => router.push('/budget/categories')}
                    >
                        <ThemedText style={styles.sectionAction}
                        >
                            View all
                        </ThemedText>
                    </Pressable>

                </View>

                <View style={styles.cardsWrap}>
                    <View style={styles.cardsWrap}>
                        {budgetCards.map(card => (
                            <BudgetCard key={card.id} card={card} />
                        ))}
                    </View>
                </View>
            </ScrollView>
        </SafeAreaView>
    );
}


const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: Colors.background,
    },
    content: {
        width: '100%',
        maxWidth: MaxContentWidth,
        alignSelf: 'center',
        paddingHorizontal: Spacing.four,
        paddingTop: Spacing.two,
        paddingBottom: Spacing.six,
        gap: Spacing.four,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    brandWrap: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: Spacing.two,
    },
    avatarFrame: {
        width: 30,
        height: 30,
        borderRadius: 15,
        overflow: 'hidden',
        backgroundColor: Colors.surface,
    },
    avatar: {
        width: '100%',
        height: '100%',
    },
    brand: {
        color: Colors.brandBlue,
        fontSize: 18,
        fontWeight: '700',
        letterSpacing: -0.3,
    },
    subtitle: {
        color: Colors.textSecondary,
        fontSize: 12,
        marginTop: 2,
    },
    bell: {
        width: 40,
        height: 40,
        borderRadius: 12,
        backgroundColor: Colors.surface,
        justifyContent: 'center',
        alignItems: 'center',
    },
    bellIcon: {
        width: 18,
        height: 18,
        tintColor: Colors.brandBlue,
        resizeMode: 'contain',
    },
    heroCard: {
        backgroundColor: Colors.brandBlue,
        borderRadius: 28,
        padding: Spacing.four,
        gap: Spacing.three,
    },
    heroTopRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        gap: Spacing.two,
    },
    heroLabel: {
        color: '#DCE7FF',
        fontSize: 11,
        fontWeight: '700',
        letterSpacing: 1.2,
    },
    heroAmount: {
        color: Colors.textInverted,
        fontSize: 32,
        fontWeight: '700',
        marginTop: Spacing.half,
    },
    statusPill: {
        borderRadius: 999,
        paddingHorizontal: Spacing.two,
        paddingVertical: Spacing.half,
    },
    statusGood: {
        backgroundColor: 'rgba(22, 163, 74, 0.22)',
    },
    statusBad: {
        backgroundColor: 'rgba(217, 45, 32, 0.22)',
    },
    statusText: {
        color: Colors.textInverted,
        fontSize: 11,
        fontWeight: '700',
        letterSpacing: 0.8,
    },
    heroTrack: {
        width: '100%',
        height: 14,
        borderRadius: 999,
        backgroundColor: 'rgba(255, 255, 255, 0.28)',
        overflow: 'hidden',
    },
    heroFill: {
        height: '100%',
        borderRadius: 999,
        backgroundColor: '#8EB5FF',
    },
    heroMetaRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        gap: Spacing.two,
    },
    heroMetaLeft: {
        color: '#DCE7FF',
        fontSize: 12,
        fontWeight: '600',
    },
    heroMetaRight: {
        color: Colors.textInverted,
        fontSize: 12,
        fontWeight: '600',
    },
    sectionHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginTop: Spacing.one,
    },
    sectionTitle: {
        fontSize: 12,
        fontWeight: '700',
        textTransform: 'uppercase',
        color: Colors.text,
    },
    sectionAction: {
        color: Colors.brandBlue,
        fontSize: 12,
        fontWeight: '700',
        letterSpacing: 0.8,
    },
    cardsWrap: {
        gap: Spacing.three,
    },
    categoryPanel: {
        padding: Spacing.three,
    },
    categoryScrollContent: {
        gap: Spacing.two,
        paddingRight: Spacing.two,
    },
    cta: {
        marginTop: Spacing.four,
        backgroundColor: Colors.brandBlue,
        borderRadius: 12,
        paddingVertical: Spacing.two,
        justifyContent: 'center',
        alignItems: 'center',
    },
    ctaText: {
        color: Colors.textInverted,
        fontSize: 16,
        fontWeight: '700',
        letterSpacing: 0.2,
    },
});