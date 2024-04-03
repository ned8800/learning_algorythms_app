package main

import (
	"fmt"
	"log"
	"net/http"
)

func main() {
	http.HandleFunc("/users", getUsers)

	// fs := http.FileServer(http.Dir("../client/build"))
	// http.Handle("/", fs)

	fmt.Println("http://127.0.0.1:8000")
	log.Fatal(http.ListenAndServe(":8000", nil))
}
