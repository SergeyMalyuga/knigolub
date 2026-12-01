export interface PresenceRecord {
  sockets: Set<string>;
  onlineSince: Date;
  awaySince: Date | null;
  graceTimer?: NodeJS.Timeout | null;
}
