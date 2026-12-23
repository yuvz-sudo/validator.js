import assertString from './util/assertString';

export default function toDate(date) {
  assertString(date);

  date = Date.parse(date);
  return !Number.isNaN(date) ? new Date(date) : null;
}
