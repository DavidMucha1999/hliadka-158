#!/bin/sh
# Zostavi "Hliadka 158.html" zo zdrojovych suborov v src/ (pozri postav.py) a skontroluje syntax.
cd "$(dirname "$0")"
G="../Hliadka 158.html"
PYTHONIOENCODING=utf8 python postav.py "$G" >/dev/null || { echo "postav.py zlyhal"; exit 1; }
PYTHONIOENCODING=utf8 python syntax.py "$G" >/dev/null || { echo "CHYBA syntaxe v zostavenej hre"; exit 1; }
echo "Hotovo: $G"
