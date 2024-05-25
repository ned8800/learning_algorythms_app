package main

import (
	"database/sql"
	"encoding/json"
	"fmt"
	"log"
	"net/http"

	_ "github.com/lib/pq"
)

const (
	host     = "localhost"
	port     = 5433
	user     = "ned8800"
	password = "123456"
	dbname   = "learningAlgorythmsDB"
)

type User struct {
	ID    int    `json:"id"`
	Name  string `json:"name"`
	Email string `json:"email"`
}

// func getUsers(w http.ResponseWriter, r *http.Request) {
// 	users := []User{
// 		{ID: 1, Name: "Alice", Email: "alice@example.com"},
// 		{ID: 2, Name: "Bob", Email: "bob@example.com"},
// 	}

// 	json.NewEncoder(w).Encode(users)
// }

func getUsers(w http.ResponseWriter, r *http.Request) {
	connStr := fmt.Sprintf("host=%s port=%d user=%s "+
		"password=%s dbname=%s sslmode=disable",
		host, port, user, password, dbname)

	db, err := sql.Open("postgres", connStr)
	if err != nil {
		log.Fatal(err)
	}
	defer db.Close()

	rows, err := db.Query("SELECT id, login, email FROM users")
	if err != nil {
		log.Fatal(err)
	}
	defer rows.Close()

	users := []User{}
	for rows.Next() {
		var user User
		err := rows.Scan(&user.ID, &user.Name, &user.Email)
		if err != nil {
			log.Fatal(err)
		}
		users = append(users, user)
	}

	json.NewEncoder(w).Encode(users)
}
