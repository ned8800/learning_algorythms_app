package main

import (
	"log"
	"net/http"

	"github.com/gorilla/mux"
)

// const (
// 	host     = "localhost"
// 	port     = 5433
// 	user     = "ned8800"
// 	password = "123456"
// 	dbname   = "learningAlgorythmsDB"
// )

func main() {
	r := mux.NewRouter()

	r.HandleFunc("/users", getUsers).Methods("GET")
	r.HandleFunc("/markdownfile", markdownFileHandler).Methods("GET")

	r.HandleFunc("/articles", getArticlesInfo).Methods("GET")
	r.HandleFunc("/article", getArticleInfoByID).Methods("GET")

	http.Handle("/", enableCORS(r))

	log.Println("http://127.0.0.1:8000")
	log.Fatal(http.ListenAndServe(":8000", nil))
}
