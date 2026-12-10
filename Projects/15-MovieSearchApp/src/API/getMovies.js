export async function getMovies(movieName) {
  let url;
  if (movieName) {
    url = `https://api.themoviedb.org/3/search/movie?query=${movieName}&include_adult=false&language=en-US&page=1`;
  } else {
    url = "https://api.themoviedb.org/3/movie/popular?language=en-US&page=1";
  }

  const options = {
    method: "GET",
    headers: {
      accept: "application/json",
      Authorization:
        "Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiI2Y2MxOGFkZjg5NDUwZjJhYmMzYTNmMjc0NGM5OWE3NSIsIm5iZiI6MTc5NDA2NzkxNC40MTEsInN1YiI6IjZhZWY0ZGNhNzJmYzlkMjk4YzI2MzgxMyIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.KafUvGj4QyVqlVPl4VQl4j_lgiCD-SdUhBLRvHm_cTo",
    },
  };

  const response = await fetch(url, options);
  if (response.ok) {
    try {
      const data = await response.json();
      return data.results;
    } catch (error) {
      console.error("Something Went Wrong", error);
    }
  } else {
    throw Error("Someting not Good");
  }
}
