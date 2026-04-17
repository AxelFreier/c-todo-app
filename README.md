# Todo-Liste App in C

Eine einfache Command-Line Todo-Liste Anwendung geschrieben in C.

## Features

- ✨ Todos hinzufügen
- 📋 Alle Todos anzeigen
- ✓ Todos als erledigt markieren
- 🗑️ Todos löschen
- 📝 Einfache und benutzerfreundliche CLI

## Installation & Ausführung

### Voraussetzungen
- GCC Compiler
- Make (optional)

### Kompilieren

Mit Make:
```bash
make
```

Oder manuell:
```bash
gcc -Wall -Wextra -std=c99 -o todo_app main.c
```

### Ausführen

```bash
./todo_app
```

Oder mit Make:
```bash
make run
```

## Verwendung

Das Programm zeigt ein interaktives Menü:

1. **Todo hinzufügen** - Neue Todo eingeben
2. **Todos anzeigen** - Alle Todos anzeigen
3. **Todo markieren** - Todo als erledigt markieren
4. **Todo löschen** - Todo aus der Liste entfernen
5. **Beenden** - Programm beenden

## Beispiel

```
=== TODO-LISTE ===
1. Todo hinzufügen
2. Todos anzeigen
3. Todo als erledigt markieren
4. Todo löschen
5. Beenden
Wahl: 1
Todo beschreiben: Einkaufen gehen
Todo hinzugefügt!
```

## Cleanup

```bash
make clean
```

## Autor

Demo Project für C Programmierung
