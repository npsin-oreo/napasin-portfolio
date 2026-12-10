#!/bin/zsh
# Runs the HyperFrames CLI the way the skill's launcher does for a standalone install:
# npx from the home folder, the project passed as HYPERFRAMES_PLUGIN_CWD. Telemetry off.
proj="$PWD"
cd "$HOME" && env -u npm_config_registry HYPERFRAMES_PLUGIN_CWD="$proj" HYPERFRAMES_SKIP_SKILLS=1 HYPERFRAMES_NO_UPDATE_CHECK=1 HYPERFRAMES_NO_TELEMETRY=1 npx --yes "hyperframes@>=0.10.17" "$@"
