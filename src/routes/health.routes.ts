import { Router } from "express";

const router = Router();

router.get("/", (_req, res) => {
  res.status(200).json({
    success: true,
    message: "Smart Waste API is running",
    data: {
      service: "smart-waste-server",
      status: "healthy",
      timestamp: new Date().toISOString(),
    },
  });
});

export default router;