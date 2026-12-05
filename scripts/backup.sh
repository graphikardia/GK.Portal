#!/usr/bin/env bash
# Nightly backup of everything the admin manages: database + uploads.
# Install:  sudo cp scripts/backup.sh /etc/cron.daily/sites-backup && sudo chmod +x /etc/cron.daily/sites-backup
# Off-site: set up rclone once (`rclone config`, e.g. a Google Drive or Backblaze B2 remote named "offsite").
set -euo pipefail
DATA_DIR="${DATA_DIR:-/srv/sites/_data}"
BACKUP_DIR="${BACKUP_DIR:-/srv/backups}"
REMOTE="${RCLONE_REMOTE:-offsite:graphikardia-backups}"
KEEP_DAYS="${KEEP_DAYS:-30}"
stamp="$(date +%F)"

mkdir -p "$BACKUP_DIR/db" "$BACKUP_DIR/uploads"
# A consistent copy even while the sites are running.
sqlite3 "$DATA_DIR/sites.db" ".backup '$BACKUP_DIR/db/sites-$stamp.db'"
gzip -f "$BACKUP_DIR/db/sites-$stamp.db"
rsync -a --delete "$DATA_DIR/uploads/" "$BACKUP_DIR/uploads/"
find "$BACKUP_DIR/db" -name 'sites-*.db.gz' -mtime +"$KEEP_DAYS" -delete

if command -v rclone >/dev/null && rclone listremotes | grep -q "^${REMOTE%%:*}:"; then
  rclone copy "$BACKUP_DIR/db" "$REMOTE/db" --max-age 48h
  rclone sync "$BACKUP_DIR/uploads" "$REMOTE/uploads"
fi
echo "backup ok $stamp"
