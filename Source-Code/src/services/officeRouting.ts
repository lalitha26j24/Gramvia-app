import { GOVERNMENT_OFFICES } from '@/data/directory';
import { GOVERNMENT_SERVICES } from '@/data/services';
import type { GovOffice, OfficeFacilityType } from '@/types/civic';

export interface GeoCoords {
  latitude: number;
  longitude: number;
}

export const OFFICE_TYPE_LABELS: Record<OfficeFacilityType, string> = {
  gram_panchayat: 'Gram Panchayat',
  bdo: 'BDO Office',
  district_panchayat: 'District Panchayat',
  esevai: 'e-Sevai Centre',
  taluk: 'Taluk Office',
  collectorate: 'Collectorate',
  facility: 'Gov Facility',
};

export function calculateHaversineDistanceKm(a: GeoCoords, b: GeoCoords): number {
  const toRad = (deg: number) => (deg * Math.PI) / 180;
  const earthRadiusKm = 6371;
  const dLat = toRad(b.latitude - a.latitude);
  const dLon = toRad(b.longitude - a.longitude);
  const lat1 = toRad(a.latitude);
  const lat2 = toRad(b.latitude);

  const sinLat = Math.sin(dLat / 2);
  const sinLon = Math.sin(dLon / 2);
  const h = sinLat * sinLat + Math.cos(lat1) * Math.cos(lat2) * sinLon * sinLon;
  const c = 2 * Math.atan2(Math.sqrt(h), Math.sqrt(1 - h));
  return Math.round(earthRadiusKm * c * 10) / 10;
}

export function formatDistanceLabel(
  userCoords: GeoCoords | undefined,
  officeCoords: GeoCoords | undefined,
): string {
  if (userCoords && officeCoords) {
    return `~${calculateHaversineDistanceKm(userCoords, officeCoords)} km (straight-line estimate)`;
  }
  return 'Exact building GPS not preloaded — use Map Search to check distance';
}

export function buildMapSearchUrl(
  office: GovOffice,
  district: string,
  state = 'Tamil Nadu',
): string {
  const query = `${office.mapQueryKeyword}, ${district}, ${state}`;
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}

export function buildDirectionsUrl(
  office: GovOffice,
  district: string,
  state = 'Tamil Nadu',
  userCoords?: GeoCoords,
): string {
  const destination = office.coordinates
    ? `${office.coordinates.latitude},${office.coordinates.longitude}`
    : `${office.mapQueryKeyword}, ${district}, ${state}`;
  const params = [`api=1`, `destination=${encodeURIComponent(destination)}`];
  if (userCoords) {
    params.push(`origin=${encodeURIComponent(`${userCoords.latitude},${userCoords.longitude}`)}`);
  }
  return `https://www.google.com/maps/dir/?${params.join('&')}`;
}

export interface SmartOfficeRecommendation {
  serviceName: string;
  primaryOffice: GovOffice;
  secondaryOffices: GovOffice[];
  routingReason: string;
  jurisdictionNotice: string;
}

export function routeSmartOffice(
  serviceId: string,
  district: string,
  localBody: string,
): SmartOfficeRecommendation {
  const service = GOVERNMENT_SERVICES.find((s) => s.id === serviceId);
  const matching = GOVERNMENT_OFFICES.filter((o) => o.serviceIds.includes(serviceId));
  const isUrbanLocalBody = /municipality|corporation/i.test(localBody);

  const fallbackPrimary =
    GOVERNMENT_OFFICES.find((o) => o.id === 'office-village-panchayat') ?? GOVERNMENT_OFFICES[0];

  let primaryOffice: GovOffice = matching[0] ?? fallbackPrimary;
  let secondaryOffices: GovOffice[] = matching.slice(1);

  if (serviceId === 'srv-community-cert' || serviceId === 'srv-income-cert' || serviceId === 'srv-nativity-cert') {
    const esevai = GOVERNMENT_OFFICES.find((o) => o.id === 'office-taluk-esevai');
    const taluk = GOVERNMENT_OFFICES.find((o) => o.id === 'office-taluk-revenue');
    if (esevai) {
      primaryOffice = esevai;
      secondaryOffices = taluk ? [taluk] : [];
    }
  } else if (serviceId === 'srv-birth-cert' || serviceId === 'srv-death-cert') {
    const crstn = GOVERNMENT_OFFICES.find((o) => o.id === 'office-birth-death');
    const phc = GOVERNMENT_OFFICES.find((o) => o.id === 'office-phc');
    if (crstn) {
      primaryOffice = crstn;
      secondaryOffices = phc ? [phc] : [];
    }
  } else if (serviceId === 'srv-mgnrega' || serviceId === 'srv-rural-housing') {
    const bdo = GOVERNMENT_OFFICES.find((o) => o.id === 'office-bdo');
    const distPanchayat = GOVERNMENT_OFFICES.find((o) => o.id === 'office-district-panchayat');
    const vp = GOVERNMENT_OFFICES.find((o) => o.id === 'office-village-panchayat');
    if (bdo) {
      primaryOffice = serviceId === 'srv-mgnrega' && vp ? vp : bdo;
      secondaryOffices = [vp, bdo, distPanchayat].filter(
        (o): o is GovOffice => Boolean(o && o.id !== primaryOffice.id),
      );
    }
  }

  const urbanNote =
    isUrbanLocalBody && primaryOffice.officeType === 'gram_panchayat'
      ? `Note: Because you selected "${localBody}", check your Municipal / Corporation Zonal Office instead of a rural Gram Panchayat.`
      : `Selected jurisdiction: ${localBody}, ${district} District.`;

  const routingReason = service
    ? `Recommended based on verified authority metadata for "${service.name}" (${service.responsibleAuthority}).`
    : 'Showing standard first-level local government office guidance.';

  return {
    serviceName: service?.name ?? 'General Civic Service',
    primaryOffice,
    secondaryOffices,
    routingReason,
    jurisdictionNotice: `${urbanNote} Confirm exact ward/taluk jurisdiction on the official portal or local notice board — Gramvia does not invent boundaries.`,
  };
}
