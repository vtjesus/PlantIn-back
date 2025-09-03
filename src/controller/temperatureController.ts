import { Request, Response } from "express";
import temperatureService from "../service/temperatureService";

const getTemperature = (req: Request, res: Response) => {
  const temperature = temperatureService.generateTemperature();
  res.json({ temperature });
};

export default {
  getTemperature,
};
