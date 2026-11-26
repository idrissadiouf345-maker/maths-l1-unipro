#!/usr/bin/env bash
# Script de lancement de la plateforme Maths L1 Génie Informatique | UNIPRO

DIR="$( cd "$( dirname "${BASH_SOURCE[0]}" )" >/dev/null 2>&1 && pwd )"
cd "$DIR"

echo "=========================================================="
echo "  Mon espace Mathématiques — Licence 1 Génie Informatique | UNIPRO "
echo "  Établissement : UNIPRO"
echo "=========================================================="
echo ""
echo "Ouverture de la plateforme dans ton navigateur par défaut..."

# Ouvrir directement le fichier HTML ou via serveur local
if command -v open >/dev/null 2>&1; then
  # Sur macOS
  open "$DIR/index.html"
elif command -v xdg-open >/dev/null 2>&1; then
  # Sur Linux
  xdg-open "$DIR/index.html"
else
  echo "Ouvre manuellement le fichier suivant dans ton navigateur :"
  echo "file://$DIR/index.html"
fi

echo "La plateforme est accessible et prête !"
