import { Station, StationHalt, Train } from '../types';
import { getAllStationsList } from '../data/allIndianStations';

export interface RouteSegmentDetails {
  fromStation: Station;
  toStation: Station;
  departureTime: string;
  arrivalTime: string;
  distanceKm: number;
  segmentFare: number;
  isModified: boolean;
}

/**
 * Returns the ordered station halt list for a train, falling back to
 * [fromStation, toStation] if halts metadata is absent or incomplete.
 */
export function getOrderedTrainHalts(train: Train): StationHalt[] {
  if (Array.isArray(train.halts) && train.halts.length >= 2) {
    return train.halts;
  }
  return [
    {
      stationCode: train.fromStation.code,
      stationName: train.fromStation.name,
      arrivalTime: '--',
      departureTime: train.departureTime,
      haltMinutes: 0,
      distanceKm: 0,
      dayNumber: 1,
      platform: '1',
      status: 'PASSED',
      delayMinutes: 0
    },
    {
      stationCode: train.toStation.code,
      stationName: train.toStation.name,
      arrivalTime: train.arrivalTime,
      departureTime: '--',
      haltMinutes: 0,
      distanceKm: train.distanceKm || 100,
      dayNumber: 1,
      platform: '1',
      status: 'UPCOMING',
      delayMinutes: 0
    }
  ];
}

export function haltToStation(halt: StationHalt, fallback: Station): Station {
  const known = getAllStationsList().find(
    (s) => s.code.toUpperCase() === halt.stationCode.toUpperCase()
  );
  if (known) return known;
  return {
    code: halt.stationCode,
    name: halt.stationName || fallback.name,
    city: halt.stationName || fallback.city,
    state: fallback.state,
    platforms: Number(halt.platform) || fallback.platforms || 2
  };
}

/**
 * Computes segment stations, timings, distance, and proportional fare
 * between boardingCode and destinationCode along a train's ordered halts.
 */
export function computeRouteSegment(
  train: Train,
  baseFare: number,
  boardingCode?: string,
  destinationCode?: string
): RouteSegmentDetails {
  const halts = getOrderedTrainHalts(train);
  const startIdxRaw = boardingCode
    ? halts.findIndex((h) => h.stationCode.toUpperCase() === boardingCode.toUpperCase())
    : 0;
  const endIdxRaw = destinationCode
    ? halts.findIndex((h) => h.stationCode.toUpperCase() === destinationCode.toUpperCase())
    : halts.length - 1;

  const startIdx = startIdxRaw >= 0 && startIdxRaw < halts.length - 1 ? startIdxRaw : 0;
  const endIdx = endIdxRaw > startIdx && endIdxRaw < halts.length ? endIdxRaw : halts.length - 1;

  const startHalt = halts[startIdx];
  const endHalt = halts[endIdx];

  const isModified =
    startHalt.stationCode.toUpperCase() !== train.fromStation.code.toUpperCase() ||
    endHalt.stationCode.toUpperCase() !== train.toStation.code.toUpperCase();

  const totalKm = Math.max(
    1,
    train.distanceKm || (halts[halts.length - 1].distanceKm - halts[0].distanceKm) || 1
  );
  const segmentKm = Math.max(10, Math.round(endHalt.distanceKm - startHalt.distanceKm) || totalKm);
  const ratio = isModified ? Math.max(0.25, Math.min(1, segmentKm / totalKm)) : 1;
  const segmentFare = isModified ? Math.max(120, Math.round(baseFare * ratio)) : baseFare;

  const departureTime =
    startHalt.departureTime && startHalt.departureTime !== '--'
      ? startHalt.departureTime
      : train.departureTime;
  const arrivalTime =
    endHalt.arrivalTime && endHalt.arrivalTime !== '--'
      ? endHalt.arrivalTime
      : train.arrivalTime;

  return {
    fromStation: isModified ? haltToStation(startHalt, train.fromStation) : train.fromStation,
    toStation: isModified ? haltToStation(endHalt, train.toStation) : train.toStation,
    departureTime,
    arrivalTime,
    distanceKm: isModified ? segmentKm : train.distanceKm,
    segmentFare,
    isModified
  };
}
