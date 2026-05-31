import helmet from "helmet";

import cors from "cors";

import rateLimit    
from "express-rate-limit";

import type { Express } from "express";

export function setupSecurity(
  app: Express
) {


  app.use(
    helmet({

      crossOriginResourcePolicy: {
        policy: "cross-origin"
      },

    })
  );

  /*
  =================================
  CORS
  =================================
  */

  app.use(
    cors({

      origin: [
        "http://localhost:3000",
      ],

      credentials: true,

      methods: [
        "GET",
        "POST",
        "PUT",
        "PATCH",
        "DELETE"
      ],

      allowedHeaders: [
        "Content-Type",
        "Authorization"
      ],

    })
  );


  const globalLimiter =
    rateLimit({

      windowMs:
        15 * 60 * 1000,

      max: 100,

      standardHeaders: true,

      legacyHeaders: false,

      message: {
        message:
          "Too many requests"
      },
    });

  app.use(globalLimiter);
}