import allowedOrigins from "./allowedOrigin.js";

const corsOptions = {
  origin: (origin, callback) => {
    if (allowedOrigins.indexOf(origin) !== -1 || !origin) {
      callback(null, true);
    } else {
      callback(new Error("not allowed by cors"));
    }
  },
  Credential: true,
  optionSuccessStatus: 200,
};
export default corsOptions;
