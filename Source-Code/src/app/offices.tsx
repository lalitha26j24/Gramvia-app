import { Ionicons } from '@expo/vector-icons';
import * as Linking from 'expo-linking';
import * as Location from 'expo-location';
import { useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';

import {
  AppButton,
  AppCard,
  AppHeader,
  AppText,
  InfoCallout,
  SectionHeader,
  SourceMetaCard,
  StatusBadge,
} from '@/components';
import { GOVERNMENT_OFFICES } from '@/data/directory';
import { LOCAL_BODY_TYPES, TAMIL_NADU_DISTRICTS } from '@/data/locations';
import { GOVERNMENT_SERVICES } from '@/data/services';
import {
  OFFICE_TYPE_LABELS,
  buildDirectionsUrl,
  buildMapSearchUrl,
  formatDistanceLabel,
  routeSmartOffice,
  type GeoCoords,
} from '@/services/officeRouting';
import { useAppStore } from '@/store/AppContext';
import { useAppTheme } from '@/theme/ThemeContext';
import { RADIUS, SPACING } from '@/theme/tokens';
import type { GovOffice, OfficeFacilityType } from '@/types/civic';

const TYPE_FILTERS: readonly { key: OfficeFacilityType | 'all'; label: string }[] = [
  { key: 'all', label: 'All' },
  { key: 'gram_panchayat', label: 'Gram Panchayat' },
  { key: 'bdo', label: 'BDO' },
  { key: 'district_panchayat', label: 'District Panchayat' },
  { key: 'esevai', label: 'e-Sevai' },
  { key: 'taluk', label: 'Taluk' },
  { key: 'collectorate', label: 'Collectorate' },
  { key: 'facility', label: 'Facilities' },
];

export default function OfficesScreen() {
  const { colors } = useAppTheme();
  const { profile, updateProfile } = useAppStore();

  const [mode, setMode] = useState<'router' | 'directory'>('router');
  const [selectedServiceId, setSelectedServiceId] = useState(GOVERNMENT_SERVICES[0].id);
  const [district, setDistrict] = useState(profile.district);
  const [localBody, setLocalBody] = useState(profile.localBody);
  const [showAllDistricts, setShowAllDistricts] = useState(false);
  const [typeFilter, setTypeFilter] = useState<OfficeFacilityType | 'all'>('all');
  const [userCoords, setUserCoords] = useState<GeoCoords | undefined>();
  const [locationMsg, setLocationMsg] = useState<string | null>(null);

  const recommendation = useMemo(
    () => routeSmartOffice(selectedServiceId, district, localBody),
    [selectedServiceId, district, localBody],
  );

  const filteredOffices = useMemo(() => {
    if (typeFilter === 'all') return GOVERNMENT_OFFICES;
    return GOVERNMENT_OFFICES.filter((o) => o.officeType === typeFilter);
  }, [typeFilter]);

  const displayedDistricts = showAllDistricts
    ? TAMIL_NADU_DISTRICTS
    : TAMIL_NADU_DISTRICTS.slice(0, 12);

  const handleRequestGps = async () => {
    try {
      const perm = await Location.requestForegroundPermissionsAsync();
      if (!perm.granted) {
        setLocationMsg(
          'Location permission denied. You can select your district and local body manually below.',
        );
        return;
      }
      const pos = await Location.getCurrentPositionAsync({ accuracy: Location.Accuracy.Balanced });
      const coords = {
        latitude: Number(pos.coords.latitude.toFixed(5)),
        longitude: Number(pos.coords.longitude.toFixed(5)),
      };
      setUserCoords(coords);
      setLocationMsg(
        `GPS origin captured (${coords.latitude}, ${coords.longitude}). Navigation links will route from your current location.`,
      );
    } catch {
      setLocationMsg('Unable to access GPS on this device. Manual district selection is active.');
    }
  };

  const renderOfficeCard = (office: GovOffice, highlightLabel?: string) => (
    <AppCard key={office.id} variant={highlightLabel ? 'tinted' : 'elevated'}>
      <View style={styles.rowBetween}>
        <StatusBadge
          label={highlightLabel ?? OFFICE_TYPE_LABELS[office.officeType]}
          tone={highlightLabel ? 'primary' : 'secondary'}
          icon="business-outline"
        />
        <StatusBadge
          label={office.verifiedHoursStatus === 'online_24x7' ? 'Portal 24×7' : 'Verify Hours Locally'}
          tone={office.verifiedHoursStatus === 'online_24x7' ? 'success' : 'neutral'}
        />
      </View>

      <AppText variant="heading">{office.name}</AppText>

      <View style={styles.infoRow}>
        <Ionicons name="location-outline" size={16} color={colors.primary} />
        <AppText variant="caption" tone="secondary" style={styles.flex1}>
          Address: {office.addressGuidance}
        </AppText>
      </View>

      <View style={styles.infoRow}>
        <Ionicons name="call-outline" size={16} color={colors.secondary} />
        <AppText variant="caption" tone="secondary" style={styles.flex1}>
          Contact: {office.contactGuidance}
        </AppText>
      </View>

      <View style={styles.infoRow}>
        <Ionicons name="time-outline" size={16} color={colors.textMuted} />
        <AppText variant="caption" tone="muted" style={styles.flex1}>
          Working Hours: {office.typicalHoursNote}
        </AppText>
      </View>

      <View style={styles.infoRow}>
        <Ionicons name="navigate-outline" size={16} color={colors.accent} />
        <AppText variant="caption" tone="warning" style={styles.flex1}>
          Distance: {formatDistanceLabel(userCoords, office.coordinates)}
        </AppText>
      </View>

      <AppText variant="caption" weight="700">
        Available Services:
      </AppText>
      {office.handles.map((h) => (
        <AppText key={h} variant="caption" tone="secondary">
          • {h}
        </AppText>
      ))}

      <View style={styles.btnRow}>
        <AppButton
          label="Map Location"
          size="sm"
          variant="outline"
          icon="map-outline"
          onPress={() => void Linking.openURL(buildMapSearchUrl(office, district))}
        />
        <AppButton
          label="Navigate"
          size="sm"
          variant="secondary"
          icon="navigate-outline"
          onPress={() =>
            void Linking.openURL(buildDirectionsUrl(office, district, 'Tamil Nadu', userCoords))
          }
        />
        {office.officialPortalUrl ? (
          <AppButton
            label="Official Portal"
            size="sm"
            variant="primary"
            icon="open-outline"
            onPress={() => void Linking.openURL(office.officialPortalUrl!)}
          />
        ) : null}
      </View>

      <SourceMetaCard source={office.source} compact />
    </AppCard>
  );

  return (
    <View style={[styles.root, { backgroundColor: colors.background }]}>
      <AppHeader
        title="Office Finder & Routing"
        subtitle={`${district} • ${localBody}`}
        showBack
      />
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <InfoCallout
          tone="warning"
          title="No Fabricated Contacts or Boundaries"
          message="Gramvia does NOT invent local phone numbers, street addresses, building GPS coordinates, or ward jurisdictions. Always verify exact contacts and timings on official portals or notice boards."
        />

        {/* Mode Toggle */}
        <View style={styles.btnRow}>
          <AppButton
            label="Smart Office Router"
            size="sm"
            variant={mode === 'router' ? 'primary' : 'outline'}
            icon="compass-outline"
            onPress={() => setMode('router')}
          />
          <AppButton
            label={`All Offices (${GOVERNMENT_OFFICES.length})`}
            size="sm"
            variant={mode === 'directory' ? 'primary' : 'outline'}
            icon="business-outline"
            onPress={() => setMode('directory')}
          />
        </View>

        {/* Manual Location + Optional GPS Card */}
        <AppCard>
          <SectionHeader
            title="Location & Jurisdiction"
            subtitle="Select district & local body manually, or attach optional GPS origin."
            actionLabel="Use GPS"
            onActionPress={() => void handleRequestGps()}
          />
          {locationMsg ? <InfoCallout tone="info" message={locationMsg} /> : null}

          <AppText variant="caption" weight="700">
            District ({TAMIL_NADU_DISTRICTS.length} Tamil Nadu districts)
          </AppText>
          <View style={styles.chipRow}>
            {displayedDistricts.map((d) => {
              const active = district === d;
              return (
                <Pressable
                  key={d}
                  onPress={() => {
                    setDistrict(d);
                    updateProfile({ district: d });
                  }}
                  style={[
                    styles.chip,
                    {
                      backgroundColor: active ? colors.secondary : colors.surface,
                      borderColor: active ? colors.secondary : colors.border,
                    },
                  ]}
                >
                  <AppText
                    variant="micro"
                    style={{ color: active ? colors.textInverse : colors.textPrimary }}
                  >
                    {d}
                  </AppText>
                </Pressable>
              );
            })}
          </View>
          <AppButton
            label={showAllDistricts ? 'Show fewer districts' : 'Show all 38 districts'}
            size="sm"
            variant="ghost"
            onPress={() => setShowAllDistricts((v) => !v)}
          />

          <AppText variant="caption" weight="700">
            Local Body Jurisdiction
          </AppText>
          <View style={styles.chipRow}>
            {LOCAL_BODY_TYPES.map((lb) => {
              const active = localBody === lb;
              return (
                <Pressable
                  key={lb}
                  onPress={() => {
                    setLocalBody(lb);
                    updateProfile({ localBody: lb });
                  }}
                  style={[
                    styles.chip,
                    {
                      backgroundColor: active ? colors.primary : colors.surface,
                      borderColor: active ? colors.primary : colors.border,
                    },
                  ]}
                >
                  <AppText
                    variant="micro"
                    style={{ color: active ? colors.textInverse : colors.textPrimary }}
                  >
                    {lb}
                  </AppText>
                </Pressable>
              );
            })}
          </View>
        </AppCard>

        {mode === 'router' ? (
          <>
            <AppCard>
              <SectionHeader
                title="Smart Office Routing"
                subtitle="Select the service you need to see which office level handles it."
              />
              <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.hList}>
                {GOVERNMENT_SERVICES.map((srv) => {
                  const active = srv.id === selectedServiceId;
                  return (
                    <Pressable
                      key={srv.id}
                      onPress={() => setSelectedServiceId(srv.id)}
                      style={[
                        styles.chip,
                        {
                          backgroundColor: active ? colors.primary : colors.surfaceElevated,
                          borderColor: active ? colors.primary : colors.border,
                        },
                      ]}
                    >
                      <AppText
                        variant="micro"
                        style={{ color: active ? colors.textInverse : colors.textPrimary }}
                      >
                        {srv.name}
                      </AppText>
                    </Pressable>
                  );
                })}
              </ScrollView>

              <InfoCallout
                tone="brand"
                icon="compass-outline"
                title={`Routing for: ${recommendation.serviceName}`}
                message={`${recommendation.routingReason}\n${recommendation.jurisdictionNotice}`}
              />
            </AppCard>

            <SectionHeader title="Recommended Primary Office" />
            {renderOfficeCard(recommendation.primaryOffice, 'Recommended First')}

            {recommendation.secondaryOffices.length > 0 ? (
              <>
                <SectionHeader title="Related / Escalation Offices" />
                {recommendation.secondaryOffices.map((o) => renderOfficeCard(o))}
              </>
            ) : null}
          </>
        ) : (
          <>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.hList}>
              {TYPE_FILTERS.map((f) => {
                const active = typeFilter === f.key;
                return (
                  <Pressable
                    key={f.key}
                    onPress={() => setTypeFilter(f.key)}
                    style={[
                      styles.chip,
                      {
                        backgroundColor: active ? colors.primary : colors.surfaceElevated,
                        borderColor: active ? colors.primary : colors.border,
                      },
                    ]}
                  >
                    <AppText
                      variant="micro"
                      style={{ color: active ? colors.textInverse : colors.textPrimary }}
                    >
                      {f.label}
                    </AppText>
                  </Pressable>
                );
              })}
            </ScrollView>

            <SectionHeader title={`Government Facilities (${filteredOffices.length})`} />
            {filteredOffices.map((office) => renderOfficeCard(office))}
          </>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  content: { padding: SPACING.lg, gap: SPACING.md, paddingBottom: SPACING.xxxl },
  rowBetween: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: SPACING.xs,
    flexWrap: 'wrap',
  },
  infoRow: { flexDirection: 'row', alignItems: 'flex-start', gap: 6 },
  flex1: { flex: 1 },
  btnRow: { flexDirection: 'row', flexWrap: 'wrap', gap: SPACING.sm },
  chipRow: { flexDirection: 'row', flexWrap: 'wrap', gap: SPACING.xs + 2 },
  hList: { gap: SPACING.xs + 2, paddingRight: SPACING.md },
  chip: {
    borderRadius: RADIUS.pill,
    borderWidth: 1,
    paddingHorizontal: SPACING.md,
    paddingVertical: 6,
  },
});
