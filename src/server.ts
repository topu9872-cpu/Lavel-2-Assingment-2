import app from "./app";
import config from "./config/env";

const server = async () => {
  try {
    app.get("/", async (_req, res) => {
      res.json({ message: "This is a root point", success: true });
    });

    app.listen(config.PORT, () => {
      console.log(`server is runnig on ${config.PORT}`);
    });
  } catch (error) {
    console.error(error);
  }
};
server();
