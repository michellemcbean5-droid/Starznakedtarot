import React, { useState, useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  TextInput,
  Alert,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Spacing, BorderRadius, Typography, Shadows, Layout } from '@/constants/theme';
import { useAppStore } from '@/store';

export default function JournalScreen() {
  const navigation = useNavigation();
  const readings = useAppStore((state) => state.readings);
  const toggleFavorite = useAppStore((state) => state.toggleFavorite);
  const deleteReading = useAppStore((state) => state.deleteReading);
  const updateReadingNotes = useAppStore((state) => state.updateReadingNotes);

  const [filter, setFilter] = useState<'all' | 'favorites'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [editingNotes, setEditingNotes] = useState<string | null>(null);
  const [noteText, setNoteText] = useState('');

  const filteredReadings = useMemo(
    () =>
      readings.filter((reading) => {
        if (filter === 'favorites' && !reading.isFavorite) return false;
        if (searchQuery) {
          const query = searchQuery.toLowerCase();
          return (
            reading.spreadType.toLowerCase().includes(query) ||
            reading.cards.some((c) => c.name.toLowerCase().includes(query)) ||
            (reading.question?.toLowerCase().includes(query) ?? false)
          );
        }
        return true;
      }),
    [readings, filter, searchQuery]
  );

  const handleDelete = (id: string) => {
    Alert.alert(
      'Delete Reading',
      'Are you sure you want to delete this reading?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Delete', style: 'destructive', onPress: () => deleteReading(id) },
      ]
    );
  };

  const startEditingNotes = (readingId: string, currentNotes: string) => {
    setEditingNotes(readingId);
    setNoteText(currentNotes || '');
  };

  const saveNotes = (readingId: string) => {
    updateReadingNotes(readingId, noteText);
    setEditingNotes(null);
    setNoteText('');
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Reading Journal</Text>
        <Text style={styles.headerSubtitle}>
          {readings.length} {readings.length === 1 ? 'reading' : 'readings'} saved
        </Text>
      </View>

      {/* Search */}
      <View style={styles.searchContainer}>
        <Ionicons name="search" size={20} color={Colors.textMuted} />
        <TextInput
          style={styles.searchInput}
          placeholder="Search readings..."
          placeholderTextColor={Colors.textMuted}
          value={searchQuery}
          onChangeText={setSearchQuery}
          accessibilityLabel="Search readings"
        />
        {searchQuery.length > 0 && (
          <TouchableOpacity
            onPress={() => setSearchQuery('')}
            accessibilityRole="button"
            accessibilityLabel="Clear search"
          >
            <Ionicons name="close-circle" size={20} color={Colors.textMuted} />
          </TouchableOpacity>
        )}
      </View>

      {/* Filter Tabs */}
      <View style={styles.filterContainer}>
        <TouchableOpacity
          style={[styles.filterTab, filter === 'all' && styles.filterTabActive]}
          onPress={() => setFilter('all')}
          accessibilityRole="tab"
          accessibilityLabel="All readings"
          accessibilityState={{ selected: filter === 'all' }}
        >
          <Text style={[styles.filterText, filter === 'all' && styles.filterTextActive]}>
            All
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.filterTab, filter === 'favorites' && styles.filterTabActive]}
          onPress={() => setFilter('favorites')}
          accessibilityRole="tab"
          accessibilityLabel="Favorite readings"
          accessibilityState={{ selected: filter === 'favorites' }}
        >
          <Text style={[styles.filterText, filter === 'favorites' && styles.filterTextActive]}>
            Favorites
          </Text>
        </TouchableOpacity>
      </View>

      {/* Readings List */}
      {filteredReadings.length === 0 ? (
        <View style={styles.emptyState}>
          <Ionicons name="book-outline" size={48} color={Colors.textMuted} />
          <Text style={styles.emptyTitle}>
            {searchQuery ? 'No readings match your search' : 'No readings yet'}
          </Text>
          <Text style={styles.emptySubtitle}>
            {searchQuery
              ? 'Try a different search term'
              : 'Start your first reading to see it here'}
          </Text>
          {!searchQuery && (
            <TouchableOpacity
              style={styles.emptyButton}
              onPress={() => navigation.navigate('SpreadSelection')}
            >
              <Text style={styles.emptyButtonText}>Start a Reading</Text>
            </TouchableOpacity>
          )}
        </View>
      ) : (
        <View style={styles.readingsList}>
          {filteredReadings.map((reading) => (
            <View key={reading.id} style={styles.readingCard}>
              <TouchableOpacity
                onPress={() => navigation.navigate('ReadingResult', { readingId: reading.id })}
                style={styles.readingHeader}
              >
                <View style={styles.readingInfo}>
                  <Text style={styles.readingType}>{reading.spreadType}</Text>
                  <Text style={styles.readingDate}>
                    {new Date(reading.timestamp).toLocaleDateString('en-US', {
                      month: 'short',
                      day: 'numeric',
                      year: 'numeric',
                      hour: '2-digit',
                      minute: '2-digit',
                    })}
                  </Text>
                </View>
                <View style={styles.readingActions}>
                  <TouchableOpacity
                    onPress={() => toggleFavorite(reading.id)}
                    style={styles.actionIcon}
                    accessibilityRole="button"
                    accessibilityLabel={
                      reading.isFavorite ? 'Remove from favorites' : 'Add to favorites'
                    }
                    accessibilityState={{ selected: reading.isFavorite }}
                  >
                    <Ionicons
                      name={reading.isFavorite ? 'heart' : 'heart-outline'}
                      size={22}
                      color={reading.isFavorite ? Colors.accentRose : Colors.textMuted}
                    />
                  </TouchableOpacity>
                  <TouchableOpacity
                    onPress={() => handleDelete(reading.id)}
                    style={styles.actionIcon}
                    accessibilityRole="button"
                    accessibilityLabel="Delete reading"
                  >
                    <Ionicons name="trash-outline" size={22} color={Colors.error} />
                  </TouchableOpacity>
                </View>
              </TouchableOpacity>

              {/* Cards Preview */}
              <TouchableOpacity
                onPress={() => navigation.navigate('ReadingResult', { readingId: reading.id })}
              >
                <View style={styles.cardsPreview}>
                  {reading.cards.slice(0, 5).map((card) => (
                    <View key={`${reading.id}-${card.id}`} style={styles.miniCard}>
                      <Text style={styles.miniCardText}>{card.name.slice(0, 2)}</Text>
                      {card.isReversed && (
                        <View style={styles.reversedIndicator}>
                          <Text style={styles.reversedText}>R</Text>
                        </View>
                      )}
                    </View>
                  ))}
                  {reading.cards.length > 5 && (
                    <View style={styles.moreCards}>
                      <Text style={styles.moreCardsText}>+{reading.cards.length - 5}</Text>
                    </View>
                  )}
                </View>
              </TouchableOpacity>

              {/* Question Preview */}
              {reading.question && (
                <View style={styles.questionPreview}>
                  <Ionicons name="help-circle" size={14} color={Colors.textMuted} />
                  <Text style={styles.questionText} numberOfLines={1}>
                    {reading.question}
                  </Text>
                </View>
              )}

              {/* Notes */}
              {editingNotes === reading.id ? (
                <View style={styles.notesEditContainer}>
                  <TextInput
                    style={styles.notesInput}
                    multiline
                    placeholder="Add your reflections..."
                    placeholderTextColor={Colors.textMuted}
                    value={noteText}
                    onChangeText={setNoteText}
                    maxLength={500}
                  />
                  <View style={styles.notesEditActions}>
                    <TouchableOpacity
                      style={styles.notesCancelButton}
                      onPress={() => {
                        setEditingNotes(null);
                        setNoteText('');
                      }}
                    >
                      <Text style={styles.notesCancelText}>Cancel</Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                      style={styles.notesSaveButton}
                      onPress={() => saveNotes(reading.id)}
                    >
                      <Text style={styles.notesSaveText}>Save</Text>
                    </TouchableOpacity>
                  </View>
                </View>
              ) : (
                <TouchableOpacity
                  style={styles.notesButton}
                  onPress={() => startEditingNotes(reading.id, reading.notes || '')}
                >
                  {reading.notes ? (
                    <View style={styles.notesPreview}>
                      <Ionicons name="document-text" size={14} color={Colors.primaryLight} />
                      <Text style={styles.notesPreviewText} numberOfLines={2}>
                        {reading.notes}
                      </Text>
                    </View>
                  ) : (
                    <View style={styles.addNotesRow}>
                      <Ionicons name="add-circle" size={16} color={Colors.textMuted} />
                      <Text style={styles.addNotesText}>Add notes</Text>
                    </View>
                  )}
                </TouchableOpacity>
              )}
            </View>
          ))}
        </View>
      )}

      <View style={styles.bottomPadding} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  header: {
    paddingHorizontal: Layout.screenPadding,
    paddingTop: Spacing.xl + 20,
    paddingBottom: Spacing.lg,
  },
  headerTitle: {
    ...Typography.h1,
    color: Colors.textPrimary,
  },
  headerSubtitle: {
    ...Typography.body,
    color: Colors.textSecondary,
    marginTop: Spacing.xs,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.backgroundCard,
    marginHorizontal: Layout.screenPadding,
    borderRadius: BorderRadius.lg,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    marginBottom: Spacing.md,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  searchInput: {
    flex: 1,
    ...Typography.body,
    color: Colors.textPrimary,
    marginLeft: Spacing.sm,
    paddingVertical: Spacing.xs,
  },
  filterContainer: {
    flexDirection: 'row',
    paddingHorizontal: Layout.screenPadding,
    marginBottom: Spacing.lg,
  },
  filterTab: {
    paddingVertical: Spacing.sm,
    paddingHorizontal: Spacing.lg,
    borderRadius: BorderRadius.full,
    marginRight: Spacing.sm,
    backgroundColor: Colors.backgroundCard,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  filterTabActive: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
  filterText: {
    ...Typography.bodySmall,
    color: Colors.textSecondary,
    fontWeight: '500',
  },
  filterTextActive: {
    color: Colors.textPrimary,
    fontWeight: '600',
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: Spacing.xxxl,
    paddingHorizontal: Layout.screenPadding,
  },
  emptyTitle: {
    ...Typography.h3,
    color: Colors.textSecondary,
    marginTop: Spacing.md,
  },
  emptySubtitle: {
    ...Typography.body,
    color: Colors.textMuted,
    marginTop: Spacing.xs,
    textAlign: 'center',
  },
  emptyButton: {
    marginTop: Spacing.lg,
    backgroundColor: Colors.primary,
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.xl,
    borderRadius: BorderRadius.md,
    ...Shadows.small,
  },
  emptyButtonText: {
    ...Typography.button,
    color: Colors.textPrimary,
  },
  readingsList: {
    paddingHorizontal: Layout.screenPadding,
  },
  readingCard: {
    backgroundColor: Colors.backgroundCard,
    borderRadius: BorderRadius.lg,
    padding: Spacing.md,
    marginBottom: Spacing.md,
    ...Shadows.small,
  },
  readingHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  readingInfo: {
    flex: 1,
  },
  readingType: {
    ...Typography.h4,
    color: Colors.textPrimary,
    textTransform: 'capitalize',
  },
  readingDate: {
    ...Typography.caption,
    color: Colors.textMuted,
    marginTop: Spacing.xs,
  },
  readingActions: {
    flexDirection: 'row',
  },
  actionIcon: {
    padding: Spacing.xs,
    marginLeft: Spacing.sm,
  },
  cardsPreview: {
    flexDirection: 'row',
    marginTop: Spacing.md,
    flexWrap: 'wrap',
  },
  miniCard: {
    width: 40,
    height: 56,
    backgroundColor: Colors.primaryDark,
    borderRadius: 6,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: Spacing.xs,
    marginBottom: Spacing.xs,
    borderWidth: 1,
    borderColor: Colors.primary,
    position: 'relative',
  },
  miniCardText: {
    ...Typography.caption,
    color: Colors.primaryLight,
    fontSize: 10,
  },
  reversedIndicator: {
    position: 'absolute',
    top: 2,
    right: 2,
    backgroundColor: Colors.warning,
    borderRadius: 4,
    paddingHorizontal: 2,
    paddingVertical: 1,
  },
  reversedText: {
    fontSize: 8,
    color: Colors.background,
    fontWeight: '700',
  },
  moreCards: {
    width: 40,
    height: 56,
    backgroundColor: Colors.backgroundElevated,
    borderRadius: 6,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.border,
    borderStyle: 'dashed',
  },
  moreCardsText: {
    ...Typography.caption,
    color: Colors.textMuted,
    fontSize: 10,
  },
  questionPreview: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: Spacing.sm,
    paddingTop: Spacing.sm,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
  },
  questionText: {
    ...Typography.caption,
    color: Colors.textSecondary,
    marginLeft: Spacing.xs,
    flex: 1,
  },
  notesButton: {
    marginTop: Spacing.sm,
    paddingTop: Spacing.sm,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
  },
  notesPreview: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  notesPreviewText: {
    ...Typography.caption,
    color: Colors.primaryLight,
    marginLeft: Spacing.xs,
    flex: 1,
    lineHeight: 18,
  },
  addNotesRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  addNotesText: {
    ...Typography.caption,
    color: Colors.textMuted,
    marginLeft: Spacing.xs,
  },
  notesEditContainer: {
    marginTop: Spacing.sm,
    paddingTop: Spacing.sm,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
  },
  notesInput: {
    backgroundColor: Colors.backgroundElevated,
    borderRadius: BorderRadius.md,
    padding: Spacing.md,
    ...Typography.bodySmall,
    color: Colors.textPrimary,
    minHeight: 80,
    textAlignVertical: 'top',
    borderWidth: 1,
    borderColor: Colors.border,
  },
  notesEditActions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    marginTop: Spacing.sm,
  },
  notesCancelButton: {
    paddingVertical: Spacing.sm,
    paddingHorizontal: Spacing.md,
    marginRight: Spacing.sm,
  },
  notesCancelText: {
    ...Typography.bodySmall,
    color: Colors.textSecondary,
  },
  notesSaveButton: {
    backgroundColor: Colors.primary,
    paddingVertical: Spacing.sm,
    paddingHorizontal: Spacing.lg,
    borderRadius: BorderRadius.md,
  },
  notesSaveText: {
    ...Typography.bodySmall,
    color: Colors.textPrimary,
    fontWeight: '600',
  },
  bottomPadding: {
    height: Spacing.xxl,
  },
});
