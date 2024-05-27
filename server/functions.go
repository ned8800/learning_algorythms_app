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

type Article struct {
	ID       int    `json:"id"`
	Title    string `json:"title"`
	PathToMd string `json:"path_to_md"`
}

func getUsers(w http.ResponseWriter, r *http.Request) {
	connStr := fmt.Sprintf("host=%s port=%d user=%s "+
		"password=%s dbname=%s sslmode=disable",
		host, port, user, password, dbname)

	db, err := sql.Open("postgres", connStr)
	if err != nil {
		log.Println(err)
	}
	defer db.Close()

	rows, err := db.Query("SELECT id, login, email FROM users")
	if err != nil {
		log.Println(err)
	}
	defer rows.Close()

	users := []User{}
	for rows.Next() {
		var user User
		err := rows.Scan(&user.ID, &user.Name, &user.Email)
		if err != nil {
			log.Println(err)
		}
		users = append(users, user)
	}

	json.NewEncoder(w).Encode(users)
}

func getMarkdownArticlesInfoByID(id int) []Article {

	connStr := fmt.Sprintf("host=%s port=%d user=%s "+
		"password=%s dbname=%s sslmode=disable",
		host, port, user, password, dbname)

	db, err := sql.Open("postgres", connStr)
	if err != nil {
		log.Println(err)
		return nil
	}
	defer db.Close()

	rows, err := db.Query(fmt.Sprintf("SELECT id, title, path_to_md FROM articles WHERE id=%d;", id))
	if err != nil {
		log.Println(err)
		return nil
	}
	defer rows.Close()

	articles := []Article{}
	for rows.Next() {
		var article Article
		err := rows.Scan(&article.ID, &article.Title, &article.PathToMd)
		if err != nil {
			log.Println(err)
			return nil
		}
		articles = append(articles, article)
	}

	return articles
}

func getMarkdownArticlesInfo() []Article {

	connStr := fmt.Sprintf("host=%s port=%d user=%s "+
		"password=%s dbname=%s sslmode=disable",
		host, port, user, password, dbname)

	db, err := sql.Open("postgres", connStr)
	if err != nil {
		log.Println(err)
		return nil
	}
	defer db.Close()

	rows, err := db.Query("SELECT id, title, path_to_md FROM articles")
	if err != nil {
		log.Println(err)
		return nil
	}
	defer rows.Close()

	articles := []Article{}
	for rows.Next() {
		var article Article
		err := rows.Scan(&article.ID, &article.Title, &article.PathToMd)
		if err != nil {
			log.Println(err)
			return nil
		}
		articles = append(articles, article)
	}

	return articles
}

// func getMarkdownById(w http.ResponseWriter, r *http.Request) {

// 	fileMD := `# Обход графа
// ## Оглавление:
// * Определение графа и задач поиска на нём
// * Алгоритм поиска в ширину (BFS)
// * Алгоритм поиска в глубину (DFS)
// * Алгоритм Дейкстры как оптимальный алгоритм поиска кратчайшего расстояния в графе. `

// 	w.Header().Set("Content-Type", "text/markdown; charset=utf-8")
// 	w.Write([]byte(fileMD))
// }
