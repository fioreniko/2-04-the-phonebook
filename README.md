## React + Vite

## FullStackOpen – Part 2c – Getting data from server - Exercise 2.11
Exercise description:
https://fullstackopen.com/en/part2/getting_data_from_server#exercise-2-11

## FullStackOpen – Part 2d – Altering data in server - Exercise 2.12 - 2.15
Exercise description:
https://fullstackopen.com/en/part2/altering_data_in_server#exercises-2-12-2-15

## Note: Local Backend and GitHub Pages
This project uses React, Axios and JSON Server to manage phonebook entries through a local backend.

The frontend fetches and modifies persons using the endpoint:
```
axios.get('http://localhost:3001/persons')
```

#### Running the project locally
Two servers are required:

1. Start the backend (JSON Server) on port 3001.
2. Start Vite with npm run dev. 

The frontend communicates with the backend through Axios requests (GET, POST, PUT and DELETE).

Note: GitHub Pages hosts only the frontend. The local backend is not available online, so the phoebooks cannot be loaded from the published site.