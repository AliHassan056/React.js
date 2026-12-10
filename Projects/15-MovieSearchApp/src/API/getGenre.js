export const getGenres = async () => {
  const url = "https://api.themoviedb.org/3/genre/movie/list?language=en";
  const options = {
    method: "GET",
    headers: {
      accept: "application/json",
      Authorization:
        "Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiI2Y2MxOGFkZjg5NDUwZjJhYmMzYTNmMjc0NGM5OWE3NSIsIm5iZiI6MTc5NDA2NzkxNC40MTEsInN1YiI6IjZhZWY0ZGNhNzJmYzlkMjk4YzI2MzgxMyIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.KafUvGj4QyVqlVPl4VQl4j_lgiCD-SdUhBLRvHm_cTo",
    },
  };

  const response = await fetch(url, options);
  try {
    if (response.ok) {
      const data = await response.json();
      return data.genres;
    } else {
      console.error("Something went wrong");
    }
  } catch (error) {
    console.error(error);
  }
};
