
import axios from "axios";

export const getMemes = async () => {
  const res = await axios.get("https://api.imgflip.com/get_memes");
  return res.data.data.memes;
};
