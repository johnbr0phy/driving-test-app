import { Bytes, doc, GeoPoint, Timestamp, type DocumentData } from 'firebase/firestore';
import { db } from '@/lib/firebase';

// Firestore REST returns tagged values, including timestamps inside arrays.
// Decode before handing data to the store so later writes preserve SDK types.
type Fields = Record<string, Value>;
type Value =
  | { nullValue: null }
  | { booleanValue: boolean }
  | { stringValue: string }
  | { integerValue: string }
  | { doubleValue: number | string }
  | { timestampValue: string }
  | { mapValue: { fields?: Fields } }
  | { arrayValue: { values?: Value[] } }
  | { bytesValue: string }
  | { geoPointValue: { latitude: number; longitude: number } }
  | { referenceValue: string };

function decode(value: Value): unknown {
  if ('nullValue' in value) return null;
  if ('booleanValue' in value) return value.booleanValue;
  if ('stringValue' in value) return value.stringValue;
  if ('integerValue' in value) return Number(value.integerValue);
  if ('doubleValue' in value) return Number(value.doubleValue);
  if ('timestampValue' in value) {
    // Parse whole seconds only. The REST response can have nine fractional
    // digits, which Date cannot preserve and some phones reject.
    const [, whole, fraction = ''] = value.timestampValue.match(/^([^.]+)(?:\.(\d{1,9}))?Z$/) ?? [];
    const seconds = Date.parse(whole + 'Z') / 1000;
    if (!Number.isFinite(seconds)) throw new Error('Invalid timestamp');
    return new Timestamp(seconds, Number(fraction.padEnd(9, '0')));
  }
  if ('arrayValue' in value) return (value.arrayValue.values ?? []).map(decode);
  if ('mapValue' in value) return decodeAccountFields(value.mapValue.fields ?? {});
  if ('bytesValue' in value) return Bytes.fromBase64String(value.bytesValue);
  if ('geoPointValue' in value) return new GeoPoint(value.geoPointValue.latitude, value.geoPointValue.longitude);
  if ('referenceValue' in value) {
    const path = value.referenceValue.match(/^projects\/[^/]+\/databases\/[^/]+\/documents\/(.+)$/)?.[1];
    if (path) return doc(db, path);
  }
  throw new Error('Unknown Firestore field type');
}

export function decodeAccountFields(fields: Fields): DocumentData {
  return Object.fromEntries(Object.entries(fields).map(([key, value]) => [key, decode(value)]));
}
