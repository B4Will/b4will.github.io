#!/usr/bin/env bash
# Télécharge les photos de l'ancien site Squarespace dans assets/images/.
# À lancer depuis la racine du site :  bash sauvegarde/telecharger-images.sh
# (fait automatiquement par l'action GitHub « Importer les photos de Squarespace »)
set -u
cd "$(dirname "$0")/.."
ok=0; ko=0
while IFS=$'\t' read -r chemin url; do
  [ -z "$chemin" ] && continue
  dest=".${chemin}"
  [ -s "$dest" ] && { ok=$((ok+1)); continue; }
  mkdir -p "$(dirname "$dest")"
  if curl -fsSL --retry 3 -o "$dest" "$url"; then ok=$((ok+1)); else ko=$((ko+1)); echo "ÉCHEC : $url"; fi
done < sauvegarde/images-a-telecharger.tsv
echo "Photos présentes : $ok — échecs : $ko"
