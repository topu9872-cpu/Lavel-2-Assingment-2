import app from "./app";
import config from "./config/env";
import { initDB } from "./config/userDB";



const server =async() => {
  try {
    initDB()
    app.listen(config.PORT, () => {
      console.log(`server is runnig on ${config.PORT}`);
    });
  } catch (error) {
    console.error(error);
  }
};
server()