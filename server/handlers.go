package main

import (
	"encoding/json"
	"net/http"
	"strconv"
)

// Middleware функция для установки заголовков CORS
func enableCORS(next http.Handler) http.Handler {
	return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		w.Header().Set("Access-Control-Allow-Origin", "*")
		w.Header().Set("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS")
		w.Header().Set("Access-Control-Allow-Headers", "Content-Type, Authorization")
		if r.Method == "OPTIONS" {
			w.WriteHeader(http.StatusOK)
			return
		}
		next.ServeHTTP(w, r)
	})
}

// Handler для /markdownfile/?id
func markdownFileHandler(w http.ResponseWriter, r *http.Request) {
	id := r.URL.Query().Get("id")
	if id == "" {
		http.Error(w, "Missing 'id' parameter", http.StatusBadRequest)
		return
	}

	fileMD := `# Обход графа
	## Оглавление:
	* Определение графа и задач поиска на нём
	* Алгоритм поиска в ширину (BFS)
	* Алгоритм поиска в глубину (DFS)
	* Алгоритм Дейкстры как оптимальный алгоритм поиска кратчайшего расстояния в графе. ` + id

	w.Header().Set("Content-Type", "text/markdown; charset=utf-8")
	w.Write([]byte(fileMD))
}

// Handler для /article?id=x
func getArticleInfoByID(w http.ResponseWriter, r *http.Request) {
	id := r.URL.Query().Get("id")
	if id == "" {
		http.Error(w, "missing 'id' parameter", http.StatusBadRequest)
		return
	}

	id_num, err := strconv.Atoi(id)
	if err != nil {
		http.Error(w, "bad 'id' parameter", http.StatusBadRequest)
		return
	}

	articles := getMarkdownArticlesInfoByID(id_num)

	json.NewEncoder(w).Encode(articles)
}

// Handler для /article?id=x
func getArticlesInfo(w http.ResponseWriter, r *http.Request) {

	articles := getMarkdownArticlesInfo()

	json.NewEncoder(w).Encode(articles)

}
