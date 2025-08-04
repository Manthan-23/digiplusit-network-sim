import express from 'express';
const router = express.Router();

import { simulatePacketFlow } from '../network/simulator.js';
import { trafficRates } from '../network/traffic.js';

router.get('/:time', (req, res) => {
  const time = req.params.time;
  const traffic = trafficRates[time];

  if (!traffic) {
    return res.status(404).json({ error: 'Time slot not found' });
  }

  const simulationResult = simulatePacketFlow(traffic);
  res.json({ time, traffic, result: simulationResult });
});

export default router;
