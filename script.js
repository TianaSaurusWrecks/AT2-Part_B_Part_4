/* Part 4 Design & Implement a range of algorithms to operate an array of objects */

/* Question 4.1: Define a movie class with the following properties: Movie ID, Title, Year, Rating */
class Movie {
    constructor(movieID, title, year, rating) {
        this.movieID = movieID; 
        this.title = title;
        this.year = year;
        this.rating = rating;
    }
}
console.log(Movie);

/* Question 4.2 Create an array of at least 10 movies with mock values. Movie ID must be unique, and not sorted in the array */
let movies = [
    new Movie(2, "The Princess Bride", 1987, 5),
    new Movie(6, "Labyrinth", 1986, 5),
    new Movie(1, "The NeverEnding Story", 1984, 5),
    new Movie(4, "Spy", 2015, 5),
    new Movie(8, "Rat Race", 2001, 5),
    new Movie(10, "The Mask", 1994, 5),
    new Movie(5, "Stand by Me", 1986, 5),
    new Movie(9, "The Notebook", 2004, 5),
    new Movie(7, "The Shawshank Redemption", 1994, 5),
    new Movie(3, "Interstellar", 2014, 4),
];
console.log("Movies before sorting: ");
movies.forEach(movie => console.log(`${movie.movieID}: ${movie.title}`));


/* Question 4.3 Sort array by Movie ID in ascending order */
movies.sort((a, b) => a.movieID - b.movieID);
console.log("Movies sorted by movieID: ");
movies.forEach(movie => console.log(`${movie.movieID}: ${movie.title}`));


/* Question 4.4 Implement at least 1 search algorithm (sequential or binary). 
This function: 
    Accepts 2 parameters: an array and a movie ID
    Searches the input array for the input Movie ID using selected searching algorithm
    (You can't use the JavaScript built-in "find" function, must use your own code).
    Returns the movie object found or return "null" if not found. */
function binarySearch(array, movieID) {
    let low = 0;
    let high = array.length - 1;

    while (low <= high) {
        let mid = Math.floor((low + high) / 2);
        if (array[mid].movieID === movieID) {
            return array[mid]; // Movie found at middle index
        }
        else if (array[mid].movieID < movieID) { // if the movieID is higher than the current mid
            low = mid + 1; // then mid + 1 becomes the new low
        }
        else {
            high = mid - 1; // otherwise mid - 1 becomes the new high
        }
    }
    return null; // Not found
}

// Search function when target is found/not found:
let searchID = 15;
let findMovie = binarySearch(movies, searchID);

console.log(`Searching for Movie ID ${searchID}...`);
if  (findMovie) {
    console.log(`Found: ${findMovie.title} (${findMovie.year}) - Rating: ${findMovie.rating}`);
}
else {
    console.log(`Movie ID: ${searchID} not found`);
}

