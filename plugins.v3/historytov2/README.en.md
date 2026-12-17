# Migrate V1 History to V3

This V3-only plugin reads organization history from a remote MoviePilot V1 and writes it directly into the current MoviePilot V3 database.
During migration, legacy source-specific IDs are converted to `media_source` and `media_id`; the runtime plugin ID and class name remain `HistoryToV2` for compatibility with saved plugin installation identifiers.
