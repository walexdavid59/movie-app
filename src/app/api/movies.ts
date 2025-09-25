// pages/api/movies.ts
import type { NextApiRequest, NextApiResponse } from "next";
import axios from "axios";

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  try {
    //const apiKey = process.env.NEXT_PUBLIC_TMDB_API_KEY;
    const response = await axios.get(
      `https://api.themoviedb.org/3/movie/popular?api_key=60d59d5c0c0517ea3a3a98811a1d8fdd&language=en-US&page=1
`
    );
    res.status(200).json(response.data.results);
  } catch (error) {
    res.status(500).json({ message: "Error fetching movies", error });
  }
}
