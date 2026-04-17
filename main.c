#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define MAX_TODOS 100
#define MAX_LENGTH 256

typedef struct {
    char description[MAX_LENGTH];
    int completed;
} Todo;

Todo todos[MAX_TODOS];
int todo_count = 0;

void add_todo(const char *description) {
    if (todo_count >= MAX_TODOS) {
        printf("Todo-Liste ist voll!\n");
        return;
    }
    strcpy(todos[todo_count].description, description);
    todos[todo_count].completed = 0;
    todo_count++;
    printf("Todo hinzugefügt!\n");
}

void list_todos() {
    if (todo_count == 0) {
        printf("Keine Todos vorhanden.\n");
        return;
    }
    
    printf("\n--- Todo-Liste ---\n");
    for (int i = 0; i < todo_count; i++) {
        printf("[%d] %s %s\n", i + 1, 
               todos[i].completed ? "[✓]" : "[ ]", 
               todos[i].description);
    }
    printf("-------------------\n\n");
}

void complete_todo(int index) {
    if (index < 1 || index > todo_count) {
        printf("Ungültige Todo-Nummer!\n");
        return;
    }
    todos[index - 1].completed = 1;
    printf("Todo als erledigt markiert!\n");
}

void delete_todo(int index) {
    if (index < 1 || index > todo_count) {
        printf("Ungültige Todo-Nummer!\n");
        return;
    }
    
    for (int i = index - 1; i < todo_count - 1; i++) {
        todos[i] = todos[i + 1];
    }
    todo_count--;
    printf("Todo gelöscht!\n");
}

void show_menu() {
    printf("\n=== TODO-LISTE ===\n");
    printf("1. Todo hinzufügen\n");
    printf("2. Todos anzeigen\n");
    printf("3. Todo als erledigt markieren\n");
    printf("4. Todo löschen\n");
    printf("5. Beenden\n");
    printf("Wahl: ");
}

int main() {
    int choice;
    char description[MAX_LENGTH];
    int index;
    
    printf("Willkommen zur TODO-LISTE APP!\n");
    
    while (1) {
        show_menu();
        scanf("%d", &choice);
        getchar(); // Newline nach scanf entfernen
        
        switch (choice) {
            case 1:
                printf("Todo beschreiben: ");
                fgets(description, MAX_LENGTH, stdin);
                description[strcspn(description, "\n")] = 0; // Newline entfernen
                add_todo(description);
                break;
            
            case 2:
                list_todos();
                break;
            
            case 3:
                list_todos();
                printf("Todo-Nummer: ");
                scanf("%d", &index);
                complete_todo(index);
                break;
            
            case 4:
                list_todos();
                printf("Todo-Nummer zu löschen: ");
                scanf("%d", &index);
                delete_todo(index);
                break;
            
            case 5:
                printf("Auf Wiedersehen!\n");
                exit(0);
            
            default:
                printf("Ungültige Wahl!\n");
        }
    }
    
    return 0;
}
